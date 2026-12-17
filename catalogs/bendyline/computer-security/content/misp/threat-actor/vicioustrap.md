---
id: "misp-e30ca036-93c8-4970-b52b-d8a0e780c5be"
title: "ViciousTrap"
aliases:
  - "ViciousTrap"
misp:
  cluster: "threat-actor"
  uuid: "e30ca036-93c8-4970-b52b-d8a0e780c5be"
---

# ViciousTrap

ViciousTrap has compromised over 5,500 edge devices, transforming them into honeypots and utilizing a shell script called NetGhost to redirect incoming traffic from specific ports to their infrastructure. The actor has targeted various EOL devices, including ASUS routers, Linksys LRT224, and Araknis Networks AN-300-RT-4L2W VPN routers. Observations indicate attempts to deploy a web shell for executing their redirection script, although authorship of the web shell has not been attributed to ViciousTrap. The overall objectives of ViciousTrap remain unclear, but their activities suggest a honeypot-style network aimed at intercepting network flows.

| Field | Value |
| --- | --- |
| UUID | e30ca036-93c8-4970-b52b-d8a0e780c5be |
| Galaxy cluster | threat-actor |

## References

- <https://blog.sekoia.io/vicioustrap-infiltrate-control-lure-turning-edge-devices-into-honeypots-en-masse/>
