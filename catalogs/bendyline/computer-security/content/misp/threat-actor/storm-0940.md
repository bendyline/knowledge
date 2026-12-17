---
id: "misp-301ffea9-edd5-4d89-a65f-8add8e34e95d"
title: "Storm-0940"
aliases:
  - "Storm-0940"
  - "CovertNetwork-1658"
  - "ORB07"
misp:
  cluster: "threat-actor"
  uuid: "301ffea9-edd5-4d89-a65f-8add8e34e95d"
  country: "CN"
---

# Storm-0940

Storm-0940 is a Chinese threat actor active since at least 2021, known for gaining initial access through password spray and brute-force attacks, as well as exploiting network edge applications. Microsoft has observed Storm-0940 utilizing valid credentials obtained from CovertNetwork-1658's password spray operations, indicating a close operational relationship between the two. Once inside a victim environment, Storm-0940 has been seen leveraging compromised credentials for further malicious activities. Additionally, Storm-0940 has employed botnets, such as Quad7, to facilitate password spraying attacks.

| Field | Value |
| --- | --- |
| Country | CN |
| Name attributed by | `Storm-0940:d0c33595-b684-45ef-91c3-e2f5ce1a8191` |
| origin\:Storm-0940 | Microsoft |
| UUID | 301ffea9-edd5-4d89-a65f-8add8e34e95d |
| Galaxy cluster | threat-actor |

## Also known as

- CovertNetwork-1658
- ORB07

## Related

- similar: c83eb0f5-eaff-5b3b-b938-4f9068255bf7 (not in this catalog) — `estimative-language:likelihood-probability="likely"`

## References

- <https://www.microsoft.com/en-us/security/blog/2024/10/31/chinese-threat-actor-storm-0940-uses-credentials-from-password-spray-attacks-from-a-covert-network/>
