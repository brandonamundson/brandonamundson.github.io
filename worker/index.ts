interface Env {
  EMAIL: {
    send(message: {
      from: { email: string; name: string };
      to: string;
      replyTo: string;
      subject: string;
      text: string;
    }): Promise<unknown>;
  };
  CONTACT_FROM: string;
  CONTACT_TO: string;
  TURNSTILE_SECRET_KEY: string;
}

const MAX_BODY_BYTES = 20_000;

const reply = (status: number, message: string) =>
  Response.json({ ok: status === 200, message }, { status });

const field = (form: FormData, name: string) => {
  const value = form.get(name);
  return typeof value === 'string' ? value.trim() : '';
};

async function passedTurnstile(token: string, request: Request, env: Env) {
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      secret: env.TURNSTILE_SECRET_KEY,
      response: token,
      remoteip: request.headers.get('CF-Connecting-IP') ?? undefined,
    }),
  });
  const result = (await response.json()) as { success: boolean };
  return result.success === true;
}

async function handleContact(request: Request, env: Env) {
  if (request.method !== 'POST') return reply(405, 'Method not allowed.');

  // Only accept submissions from this site's own pages.
  if (request.headers.get('Origin') !== new URL(request.url).origin) {
    return reply(403, 'Request blocked.');
  }

  const body = await request.arrayBuffer();
  if (body.byteLength > MAX_BODY_BYTES) return reply(413, 'Message is too long.');

  let form: FormData;
  try {
    form = await new Response(body, {
      headers: { 'Content-Type': request.headers.get('Content-Type') ?? '' },
    }).formData();
  } catch {
    return reply(400, 'The form could not be read.');
  }

  // Line breaks are removed so they cannot reach the email headers.
  const name = field(form, 'name').replace(/[\r\n]+/g, ' ');
  const email = field(form, 'email');
  const message = field(form, 'message');

  if (!name || name.length > 100) return reply(400, 'Please enter your name.');
  if (email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
    return reply(400, 'Please enter a valid email address.');
  }
  if (!message || message.length > 5000) {
    return reply(400, 'Please enter a message of up to 5,000 characters.');
  }

  const token = field(form, 'cf-turnstile-response');
  if (!token || !(await passedTurnstile(token, request, env))) {
    return reply(403, 'The spam check failed. Please try again.');
  }

  await env.EMAIL.send({
    from: { email: env.CONTACT_FROM, name: 'Portfolio contact form' },
    to: env.CONTACT_TO,
    replyTo: email,
    subject: `Portfolio message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });
  return reply(200, 'Thanks! Your message has been sent.');
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname !== '/api/contact') return reply(404, 'Not found.');
    try {
      return await handleContact(request, env);
    } catch (error) {
      console.error('Contact form failed', error);
      return reply(500, 'Something went wrong. Please try again later.');
    }
  },
};
