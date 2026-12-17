---
id: "misp-a9000eaf-2b75-4ec7-8dcf-fe1bb5c77470"
title: "ALLANITE"
aliases:
  - "ALLANITE"
  - "Palmetto Fusion"
  - "Allanite"
misp:
  cluster: "threat-actor"
  uuid: "a9000eaf-2b75-4ec7-8dcf-fe1bb5c77470"
---

# ALLANITE

Adversaries abusing ICS (based on Dragos Inc adversary list).\
ALLANITE accesses business and industrial control (ICS) networks, conducts reconnaissance, and gathers intelligence in United States and United Kingdom electric utility sectors. Dragos assesses with moderate confidence that ALLANITE operators continue to maintain ICS network access to: (1) understand the operational environment necessary to develop disruptive capabilities, (2) have ready access from which to disrupt electric utilities.\
ALLANITE uses email phishing campaigns and compromised websites called watering holes to steal credentials and gain access to target networks, including collecting and distributing screenshots of industrial control systems. ALLANITE operations limit themselves to information gathering and have not demonstrated any disruptive or damaging capabilities.\
ALLANITE conducts malware-less operations primarily leveraging legitimate and available tools in the Windows operating system.

| Field | Value |
| --- | --- |
| Capabilities | Powershell scripts, THC Hydra, SecretsDump, Inveigh, PSExec |
| Mode of operation | Watering-hole and phishing leading to ICS recon and screenshot collection |
| Active since | 2017 |
| Victimology | Electric utilities, US and UK |
| UUID | a9000eaf-2b75-4ec7-8dcf-fe1bb5c77470 |
| Galaxy cluster | threat-actor |

## Also known as

- Palmetto Fusion
- Allanite

## Name attributed by

- `ALLANITE:e4ed3168-7830-490f-9eed-d1b3ef2daccd`
- `Allanite:e4ed3168-7830-490f-9eed-d1b3ef2daccd`

## Related

- similar: fd28d200-2f1f-464a-af1f-fcadac7640a1 (not in this catalog) — `estimative-language:likelihood-probability="almost-certain"`

## References

- <https://dragos.com/adversaries.html>
- <https://dragos.com/blog/20180510Allanite.html>
