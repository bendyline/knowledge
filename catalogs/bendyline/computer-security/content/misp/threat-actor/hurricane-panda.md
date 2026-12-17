---
id: "misp-0286e80e-b0ed-464f-ad62-beec8536d0cb"
title: "HURRICANE PANDA"
aliases:
  - "HURRICANE PANDA"
misp:
  cluster: "threat-actor"
  uuid: "0286e80e-b0ed-464f-ad62-beec8536d0cb"
  country: "CN"
---

# HURRICANE PANDA

We have investigated their intrusions since 2013 and have been battling them nonstop over the last year at several large telecommunications and technology companies. The determination of this China-based adversary is truly impressive: they are like a dog with a bone.\
HURRICANE PANDA's preferred initial vector of compromise and persistence is a China Chopper webshell – a tiny and easily obfuscated 70 byte text file that consists of an ‘eval()’ command, which is then used to provide full command execution and file upload/download capabilities to the attackers. This script is typically uploaded to a web server via a SQL injection or WebDAV vulnerability, which is often trivial to uncover in a company with a large external web presence.\
Once inside, the adversary immediately moves on to execution of a credential theft tool such as Mimikatz (repacked to avoid AV detection). If they are lucky to have caught an administrator who might be logged into that web server at the time, they will have gained domain administrator credentials and can now roam your network at will via ‘net use’ and ‘wmic’ commands executed through the webshell terminal.

| Field | Value |
| --- | --- |
| Attribution confidence | 50 |
| Country | CN |
| Name attributed by | HURRICANE PANDA\:f9eb432f-2293-48b7-bca4-cc78beb50df0 |
| UUID | 0286e80e-b0ed-464f-ad62-beec8536d0cb |
| Galaxy cluster | threat-actor |

## Targeted sectors

- Technology
- Telecoms

## References

- <http://www.crowdstrike.com/blog/cyber-deterrence-in-action-a-story-of-one-long-hurricane-panda-campaign/>
- <https://www.crowdstrike.com/blog/crowdstrike-discovers-use-64-bit-zero-day-privilege-escalation-exploit-cve-2014-4113-hurricane-panda/>
- <https://www.crowdstrike.com/blog/storm-chasing/>
- <https://www.crowdstrike.com/blog/cyber-deterrence-in-action-a-story-of-one-long-hurricane-panda-campaign/>
