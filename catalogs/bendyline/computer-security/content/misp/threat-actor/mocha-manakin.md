---
id: "misp-f2bbe78d-0701-467a-bc5b-3f4423181503"
title: "Mocha Manakin"
aliases:
  - "Mocha Manakin"
misp:
  cluster: "threat-actor"
  uuid: "f2bbe78d-0701-467a-bc5b-3f4423181503"
---

# Mocha Manakin

Mocha Manakin is a threat actor that employs the paste and run technique for initial access, tricking users into executing scripts that download various payloads, including LummaC2, HijackLoader, and Vidar. This actor is notable for utilizing a bespoke NodeJS-based backdoor named NodeInitRAT, which facilitates persistence and reconnaissance activities while communicating with adversary-controlled servers over HTTP. Mocha Manakin has been linked to Interlock ransomware, and while direct ransomware activity has not been observed, there is moderate confidence that unmitigated activity may lead to such outcomes. The effectiveness of paste and run lures, distributed through methods like phishing and web browser injects, has contributed to the actor's increased scope and scale.

| Field | Value |
| --- | --- |
| UUID | f2bbe78d-0701-467a-bc5b-3f4423181503 |
| Galaxy cluster | threat-actor |

## References

- <https://redcanary.com/blog/threat-intelligence/mocha-manakin-nodejs-backdoor/>
