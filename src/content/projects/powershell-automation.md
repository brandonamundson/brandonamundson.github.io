---
title: PowerShell automation
summary: Scripts I wrote to take repetitive work out of Windows, Active Directory and Intune administration.
area: software
order: 2
context: My IT work
tools: [PowerShell, Active Directory, Intune, Microsoft 365]
links:
  - { label: View the code, url: "https://github.com/brandonamundson/PowerShellScripts" }
images:
  - { src: ../../assets/projects/disabled-users-script.png, alt: "PowerShell script that lists disabled Active Directory users, with some names blacked out" }
  - { src: ../../assets/projects/remove-users-script.png, alt: "PowerShell script that removes users disabled for more than 30 days, with some names blacked out" }
---

## The problem

IT support is full of small jobs that repeat: unlocking accounts, renaming computers, setting up new machines, checking when a password expires.

## What I built

A collection of PowerShell scripts I can run from anywhere on my computer. They cover computer setup, account unlocks, password expiry checks, mailbox changes, directory and Intune syncs, and printer driver installs.

Two of them keep Active Directory tidy: one lists disabled users, and the other removes accounts that have been waiting for deletion for more than 30 days.
