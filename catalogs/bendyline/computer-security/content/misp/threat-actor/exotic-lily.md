---
id: "misp-3ce2a9e0-c435-402a-a7f3-d48b64d1ab9d"
title: "EXOTIC LILY"
aliases:
  - "EXOTIC LILY"
  - "DEV-0413"
misp:
  cluster: "threat-actor"
  uuid: "3ce2a9e0-c435-402a-a7f3-d48b64d1ab9d"
---

# EXOTIC LILY

EXOTIC LILY is a resourceful, financially motivated group whose activities appear to be closely linked with data exfiltration and deployment of human-operated ransomware such as Conti and Diavol. In early September 2021, the group has been obeserved exploiting a 0day in Microsoft MSHTML (CVE-2021-40444). Investigation lead researchers to believe that they are an Initial Access Broker (IAB) who appear to be working with the Russian cyber crime gang known as FIN12 (Mandiant, FireEye) / WIZARD SPIDER (CrowdStrike). This threat actor deploys tactics, techniques and procedures (TTPs) that are traditionally associated with more targeted attacks, like spoofing companies and employees as a means of gaining trust of a targeted organization through email campaigns that are believed to be sent by real human operators using little-to-no automation. Additionally and rather uniquely, they leverage legitimate file-sharing services like WeTransfer, TransferNow and OneDrive to deliver the payload, namely BUMBLEEBEE and BAZARLOADER, further evading detection mechanisms. This level of human-interaction is rather unusual for cyber crime groups focused on mass scale operations.

| Field | Value |
| --- | --- |
| Name attributed by | `DEV-0413:d0c33595-b684-45ef-91c3-e2f5ce1a8191` |
| origin\:DEV-0413 | Microsoft |
| UUID | 3ce2a9e0-c435-402a-a7f3-d48b64d1ab9d |
| Galaxy cluster | threat-actor |

## Also known as

- DEV-0413

## References

- <https://www.microsoft.com/security/blog/2021/09/15/analyzing-attacks-that-exploit-the-mshtml-cve-2021-40444-vulnerability>
- <https://blog.google/threat-analysis-group/exposing-initial-access-broker-ties-conti>
