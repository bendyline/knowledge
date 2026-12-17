---
id: "misp-93a4c01e-3d11-47a9-942c-b368c1dcf87a"
title: "CL-STA-1020"
aliases:
  - "CL-STA-1020"
misp:
  cluster: "threat-actor"
  uuid: "93a4c01e-3d11-47a9-942c-b368c1dcf87a"
---

# CL-STA-1020

CL-STA-1020 targets Southeast Asian government networks, employing AWS Lambda Function URLs configured with AuthType: NONE for stealthy command-and-control communication. The actor has been observed collecting sensitive information from governmental entities, including data on tariffs and trade disputes. An investigation revealed a new Windows backdoor named HazyBeacon, which utilizes this novel C2 technique. This activity cluster has demonstrated significant efforts to remain undetected while executing its operations.

| Field | Value |
| --- | --- |
| UUID | 93a4c01e-3d11-47a9-942c-b368c1dcf87a |
| Galaxy cluster | threat-actor |

## References

- <https://blog.qualys.com/qualys-insights/2026/06/02/hazybeacon-aws-lambda-function-url-command-control-abuse>
- <https://unit42.paloaltonetworks.com/windows-backdoor-for-novel-c2-communication/>
