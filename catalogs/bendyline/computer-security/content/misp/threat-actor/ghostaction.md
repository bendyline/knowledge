---
id: "misp-98ff9870-3da1-4642-be8c-df6834623b23"
title: "GhostAction"
aliases:
  - "GhostAction"
misp:
  cluster: "threat-actor"
  uuid: "98ff9870-3da1-4642-be8c-df6834623b23"
---

# GhostAction

Software supply chain campaign and its unnamed operator, first reported by GitGuardian in September 2025: malicious GitHub Actions workflows named "Github Actions Security" injected into compromised repositories exfiltrated CI/CD secrets, with 3,325 secrets stolen from 817 repositories. In October 2026 OpenSourceMalware reported a renewed wave and a second stage that no longer needs a CI runner: a .vscode/tasks.json launcher with a folderOpen trigger runs a Node.js credential stealer disguised as public/fonts/fa-solid-400.woff2, installs a cron job polling the operator's server, and is backed by a fallback workflow. OpenSourceMalware calls this stage a copycat of the DPRK PolinRider technique rather than an extension of it, and ties it to GhostAction through shared server infrastructure. A phishing kit on the lookalike domain my-github.com, harvesting credentials and silently authorizing an OAuth application with repo and workflow scopes, was reported on the same infrastructure.

| Field | Value |
| --- | --- |
| date | September 2025. |
| UUID | 98ff9870-3da1-4642-be8c-df6834623b23 |
| Galaxy cluster | threat-actor |

## References

- <https://blog.gitguardian.com/ghostaction-campaign-3-325-secrets-stolen/>
- <https://opensourcemalware.com/blog/ghostaction-copycats-polinrider-by-hiding-a-stealer-in-a-fake-font-file>
- <https://thehackernews.com/2026/10/ghostaction-attackers-plant-credential.html>
