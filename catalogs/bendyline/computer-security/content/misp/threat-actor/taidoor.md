---
id: "misp-e6669606-91ad-11e9-b6f5-374843911989"
title: "Taidoor"
aliases:
  - "Taidoor"
  - "G0015"
  - "Earth Aughisky"
misp:
  cluster: "threat-actor"
  uuid: "e6669606-91ad-11e9-b6f5-374843911989"
---

# Taidoor

The Taidoor attackers have been actively engaging in targeted attacks since at least March 4, 2009. Despite some exceptions, the Taidoor campaign often used Taiwanese IP addresses as C&C servers and email addresses to send out socially engineered emails with malware as attachments. One of the primary targets of the Taidoor campaign appeared to be the Taiwanese government. The attackers spoofed Taiwanese government email addresses to send out socially engineered emails in the Chinese language that typically leveraged Taiwan-themed issues. The attackers actively sent out malicious documents and maintained several IP addresses for command and control.\
As part of their social engineering ploy, the Taidoor attackers attach a decoy document to their emails that, when opened, displays the contents of a legitimate document but executes a malicious payload in the background.\
We were only able to gather a limited amount of information regarding the Taidoor attackers’ activities after they have compromised a target. We did, however, find that the Taidoor malware allowed attackers to operate an interactive shell on compromised computers and to upload and download files. In order to determine the operational capabilities of the attackers behind the Taidoor campaign, we monitored a compromised honeypot. The attackers issued out some basic commands in an attempt to map out the extent of the network compromise but quickly realized that the honeypot was not an intended targeted and so promptly disabled the Taidoor malware running on it. This indicated that while Taidoor malware were more widely distributed compared with those tied to other targeted campaigns, the attackers could quickly assess their targets and distinguish these from inadvertently compromised computers and honeypots.

| Field | Value |
| --- | --- |
| origin\:Earth Aughisky | Trend Micro |
| UUID | e6669606-91ad-11e9-b6f5-374843911989 |
| Galaxy cluster | threat-actor |

## Also known as

- G0015
- Earth Aughisky

## Name attributed by

- Earth Aughisky:3ac8f6fc-9c04-4ebd-bda2-788cc02fe4ed
- `G0015:a1ad5090-2487-46d2-8237-6151a2dd5063`

## References

- <https://www.trendmicro.de/cloud-content/us/pdfs/security-intelligence/white-papers/wp_the_taidoor_campaign.pdf>
- <https://attack.mitre.org/groups/G0015/>
- <https://www.trendmicro.com/en_us/research/22/j/tracking-earth-aughiskys-malware-and-changes.html>
- <https://blog.reversinglabs.com/blog/taidoor-a-truly-persistent-threat>
