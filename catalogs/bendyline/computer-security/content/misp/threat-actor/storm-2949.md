---
id: "misp-4c449531-1e59-4a3f-a318-915b1dc79dc8"
title: "Storm-2949"
aliases:
  - "Storm-2949"
misp:
  cluster: "threat-actor"
  uuid: "4c449531-1e59-4a3f-a318-915b1dc79dc8"
---

# Storm-2949

Storm-2949 is a sophisticated threat actor that exploited Microsoft’s Self-Service Password Reset process to compromise high-value accounts, primarily targeting IT personnel and senior leadership. They leveraged Azure tools and APIs to conduct reconnaissance, exfiltrate sensitive data from Microsoft 365 applications, and manipulate Azure resources, including Key Vaults and SQL databases. The actor employed social engineering tactics to bypass MFA and utilized custom Python scripts for directory discovery and data exfiltration. Their operations included lateral movement across cloud and endpoint environments while mimicking legitimate administrative behavior.

| Field | Value |
| --- | --- |
| Name attributed by | `Storm-2949:d0c33595-b684-45ef-91c3-e2f5ce1a8191` |
| UUID | 4c449531-1e59-4a3f-a318-915b1dc79dc8 |
| Galaxy cluster | threat-actor |

## References

- <https://www.microsoft.com/en-us/security/blog/2026/05/18/storm-2949-turned-compromised-identity-into-cloud-wide-breach/>
