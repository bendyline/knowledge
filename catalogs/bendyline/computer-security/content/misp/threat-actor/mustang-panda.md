---
id: "misp-78bf726c-a9e6-11e8-9e43-77249a2f7339"
title: "MUSTANG PANDA"
aliases:
  - "MUSTANG PANDA"
  - "BRONZE PRESIDENT"
  - "HoneyMyte"
  - "Red Lich"
  - "TEMP.HEX"
  - "BASIN"
  - "Earth Preta"
  - "TA416"
  - "Stately Taurus"
  - "LuminousMoth"
  - "Polaris"
  - "TANTALUM"
  - "Twill Typhoon"
  - "BASIN CASTLE"
  - "ITG27"
  - "Hive0154"
  - "Mustang Panda"
  - "UNK_SteadySplit"
  - "PKPLUG"
misp:
  cluster: "threat-actor"
  uuid: "78bf726c-a9e6-11e8-9e43-77249a2f7339"
  country: "CN"
---

# MUSTANG PANDA

This threat actor targets nongovernmental organizations using Mongolian-themed lures for espionage purposes.\
In April 2017, CrowdStrike Falcon Intelligence observed a previously unattributed actor group with a Chinese nexus targeting a U.S.-based think tank. Further analysis revealed a wider campaign with unique tactics, techniques, and procedures (TTPs). This adversary targets non-governmental organizations (NGOs) in general, but uses Mongolian language decoys and themes, suggesting this actor has a specific focus on gathering intelligence on Mongolia. These campaigns involve the use of shared malware like Poison Ivy or PlugX.\
Recently, Falcon Intelligence observed new activity from MUSTANG PANDA, using a unique infection chain to target likely Mongolia-based victims. This newly observed activity uses a series of redirections and fileless, malicious implementations of legitimate tools to gain access to the targeted systems. Additionally, MUSTANG PANDA actors reused previously-observed legitimate domains to host files.

| Field | Value |
| --- | --- |
| Attribution confidence | 50 |
| Suspected state sponsor (CFR) | China |
| Target categories (CFR) | Civil society |
| Incident types (CFR) | Espionage |
| Country | CN |
| origin\:BRONZE PRESIDENT | Secureworks |
| origin\:Earth Preta | Trend Micro |
| origin\:TEMP.HEX | FireEye |
| UUID | 78bf726c-a9e6-11e8-9e43-77249a2f7339 |
| Galaxy cluster | threat-actor |

## Also known as

- BRONZE PRESIDENT
- HoneyMyte
- Red Lich
- TEMP.HEX
- BASIN
- Earth Preta
- TA416
- Stately Taurus
- LuminousMoth
- Polaris
- TANTALUM
- Twill Typhoon
- BASIN CASTLE
- ITG27
- Hive0154
- Mustang Panda
- UNK_SteadySplit
- PKPLUG

## Suspected victims (CFR)

- United States
- Germany

## Name attributed by

- MUSTANG PANDA\:f9eb432f-2293-48b7-bca4-cc78beb50df0
- Earth Preta:3ac8f6fc-9c04-4ebd-bda2-788cc02fe4ed
- `TA416:cae79680-67a6-4411-903c-f824dbcc813f`
- Stately Taurus\:e9491d3b-2174-47d6-8a15-ecec552d16ae
- Twill Typhoon\:d0c33595-b684-45ef-91c3-e2f5ce1a8191
- BRONZE PRESIDENT\:a7119872-bc6b-494b-9f7a-8c50faaf53a9
- BASIN CASTLE:598308b3-5475-48c6-9a2c-676fe1d2c6fb

## Related

- overlaps: [RedDelta](reddelta.md) (fceed509-938e-4f9e-acd4-76e6c28dc6f1) — `estimative-language:likelihood-probability="likely"`
- uses: 64fa0de0-6240-41f4-8638-f4ca7ed528fd (not in this catalog) — `estimative-language:likelihood-probability="likely"`

## References

- <https://www.cfr.org/cyber-operations/mustang-panda>
- <https://www.crowdstrike.com/blog/meet-crowdstrikes-adversary-of-the-month-for-june-mustang-panda/>
- <https://go.crowdstrike.com/rs/281-OBQ-266/images/Report2020CrowdStrikeGlobalThreatReport.pdf>
- <https://www.secureworks.com/research/threat-profiles/bronze-president>
- <https://www.darkreading.com/threat-intelligence/chinese-apt-bronze-president-spy-campaign-russian-military>
- <https://www.pwc.co.uk/cyber-security/assets/cyber-threats-2019-retrospect.pdf>
- <https://www.pwc.co.uk/cyber-security/pdf/pwc-cyber-threats-2020-a-year-in-retrospect.pdf>
- <https://services.google.com/fh/files/blogs/google_fog_of_war_research_report.pdf>
- <https://www.trendmicro.com/en_us/research/22/k/earth-preta-spear-phishing-governments-worldwide.html>
- <https://www.proofpoint.com/us/blog/threat-insight/ta416-goes-ground-and-returns-golang-plugx-malware-loader>
- <https://www.proofpoint.com/us/blog/threat-insight/good-bad-and-web-bug-ta416-increases-operational-tempo-against-european>
- <https://unit42.paloaltonetworks.com/stately-taurus-targets-philippines-government-cyberespionage/>
- <https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Cyber-Sicherheitslage/Analysen-und-Prognosen/Threat-Intelligence/Aktive_APT-Gruppen/aktive-apt-gruppen_node.html>
- <https://query.prod.cms.rt.microsoft.com/cms/api/am/binary/RW1aFyW>
- <https://jsac.jpcert.or.jp/archive/2023/pdf/JSAC2023_2_LT4.pdf>
- <https://thecyberwire.com/podcasts/microsoft-threat-intelligence/4/notes>
- <https://web-assets.esetstatic.com/wls/en/papers/white-papers/ceranakeeper.pdf>
- <https://cloud.google.com/blog/topics/threat-intelligence/updated-cyber-threat-actor-naming-system/>
- <https://www.ibm.com/think/x-force/trapping-a-mustang-panda>
- <https://www.cfr.org/cyber-operations/pkplug>
- <https://unit42.paloaltonetworks.com/pkplug_chinese_cyber_espionage_group_attacking_asia/>
- <https://unit42.paloaltonetworks.com/thor-plugx-variant/>
