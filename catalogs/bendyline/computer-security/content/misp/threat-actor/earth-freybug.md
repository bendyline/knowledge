---
id: "misp-c6e2e5ba-ffad-4258-8b6e-775b3fa230c3"
title: "Earth Freybug"
aliases:
  - "Earth Freybug"
misp:
  cluster: "threat-actor"
  uuid: "c6e2e5ba-ffad-4258-8b6e-775b3fa230c3"
  country: "CN"
---

# Earth Freybug

Earth Freybug, identified as a subset of APT41, is a cyberthreat group active since at least 2012, engaging in espionage and financially motivated activities across various sectors worldwide. The tactics, techniques, and procedures (TTPs) used in this campaign are similar to the ones from a campaign (Operation CuckooBees) described in an article published by Cybereason. They employ a diverse toolkit, including LOLBins and custom malware, to execute sophisticated cyberespionage attacks. The group's recent tactics involve DLL hijacking and API unhooking through a newly discovered malware named UNAPIMON, which prevents child processes from being monitored. This technique was observed in a vmtoolsd.exe process creating remote tasks to deploy malicious batch files for reconnaissance and backdoor access. UNAPIMON's simplicity and use of Microsoft Detours for defense evasion highlight the group's evolving methods and the need for vigilant security measures, such as restricting admin privileges and adhering to the principle of least privilege. Earth Freybug's persistence and creativity in refining their techniques underscore the ongoing threat they pose and the importance of proactive cybersecurity practices.

| Field | Value |
| --- | --- |
| Country | CN |
| Name attributed by | Earth Freybug:3ac8f6fc-9c04-4ebd-bda2-788cc02fe4ed |
| origin\:Earth Freybug | Trend Micro |
| UUID | c6e2e5ba-ffad-4258-8b6e-775b3fa230c3 |
| Galaxy cluster | threat-actor |

## References

- <https://www.trendmicro.com/en_us/research/24/d/earth-freybug.html>
