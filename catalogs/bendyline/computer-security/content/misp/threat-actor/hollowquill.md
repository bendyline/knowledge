---
id: "misp-20860242-71c8-43d6-925f-dfa79901c084"
title: "HollowQuill"
aliases:
  - "HollowQuill"
misp:
  cluster: "threat-actor"
  uuid: "20860242-71c8-43d6-925f-dfa79901c084"
---

# HollowQuill

SEQRITE Labs APT-Team has been tracking and has uncovered a campaign targeting the Baltic State Technical University, a well-known institution for various defense, aerospace, and advanced engineering programs that contribute to Russia’s military-industrial complex. Tracked as Operation HollowQuill, the campaign leverages weaponized decoy documents masquerading as official research invitations to infiltrate academic, governmental, and defense-related networks. The threat entity delivers a malicious RAR file which contains a .NET malware dropper, which further drops other Golang based shellcode loader along with legitimate OneDrive application and a decoy-based PDF with a final Cobalt Strike payload.

| Field | Value |
| --- | --- |
| UUID | 20860242-71c8-43d6-925f-dfa79901c084 |
| Galaxy cluster | threat-actor |

## References

- <https://www.seqrite.com/blog/operation-hollowquill-russian-rd-networks-malware-pdf/>
