---
id: "misp-eb7b5ed7-cf9d-4c72-8f89-a2ee070b89b6"
title: "Storm-1674"
aliases:
  - "Storm-1674"
misp:
  cluster: "threat-actor"
  uuid: "eb7b5ed7-cf9d-4c72-8f89-a2ee070b89b6"
---

# Storm-1674

Storm-1674 is an access broker known for using tools based on the publicly available TeamsPhisher tool to distribute DarkGate malware. Storm-1674 campaigns have typically relied on phishing lures sent over Teams with malicious attachments, such as ZIP files containing a LNK file that ultimately drops DarkGate and Pikabot. In September 2023, Microsoft observed handoffs from Storm-1674 to ransomware operators that have led to Black Basta ransomware deployment.

| Field | Value |
| --- | --- |
| Name attributed by | `Storm-1674:d0c33595-b684-45ef-91c3-e2f5ce1a8191` |
| origin\:Storm-1674 | Microsoft |
| UUID | eb7b5ed7-cf9d-4c72-8f89-a2ee070b89b6 |
| Galaxy cluster | threat-actor |

## References

- <https://www.microsoft.com/en-us/security/blog/2023/12/28/financially-motivated-threat-actors-misusing-app-installer/>
- <https://www.rewterz.com/rewterz-news/rewterz-threat-alert-widely-abused-msix-app-installer-disabled-by-microsoft-active-iocs/>
