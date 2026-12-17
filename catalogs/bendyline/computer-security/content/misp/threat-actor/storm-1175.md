---
id: "misp-313d6dbd-e2fc-4336-b6ae-053665f00ba1"
title: "Storm-1175"
aliases:
  - "Storm-1175"
misp:
  cluster: "threat-actor"
  uuid: "313d6dbd-e2fc-4336-b6ae-053665f00ba1"
  country: "CN"
---

# Storm-1175

Storm-1175 is a cybercriminal group known for deploying Medusa ransomware and exploiting public-facing applications for initial access. They have been observed exploiting a critical deserialization vulnerability in GoAnywhere MFT, tracked as CVE-2025-10035, which could lead to command injection and potential RCE. Microsoft Defender researchers identified exploitation activity aligned with TTPs attributed to Storm-1175, including the use of post-compromise techniques that involve creating a group named “ESX Admins” in the domain.

| Field | Value |
| --- | --- |
| Country | CN |
| Name attributed by | `Storm-1175:d0c33595-b684-45ef-91c3-e2f5ce1a8191` |
| origin\:Storm-1175 | Microsoft |
| UUID | 313d6dbd-e2fc-4336-b6ae-053665f00ba1 |
| Galaxy cluster | threat-actor |

## References

- <https://www.microsoft.com/en-us/security/blog/2025/10/06/investigating-active-exploitation-of-cve-2025-10035-goanywhere-managed-file-transfer-vulnerability/>
