---
id: "misp-5ec7a98e-9725-4f87-8a6e-91e2b4ba04ac"
title: "Storm-1044"
aliases:
  - "Storm-1044"
  - "DEV-1044"
misp:
  cluster: "threat-actor"
  uuid: "5ec7a98e-9725-4f87-8a6e-91e2b4ba04ac"
---

# Storm-1044

Storm-1044 has been identified as part of a cyber campaign in collaboration with Twisted Spider. They employ a strategic approach, targeting specific endpoints using an initial access trojan called DanaBot. Once they gain access, Storm-1044 initiates lateral movement through Remote Desktop Protocol sign-in attempts, passing control to Twisted Spider. Twisted Spider then compromises the endpoints by introducing the CACTUS ransomware. Microsoft has detected ongoing malvertising attacks involving Storm-1044, leading to the deployment of CACTUS ransomware.

| Field | Value |
| --- | --- |
| origin\:DEV-1044 | Microsoft |
| origin\:Storm-1044 | Microsoft |
| UUID | 5ec7a98e-9725-4f87-8a6e-91e2b4ba04ac |
| Galaxy cluster | threat-actor |

## Also known as

- DEV-1044

## Name attributed by

- `Storm-1044:d0c33595-b684-45ef-91c3-e2f5ce1a8191`
- `DEV-1044:d0c33595-b684-45ef-91c3-e2f5ce1a8191`

## References

- <https://twitter.com/MsftSecIntel/status/1730383711437283757>
