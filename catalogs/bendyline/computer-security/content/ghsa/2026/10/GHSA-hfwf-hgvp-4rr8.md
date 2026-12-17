---
id: "ghsa-hfwf-hgvp-4rr8"
title: "GHSA-hfwf-hgvp-4rr8: Duplicate Advisory: vLLM vulnerable to remote denial of service through forged multimodal UUID cache desynchronization"
aliases:
  - "GHSA-hfwf-hgvp-4rr8"
order: 79738978
ghsa:
  id: "GHSA-hfwf-hgvp-4rr8"
  severity: "HIGH"
  published: "2026-10-21T03:32:14Z"
  modified: "2026-10-23T20:43:19Z"
  withdrawn: "2026-10-23T20:43:19Z"
  ecosystems:
    - "PyPI"
  packages:
    - "vllm"
  cwes:
    - "CWE-345"
---

# GHSA-hfwf-hgvp-4rr8: Duplicate Advisory: vLLM vulnerable to remote denial of service through forged multimodal UUID cache desynchronization

> This advisory was withdrawn on 2026-10-23T20:43:19Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-hfwf-hgvp-4rr8 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-345](https://cwe.mitre.org/data/definitions/345.html) |
| Published | 2026-10-21T03:32:14Z |
| Modified | 2026-10-23T20:43:19Z |
| Withdrawn | 2026-10-23T20:43:19Z |
| Reviewed by GitHub | 2026-10-23T20:43:19Z |
| Published by NVD | 2026-10-21T01:17:27Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | vllm | introduced 0 | \< 0.31.0 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-p92p-rxj5-7p2x. This link is maintained to preserve external references.

#### Original Description
vLLM before 0.31.0 uses a client-supplied multimodal uuid verbatim as cache identity with no consistency check on cache hits, allowing engine crashes. Unauthenticated attackers can desynchronize the P0/P1 processor caches to trigger a fatal token-placeholder mismatch, killing the entire serving instance until restarted.

## References

- WEB: <https://github.com/vllm-project/vllm/security/advisories/GHSA-p92p-rxj5-7p2x>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114050>
- WEB: <https://www.vulncheck.com/advisories/vllm-before-0.31.0-remote-engine-crash-via-forged-multimodal-uuid>

## Additional data

- **aliases**: (none)
