---
title: Attacking Active Directory
summary: Took a practice Windows domain from first scan to full administrator access.
area: security
order: 10
context: TryHackMe, Attacktive Directory room
tools: [Nmap, Kerbrute, Impacket, Active Directory]
images:
  - { src: ../../assets/projects/attacktive-directory.png, alt: "Overview of the slides from my Attacktive Directory walkthrough" }
documents:
  - { label: "Walkthrough slides (PowerPoint)", file: attacktive-directory-walkthrough.pptx }
---

## What I did

Attacktive Directory is a legal practice environment. I scanned the domain controller with Nmap, found valid usernames with Kerbrute, and used Impacket to get into a service account. A backup account then gave me the password hashes I needed for full administrator access.

## Why it matters

I presented each step as a walkthrough. Seeing how one weak account opens a whole domain makes it clear what to protect first.
