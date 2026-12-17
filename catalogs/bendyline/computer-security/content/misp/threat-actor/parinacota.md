---
id: "misp-4245e4cd-a57a-4e0b-9853-acaa549d495d"
title: "PARINACOTA"
aliases:
  - "PARINACOTA"
  - "Wine Tempest"
misp:
  cluster: "threat-actor"
  uuid: "4245e4cd-a57a-4e0b-9853-acaa549d495d"
---

# PARINACOTA

One actor that has emerged in this trend of human-operated attacks is an active, highly adaptive group that frequently drops Wadhrama as payload.\
PARINACOTA impacts three to four organizations every week and appears quite resourceful: during the 18 months that we have been monitoring it, we have observed the group change tactics to match its needs and use compromised machines for various purposes, including cryptocurrency mining, sending spam emails, or proxying for other attacks. The group’s goals and payloads have shifted over time, influenced by the type of compromised infrastructure, but in recent months, they have mostly deployed the Wadhrama ransomware.\
The group most often employs a smash-and-grab method, whereby they attempt to infiltrate a machine in a network and proceed with subsequent ransom in less than an hour. There are outlier campaigns in which they attempt reconnaissance and lateral movement, typically when they land on a machine and network that allows them to quickly and easily move throughout the environment.\
PARINACOTA’s attacks typically brute forces their way into servers that have Remote Desktop Protocol (RDP) exposed to the internet, with the goal of moving laterally inside a network or performing further brute-force activities against targets outside the network. This allows the group to expand compromised infrastructure under their control. Frequently, the group targets built-in local administrator accounts or a list of common account names. In other instances, the group targets Active Directory (AD) accounts that they compromised or have prior knowledge of, such as service accounts of known vendors.\
The group adopted the RDP brute force technique that the older ransomware called Samas (also known as SamSam) infamously used. Other malware families like GandCrab, MegaCortext, LockerGoga, Hermes, and RobbinHood have also used this method in targeted ransomware attacks. PARINACOTA, however, has also been observed to adapt to any path of least resistance they can utilize. For instance, they sometimes discover unpatched systems and use disclosed vulnerabilities to gain initial access or elevate privileges.

| Field | Value |
| --- | --- |
| Name attributed by | Wine Tempest\:d0c33595-b684-45ef-91c3-e2f5ce1a8191 |
| UUID | 4245e4cd-a57a-4e0b-9853-acaa549d495d |
| Galaxy cluster | threat-actor |

## Also known as

- Wine Tempest

## Related

- uses: 42148074-196b-4f8c-b149-12163fc385fa (not in this catalog) — `estimative-language:likelihood-probability="likely"`
- similar: 00edb40d-2fed-4d36-98b1-c85fc2bb1168 (not in this catalog) — `estimative-language:likelihood-probability="almost-certain"`
- similar: 5939e42e-06d0-5719-8072-62f0fc0821e8 (not in this catalog) — `estimative-language:likelihood-probability="likely"`

## References

- <https://www.microsoft.com/security/blog/2020/03/05/human-operated-ransomware-attacks-a-preventable-disaster/>
