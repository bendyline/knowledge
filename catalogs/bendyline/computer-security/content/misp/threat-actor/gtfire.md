---
id: "misp-1ffa7788-5507-4a6f-a415-30508ee010a2"
title: "GTFire"
aliases:
  - "GTFire"
misp:
  cluster: "threat-actor"
  uuid: "1ffa7788-5507-4a6f-a415-30508ee010a2"
---

# GTFire

GTFire is a threat actor that leverages Google Firebase for hosting phishing pages and Google Translate to disguise malicious URLs, effectively bypassing security filters. The campaign employs a multi-step redirect chain to obscure the final phishing destination and utilizes All-in-1 PHP phishing scripts for rapid deployment and credential harvesting. Credentials are exfiltrated via URL parameters in a standard HTTP GET request, with minimal operational overhead.

| Field | Value |
| --- | --- |
| Name attributed by | GTFire:21afba9e-cd2a-45c9-b421-b1f14fd181e9 |
| UUID | 1ffa7788-5507-4a6f-a415-30508ee010a2 |
| Galaxy cluster | threat-actor |

## References

- <https://www.group-ib.com/blog/gtfire-phishing-scheme/>
