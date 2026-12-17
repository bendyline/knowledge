---
id: "misp-4125764c-ec9a-4a11-88c3-140d8b6e2810"
title: "Vapor Panda"
aliases:
  - "Vapor Panda"
  - "VexatiousTemper"
misp:
  cluster: "threat-actor"
  uuid: "4125764c-ec9a-4a11-88c3-140d8b6e2810"
  country: "CN"
---

# Vapor Panda

China-nexus targeted intrusion adversary tracked by CrowdStrike, formerly tracked as VexatiousTemper, active since at least 2021 against government, think tank, energy and extractive organisations across Europe, North America, Oceania and the UK. From 17 October 2026 CrowdStrike observed it run the agentic AI framework ARTEX, mainly with DeepSeek plus a second commercial LLM, from a single controller against more than 200 organisations in at least 14 countries, including foreign ministries in Latin America, Europe, Asia and the Middle East, US pharmaceutical, semiconductor, defense and nuclear organisations, and telecommunications providers. A human operator steered the agents in Chinese, including instructions to find hosts without the CrowdStrike Falcon sensor. Post-exploitation at nine organisations included deployment of the BLOODALCHEMY backdoor, side-loaded by a renamed GameHook binary. CrowdStrike states this campaign is separate from the ARTEX activity tracked as Storm-0940. The Hacker News reports, without a CrowdStrike quote, that the group overlaps with Trend Micro's Earth Estries; this overlap is recorded as a similar relation, not as a synonym.

| Field | Value |
| --- | --- |
| Country | CN |
| date | October 2026. |
| UUID | 4125764c-ec9a-4a11-88c3-140d8b6e2810 |
| Galaxy cluster | threat-actor |

## Also known as

- VexatiousTemper

## Related

- similar: [Earth Estries](earth-estries.md) (1f7f4a51-c4a8-4365-ade3-83b222e7cb67) — `estimative-language:likelihood-probability="likely"`

## References

- <https://www.crowdstrike.com/en-us/blog/vapor-panda-uses-artex-to-scale-global-campaign/>
- <https://thehackernews.com/2026/10/chinese-hackers-use-ai-powered-artex-to.html>
