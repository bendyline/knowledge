---
id: "ghsa-cj6c-8r52-wgg4"
title: "GHSA-cj6c-8r52-wgg4: AbstractIntegratedModule: Pickle loads Security Vulnerability in the P2P Layer"
aliases:
  - "GHSA-cj6c-8r52-wgg4"
  - "CVE-2026-97386"
order: 79738777
ghsa:
  id: "GHSA-cj6c-8r52-wgg4"
  severity: "CRITICAL"
  published: "2026-12-22T19:44:18Z"
  modified: "2026-12-22T19:44:19Z"
  ecosystems:
    - "PyPI"
  packages:
    - "AbstractIntegratedModule"
  cwes:
    - "CWE-502"
---

# GHSA-cj6c-8r52-wgg4: AbstractIntegratedModule: Pickle loads Security Vulnerability in the P2P Layer

| Field | Value |
| --- | --- |
| Advisory | GHSA-cj6c-8r52-wgg4 |
| Aliases | CVE-2026-97386 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-502](https://cwe.mitre.org/data/definitions/502.html) |
| Published | 2026-12-22T19:44:18Z |
| Modified | 2026-12-22T19:44:19Z |
| Reviewed by GitHub | 2026-12-22T19:44:18Z |
| Published by NVD | 2026-12-11T22:18:25Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | AbstractIntegratedModule | introduced 0.1.0 | \< 0.8.2 |

## Details

- Vulnerabilities and Impacts
AbstractIntegratedModule has a Vulnerability in its P2P Layer using Socket based comms, The Vulnerability includes:

- Vulnerability — pickle.loads() before signature verification (line 6797)
CONFIRMED. The exact sequence is:
message = pickle.loads(data) # line 6797 — deserializes first
if not self._verify_signature(...): # line 6802 — verifies AFTER
This is a real pre-auth deserialization vulnerability.
Any attacker who can reach the socket can send crafted pickle
data that executes arbitrary code BEFORE the signature is ever checked.

- Patches
The Problem Has been Patched, the underlying patches are:
Fixed in 0.8.2:
→ Empty allowed_ips in PRODUCTION/HARDENED mode now DENIES
external IPs instead of allowing all
→ Startup validation warns about dangerous config combinations
→ Loopback (127.0.0.1) always permitted for local agent comms
→ DEVELOPMENT/STAGING retains allow-all behavior with explicit warning
since local P2P testing requires it
-> used json.loads encoded with utf-8 for better security.

All users who must use P2P For Deployment must use version 0.8.2+ To avoid the Stated vulnerabilities.

- Workarounds
AbstractIntegratedModule Already Has Robust SSL Based Authentication and Rate Limiting security to prevent this Vulnerabilities in older version, these Security features are already hardened.

- Credits:
DU Hongfei
Institute of Software, Chinese Academy of Sciences

## References

- WEB: <https://github.com/Micro-Novelty/IntegratedPipeline-Framework-for-Continual-learning-Machine-Learning-Models/security/advisories/GHSA-cj6c-8r52-wgg4>
- WEB: <https://github.com/Micro-Novelty/IntegratedPipeline-Specialized-Non-LLM-AI-Agent-Framework/security/advisories/GHSA-cj6c-8r52-wgg4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-97386>
- WEB: <https://github.com/Micro-Novelty/IntegratedPipeline-Framework-for-Continual-learning-Machine-Learning-Models/commit/21501da815a782d18383b2746fffc1115a367e50>
- PACKAGE: <https://github.com/Micro-Novelty/IntegratedPipeline-Framework-for-Continual-learning-Machine-Learning-Models>
- WEB: <https://github.com/Micro-Novelty/abstract-modules/releases/tag/v0.8.2>
