---
id: "misp-eb8fb25d-ba4f-4970-ae8a-b0020b2b9841"
title: "BlackLock"
aliases:
  - "BlackLock"
  - "El Dorado"
  - "BlackLocks"
  - "Eldorado"
  - "Mamona"
  - "GLOBAL GROUP"
misp:
  cluster: "threat-actor"
  uuid: "eb8fb25d-ba4f-4970-ae8a-b0020b2b9841"
---

# BlackLock

BlackLock is a ransomware group established around March 2024, operating under a RaaS model and actively recruiting affiliates. The ransomware is developed in Go, enabling cross-platform attacks on Windows, Linux, and VMware ESXi environments, and employs ChaCha20 for file encryption. BlackLock appends encryption keys and metadata to files for decryption post-ransom payment and utilizes a covert method to delete Volume Shadow Copy Service data to hinder recovery efforts. The group has been linked to operational failures due to significant OPSEC mistakes, including a breach of its leak site that exposed internal data.

| Field | Value |
| --- | --- |
| UUID | eb8fb25d-ba4f-4970-ae8a-b0020b2b9841 |
| Galaxy cluster | threat-actor |

## Also known as

- El Dorado
- BlackLocks
- Eldorado
- Mamona
- GLOBAL GROUP

## References

- <https://asec.ahnlab.com/en/90175/>
- <https://reliaquest.com/blog/threat-spotlight-inside-the-worlds-fastest-rising-ransomware-operator-blacklock/>
- <https://www.resecurity.com/blog/article/blacklock-ransomware-a-late-holiday-gift-with-intrusion-into-the-threat-actors-infrastructure>
- <https://cofense.com/blog/from-payment-plan-to-ransomware-inside-a-global-group-attack>
- <https://exchange.xforce.ibmcloud.com/report/details/guid:5689a0200c31471e9cf96949cd00c12c>
- <https://blog.eclecticiq.com/global-group-emerging-ransomware-as-a-service>
