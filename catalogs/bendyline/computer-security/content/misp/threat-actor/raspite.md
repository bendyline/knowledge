---
id: "misp-2c8994ba-367c-46f6-bfb0-390c8760dd9e"
title: "RASPITE"
aliases:
  - "RASPITE"
  - "LeafMiner"
  - "Raspite"
misp:
  cluster: "threat-actor"
  uuid: "2c8994ba-367c-46f6-bfb0-390c8760dd9e"
---

# RASPITE

Dragos has identified a new activity group targeting access operations in the electric utility sector. We call this activity group RASPITE.  Analysis of RASPITE tactics, techniques, and procedures (TTPs) indicate the group has been active in some form since early- to mid-2017. RASPITE targeting includes entities in the US, Middle East, Europe, and East Asia. Operations against electric utility organizations appear limited to the US at this time.  RASPITE leverages strategic website compromise to gain initial access to target networks. RASPITE uses the same methodology as DYMALLOY and ALLANITE in embedding a link to a resource to prompt an SMB connection, from which it harvests Windows credentials. The group then deploys install scripts for a malicious service to beacon back to RASPITE-controlled infrastructure, allowing the adversary to remotely access the victim machine.

| Field | Value |
| --- | --- |
| Active since | 2017 |
| Targeted sectors | Electric |
| Victimology | Electric utility sector |
| UUID | 2c8994ba-367c-46f6-bfb0-390c8760dd9e |
| Galaxy cluster | threat-actor |

## Also known as

- LeafMiner
- Raspite

## Name attributed by

- `RASPITE:e4ed3168-7830-490f-9eed-d1b3ef2daccd`
- LeafMiner:0904b30c-a86b-402b-9a14-87bbc44648aa
- `Raspite:e4ed3168-7830-490f-9eed-d1b3ef2daccd`

## References

- <https://dragos.com/blog/20180802Raspite.html>
- <https://symantec-blogs.broadcom.com/blogs/threat-intelligence/leafminer-espionage-middle-east>
- <https://attack.mitre.org/groups/G0077/>
