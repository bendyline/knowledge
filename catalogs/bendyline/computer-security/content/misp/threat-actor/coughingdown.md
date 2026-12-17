---
id: "misp-80872d9a-1d0c-4c12-9543-feca1fbd2ac2"
title: "CoughingDown"
aliases:
  - "CoughingDown"
misp:
  cluster: "threat-actor"
  uuid: "80872d9a-1d0c-4c12-9543-feca1fbd2ac2"
---

# CoughingDown

CoughingDown is a threat group attributed to various cyber campaigns, including the deployment of the EAGERBEE backdoor, which utilizes service manipulation and privilege escalation techniques. The group has been linked to malware infrastructure that abuses legitimate services like MSDTC, IKEEXT, and SessionEnv to load malicious DLLs, including oci.dll. Analysis of supply-chain attacks, particularly involving Trojanized packages, has revealed similarities between CoughingDown malware and post-compromise tools used in these incidents. Evidence such as consistent service creation and C2 domain overlap further supports the connection between EAGERBEE and CoughingDown.

| Field | Value |
| --- | --- |
| UUID | 80872d9a-1d0c-4c12-9543-feca1fbd2ac2 |
| Galaxy cluster | threat-actor |

## References

- <https://securelist.com/eagerbee-backdoor/115175/>
