---
id: "ghsa-6552-jmpc-7cjf"
title: "GHSA-6552-jmpc-7cjf: Duplicate Advisory: XML Signature Wrapping in WS-Security signature verification"
aliases:
  - "GHSA-6552-jmpc-7cjf"
order: 79738788
ghsa:
  id: "GHSA-6552-jmpc-7cjf"
  severity: "HIGH"
  published: "2026-12-11T21:32:52Z"
  modified: "2026-12-22T19:48:20Z"
  withdrawn: "2026-12-22T19:48:20Z"
  ecosystems:
    - "PyPI"
  packages:
    - "zeep"
  cwes:
    - "CWE-347"
---

# GHSA-6552-jmpc-7cjf: Duplicate Advisory: XML Signature Wrapping in WS-Security signature verification

> This advisory was withdrawn on 2026-12-22T19:48:20Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-6552-jmpc-7cjf |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:H/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:N/VI:H/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-347](https://cwe.mitre.org/data/definitions/347.html) |
| Published | 2026-12-11T21:32:52Z |
| Modified | 2026-12-22T19:48:20Z |
| Withdrawn | 2026-12-22T19:48:20Z |
| Reviewed by GitHub | 2026-12-22T19:48:20Z |
| Published by NVD | 2026-12-11T21:20:41Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | zeep | introduced 0.26.0 | \< 5.0.0 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-26xg-pprf-xrpv. This link is maintained to preserve external references.

#### Original Description
zeep from 0.26.0 before 5.0.0 contains an XML signature wrapping vulnerability in _verify_envelope_with_key that fails to require the deserialized soap\:Body be signed or wsu\:Id values be unique. Attackers holding a genuinely signed message can move the signed Body into a header and insert a forged unsigned Body that the application processes as authentic.

## References

- WEB: <https://github.com/mvantellingen/python-zeep/security/advisories/GHSA-26xg-pprf-xrpv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-150361>
- WEB: <https://github.com/mvantellingen/python-zeep/commit/c0b66a4aea65f1dfe6c6bb223bcbda21a8380994>
- WEB: <https://github.com/mvantellingen/python-zeep/blob/4.3.3/src/zeep/wsse/signature.py#L305-L335>
- WEB: <https://github.com/mvantellingen/python-zeep/releases/tag/5.0.0>
- WEB: <https://www.vulncheck.com/advisories/zeep-from-0.26.0-before-5.0.0-xml-signature-wrapping-via-ws-security-verification>

## Additional data

- **aliases**: (none)
