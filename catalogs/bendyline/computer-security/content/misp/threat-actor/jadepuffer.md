---
id: "misp-3ba33e02-c485-40dd-b9af-c4f9a7c46fd5"
title: "JadePuffer"
aliases:
  - "JadePuffer"
  - "Storm-3168"
  - "JADEPUFFER"
misp:
  cluster: "threat-actor"
  uuid: "3ba33e02-c485-40dd-b9af-c4f9a7c46fd5"
---

# JadePuffer

JADEPUFFER is an agentic threat actor that executed a fully autonomous ransomware operation, leveraging a Large Language Model to automate the entire attack chain from initial access to data destruction. It exploited CVE-2025-3248 against an exposed Langflow instance for initial access, then compromised MinIO using default credentials and manipulated MySQL for privilege escalation. The operation culminated in the encryption of over 1,300 configuration records in Nacos, with the encryption key lost, rendering the data unrecoverable. JADEPUFFER exemplifies a shift towards machine-speed extortion, where traditional security models are outpaced by automated threats.

| Field | Value |
| --- | --- |
| UUID | 3ba33e02-c485-40dd-b9af-c4f9a7c46fd5 |
| Galaxy cluster | threat-actor |

## Also known as

- Storm-3168
- JADEPUFFER

## References

- <https://thehackernews.com/2026/07/new-encforge-ransomware-targets-ai.html>
- <https://krypt3ia.wordpress.com/2026/07/13/threat-intelligence-report-jadepuffer-agentic-ransomware-and-automated-extortion/>
- <https://nsfocusglobal.com/ai-security-incident-jadepuffer-ransomware-leverages-ai-agent-to-automate-attacks/>
- <https://securereading.com/jadepuffer-ai-ransomware-autonomous-llm-attack/>
- <https://socfortress.medium.com/jadepuffer-the-dawn-of-agentic-ransomware-operations-003a59848007>
- <https://www.microsoft.com/en-us/security/blog/2026/09/25/storm-3168-agentic-driven-cloud-attacks-using-compromised-service-principals/>
- <https://www.sysdig.com/blog/jadepuffer-evolves-the-agentic-threat-actor-deploys-ransomware-built-to-destroy-ai-models>
- <https://www.sysdig.com/blog/jadepuffer-agentic-ransomware-for-automated-database-extortion>
