import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Lists every page for search engines. New pages and projects are added automatically at build time.
const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .filter((file) => !file.includes('[') && file !== './404.astro')
  .map((file) => file.slice(1).replace(/\.astro$/, '/').replace(/index\/$/, ''));

export const GET: APIRoute = async ({ site }) => {
  const projects = (await getCollection('projects')).map((project) => `/projects/${project.id}/`);
  const urls = [...pages, ...projects]
    .sort()
    .map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
