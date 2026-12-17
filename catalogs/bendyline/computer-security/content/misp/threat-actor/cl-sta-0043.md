---
id: "misp-5d0aee14-f18a-44da-a44d-28d950f06b9c"
title: "CL-STA-0043"
aliases:
  - "CL-STA-0043"
  - "Phantom Taurus"
  - "TGR-STA-0043"
misp:
  cluster: "threat-actor"
  uuid: "5d0aee14-f18a-44da-a44d-28d950f06b9c"
  country: "CN"
---

# CL-STA-0043

CL-STA-0043 is a Chinese state-nexus cyber-espionage actor tracked by Palo Alto Networks Unit 42, which promoted the activity cluster to the named threat actor Phantom Taurus in September 2025, having previously designated it TGR-STA-0043 and linked it to the Operation Diplomatic Specter campaign. The group targets government and telecommunications organizations, including ministries of foreign affairs, embassies and diplomatic missions, across Africa, the Middle East and Asia, with a focus on geopolitical and military intelligence collection. It typically gains access by exploiting internet-facing Internet Information Services (IIS) and Microsoft Exchange servers, then performs reconnaissance and privilege escalation using native Windows tooling. In more recent operations the actor deployed NET-STAR, a fileless .NET malware suite targeting IIS web servers that comprises the IIServerCore backdoor and the AssemblyExecuter V1 and V2 loaders.

| Field | Value |
| --- | --- |
| Country | CN |
| Name attributed by | Phantom Taurus\:e9491d3b-2174-47d6-8a15-ecec552d16ae |
| UUID | 5d0aee14-f18a-44da-a44d-28d950f06b9c |
| Galaxy cluster | threat-actor |

## Also known as

- Phantom Taurus
- TGR-STA-0043

## Related

- uses: c8ad61b6-55ff-4585-8782-5aabb3d5dcc3 (not in this catalog) — `estimative-language:likelihood-probability="almost-certain"`

## References

- <https://www.securonix.com/blog/securonix-threat-labs-monthly-intelligence-insights-june-2023/>
- <https://www.paloaltonetworks.com/blog/security-operations/through-the-cortex-xdr-lens-uncovering-a-new-activity-group-targeting-governments-in-the-middle-east-and-africa/>
- <https://unit42.paloaltonetworks.com/operation-diplomatic-specter/>
- <https://unit42.paloaltonetworks.com/phantom-taurus/>
