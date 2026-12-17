---
id: "misp-401c30c7-4317-458a-9b0a-379a44d63457"
title: "Operation ShadowHammer"
aliases:
  - "Operation ShadowHammer"
misp:
  cluster: "threat-actor"
  uuid: "401c30c7-4317-458a-9b0a-379a44d63457"
---

# Operation ShadowHammer

Newly discovered supply chain attack that leveraged ASUS Live Update software.\
The goal of the attack was to surgically target an unknown pool of users, which were identified by their network adapters’ MAC addresses. To achieve this, the attackers had hardcoded a list of MAC addresses in the trojanized samples and this list was used to identify the actual intended targets of this massive operation. We were able to extract more than 600 unique MAC addresses from over 200 samples used in this attack. Of course, there might be other samples out there with different MAC addresses in their list.

| Field | Value |
| --- | --- |
| Name attributed by | Operation ShadowHammer:0d4886f9-97e1-4cb2-8822-580fd09540e5 |
| UUID | 401c30c7-4317-458a-9b0a-379a44d63457 |
| Galaxy cluster | threat-actor |

## References

- <https://securelist.com/operation-shadowhammer/89992/>
