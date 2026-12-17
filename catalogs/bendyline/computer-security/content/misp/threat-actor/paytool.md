---
id: "misp-e08ab051-f2d5-42c3-960f-efffebaa7f7c"
title: "PayTool"
aliases:
  - "PayTool"
misp:
  cluster: "threat-actor"
  uuid: "e08ab051-f2d5-42c3-960f-efffebaa7f7c"
---

# PayTool

PayTool is a threat actor that operates a phishing ecosystem focused on traffic violation and fine payment scams targeting Canadians through SMS-based social engineering. Their campaigns impersonate Canadian government traffic enforcement services, utilizing a federal-style "Traffic Ticket Search Portal" model that aggregates provincial fine payment portals. PayTool maintains a pool of generic domains to ensure continuity when specific provincial domains are blacklisted, exploiting brand trust with disposable domains. Recommendations include implementing DNS and web gateway controls to block newly registered domains and known PayTool-related IP ranges.

| Field | Value |
| --- | --- |
| UUID | e08ab051-f2d5-42c3-960f-efffebaa7f7c |
| Galaxy cluster | threat-actor |

## References

- <https://www.cloudsek.com/blog/pivoting-from-paytool-tracking-various-frauds-and-e-crime-targeting-canada>
- <https://flare.io/learn/resources/blog/paytool-targets-canadians-traffic-scams>
