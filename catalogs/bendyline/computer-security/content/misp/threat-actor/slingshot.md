---
id: "misp-4fcbd08a-8ea6-11e9-8bf2-970182ab6bb5"
title: "Slingshot"
aliases:
  - "Slingshot"
misp:
  cluster: "threat-actor"
  uuid: "4fcbd08a-8ea6-11e9-8bf2-970182ab6bb5"
---

# Slingshot

While analysing an incident which involved a suspected keylogger, we identified a malicious library able to interact with a virtual file system, which is usually the sign of an advanced APT actor. This turned out to be a malicious loader internally named ‘Slingshot’, part of a new, and highly sophisticated attack platform that rivals Project Sauron and Regin in complexity.\
While for most victims the infection vector for Slingshot remains unknown, we were able to find several cases where the attackers got access to MikroTik routers and placed a component downloaded by Winbox Loader, a management suite for MikroTik routers. In turn, this infected the administrator of the router.\
We believe this cluster of activity started in at least 2012 and was still active at the time of this analysis (February 2018).

| Field | Value |
| --- | --- |
| Name attributed by | Slingshot:0d4886f9-97e1-4cb2-8822-580fd09540e5 |
| UUID | 4fcbd08a-8ea6-11e9-8bf2-970182ab6bb5 |
| Galaxy cluster | threat-actor |

## References

- <https://securelist.com/apt-slingshot/84312/>
