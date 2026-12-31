---
id: "misp-737c0207-1a1a-4480-86e7-b6a5066e1ee5"
title: "BRONZE STARLIGHT"
aliases:
  - "BRONZE STARLIGHT"
  - "SLIME34"
  - "DEV-0401"
  - "Cinnamon Tempest"
  - "Emperor Dragonfly"
misp:
  cluster: "threat-actor"
  uuid: "737c0207-1a1a-4480-86e7-b6a5066e1ee5"
  country: "CN"
---

# BRONZE STARLIGHT

BRONZE STARLIGHT has been active since mid 2021 and targets organizations globally across a range of industry verticals. The group leverages HUI Loader to load Cobalt Strike and PlugX payloads for command and control. CTU researchers have observed BRONZE STARLIGHT deploying ransomware to compromised networks as part of name-and-shame ransomware schemes, and posted victim names to leak sites.\
CTU researchers assess with moderate confidence that BRONZE STARLIGHT is located in China based on observed tradecraft, including the use of HUI Loader and PlugX which are associated with China-based threat group activity. It is plausible that BRONZE STARLIGHT deploys ransomware as a smokescreen rather than for financial gain, with the underlying motivation of stealing intellectual property theft or conducting espionage.

| Field | Value |
| --- | --- |
| Country | CN |
| origin\:BRONZE STARLIGHT | Secureworks |
| origin\:DEV-0401 | Microsoft |
| UUID | 737c0207-1a1a-4480-86e7-b6a5066e1ee5 |
| Galaxy cluster | threat-actor |

## Also known as

- SLIME34
- DEV-0401
- Cinnamon Tempest
- Emperor Dragonfly

## Name attributed by

- `DEV-0401:d0c33595-b684-45ef-91c3-e2f5ce1a8191`
- Cinnamon Tempest\:d0c33595-b684-45ef-91c3-e2f5ce1a8191
- BRONZE STARLIGHT\:a7119872-bc6b-494b-9f7a-8c50faaf53a9

## ransomlook-reference

- <https://www.ransomlook.io/group/atomsilo>
- <https://www.ransomlook.io/group/cheers>

## Related

- similar: 43fe584d-88e5-5f2b-a9fd-a866e62040bb (not in this catalog) — `estimative-language:likelihood-probability="likely"`
- related-to: a322f03f-4bc8-455f-b302-e8724c46f80c (not in this catalog) — `ransomlook:relationship="threat-actor"`
- related-to: eac9a5d5-509b-421a-a2d2-d91f7b27383a (not in this catalog) — `ransomlook:relationship="threat-actor"`

## References

- <https://i.blackhat.com/Asia-22/Friday-Materials/AS-22-Li-To-Loot-Or-Not-To-Loot-That-Is-Not-a-Question.pdf>
- <https://www.microsoft.com/security/blog/2022/05/09/ransomware-as-a-service-understanding-the-cybercrime-gig-economy-and-how-to-protect-yourself>
- <https://www.microsoft.com/security/blog/2021/12/11/guidance-for-preventing-detecting-and-hunting-for-cve-2021-44228-log4j-2-exploitation>
- <https://www.sentinelone.com/labs/lockbit-ransomware-side-loads-cobalt-strike-beacon-with-legitimate-vmware-utility>
- <https://twitter.com/cglyer/status/1480734487000453121>
- <https://blog.sygnia.co/revealing-emperor-dragonfly-a-chinese-ransomware-group>
- <https://www.sentinelone.com/labs/chinese-entanglement-dll-hijacking-in-the-asian-gambling-sector/>
- <https://www.microsoft.com/en-us/security/blog/2022/05/09/ransomware-as-a-service-understanding-the-cybercrime-gig-economy-and-how-to-protect-yourself/>
- <https://www.secureworks.com/research/bronze-starlight-ransomware-operations-use-hui-loader>
- <https://attack.mitre.org/groups/G1021/>
