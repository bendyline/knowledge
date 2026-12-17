---
id: "misp-5869bc41-c58a-4e06-9419-b3874a4d3a12"
title: "Jingle Thief"
aliases:
  - "Jingle Thief"
  - "CL-CRI-1032"
misp:
  cluster: "threat-actor"
  uuid: "5869bc41-c58a-4e06-9419-b3874a4d3a12"
---

# Jingle Thief

Jingle Thief is a financially motivated gift card fraud campaign documented by Palo Alto Networks Unit 42 in October 2025 and tracked as cluster CL-CRI-1032, assessed with moderate confidence to be run by Morocco-based attackers active since 2021, not affiliated with a nation-state. It targets cloud environments of large retail and consumer services organizations: phishing and smishing harvest Microsoft 365 credentials, then the actors, without malware, perform SharePoint and OneDrive reconnaissance of gift card issuance workflows, send internal phishing from compromised accounts, set forwarding rules, and persist by registering rogue authenticator apps and enrolling devices in Entra ID; in one case access lasted about 10 months across more than 60 accounts. Unit 42 assesses with moderate confidence that CL-CRI-1032 overlaps with the actors publicly tracked as Atlas Lion and Storm-0539; it is kept as a separate entry and linked to Storm-0539 as similar. In October 2026, 404 Media reported an organized crime gang that hacked Staples and issued millions of dollars in gift cards; The Hacker News related this to Jingle Thief, but the reporting does not attribute that intrusion to the cluster.

| Field | Value |
| --- | --- |
| date | October 2025. |
| UUID | 5869bc41-c58a-4e06-9419-b3874a4d3a12 |
| Galaxy cluster | threat-actor |

## Also known as

- CL-CRI-1032

## Related

- similar: [Storm-0539](storm-0539.md) (760b350c-522e-432d-80c5-7aab0eaf8873) — `estimative-language:likelihood-probability="likely"`

## References

- <https://unit42.paloaltonetworks.com/cloud-based-gift-card-fraud-campaign/>
- <https://thehackernews.com/2026/10/weekly-recap-this2shell-that2shell.html>
