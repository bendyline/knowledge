---
id: "misp-36e8c848-4d20-47ea-9fc2-31aa17bf82d1"
title: "GOLD CABIN"
aliases:
  - "GOLD CABIN"
  - "Shakthak"
  - "TA551"
  - "ATK236"
  - "G0127"
  - "Monster Libra"
misp:
  cluster: "threat-actor"
  uuid: "36e8c848-4d20-47ea-9fc2-31aa17bf82d1"
---

# GOLD CABIN

GOLD CABIN is a financially motivated cybercriminal threat group operating a malware distribution service on behalf of numerous customers since 2018. GOLD CABIN uses malicious documents, often contained in password-protected archives, delivered through email to download and execute payloads. The second-stage payloads are most frequently Gozi ISFB (Ursnif) or IcedID (Bokbot), sometimes using intermediary malware like Valak. GOLD CABIN infrastructure relies on artificial appearing and frequently changing URLs created with a domain generation algorithm (DGA). The URLs host a PHP object that returns the malware as a DLL file.

| Field | Value |
| --- | --- |
| origin\:GOLD CABIN | Secureworks |
| UUID | 36e8c848-4d20-47ea-9fc2-31aa17bf82d1 |
| Galaxy cluster | threat-actor |

## Also known as

- Shakthak
- TA551
- ATK236
- G0127
- Monster Libra

## Name attributed by

- `TA551:cae79680-67a6-4411-903c-f824dbcc813f`
- Monster Libra\:e9491d3b-2174-47d6-8a15-ecec552d16ae
- GOLD CABIN\:a7119872-bc6b-494b-9f7a-8c50faaf53a9
- `G0127:a1ad5090-2487-46d2-8237-6151a2dd5063`

## References

- <https://www.secureworks.com/research/threat-profiles/gold-cabin>
- <https://attack.mitre.org/groups/G0127/>
- <https://unit42.paloaltonetworks.com/atoms/monsterlibra/>
