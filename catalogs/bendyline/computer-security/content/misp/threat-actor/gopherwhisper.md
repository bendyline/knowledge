---
id: "misp-d35a871f-402b-4a0e-a702-04e886abe883"
title: "GopherWhisper"
aliases:
  - "GopherWhisper"
misp:
  cluster: "threat-actor"
  uuid: "d35a871f-402b-4a0e-a702-04e886abe883"
  country: "CN"
---

# GopherWhisper

GopherWhisper is a China-aligned APT that routes C2 traffic through legitimate enterprise platforms like Slack, Discord, and Microsoft 365 Outlook to evade detection. Its toolkit includes the LaxGopher backdoor for Slack, RatGopher for Discord, and CompactGopher for data exfiltration via file.io. The group employs DLL side-loading via JabGopher and uses raw OpenSSL socket C2 on port 443 with the SSLORDoor backdoor. GopherWhisper has targeted Mongolian government entities and is assessed to have additional unidentified victims in Central Asia.

| Field | Value |
| --- | --- |
| Country | CN |
| UUID | d35a871f-402b-4a0e-a702-04e886abe883 |
| Galaxy cluster | threat-actor |

## References

- <https://web-assets.esetstatic.com/wls/en/papers/white-papers/gopherwhisper-burrow-full-malware.pdf>
