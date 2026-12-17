---
id: "ghsa-3cgq-c484-rx5j"
title: "GHSA-3cgq-c484-rx5j: Duplicate Advisory: vLLM 0.7.3 before 0.31.0 DoS via Unvalidated mm_processor_kwargs"
aliases:
  - "GHSA-3cgq-c484-rx5j"
order: 79738978
ghsa:
  id: "GHSA-3cgq-c484-rx5j"
  severity: "HIGH"
  published: "2026-10-21T03:32:16Z"
  modified: "2026-10-23T20:58:03Z"
  withdrawn: "2026-10-23T20:58:03Z"
  ecosystems:
    - "PyPI"
  packages:
    - "vllm"
  cwes:
    - "CWE-400"
---

# GHSA-3cgq-c484-rx5j: Duplicate Advisory: vLLM 0.7.3 before 0.31.0 DoS via Unvalidated mm_processor_kwargs

> This advisory was withdrawn on 2026-10-23T20:58:03Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-3cgq-c484-rx5j |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-10-21T03:32:16Z |
| Modified | 2026-10-23T20:58:03Z |
| Withdrawn | 2026-10-23T20:58:03Z |
| Reviewed by GitHub | 2026-10-23T20:58:03Z |
| Published by NVD | 2026-10-21T01:17:28Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | vllm | introduced 0.7.3 | \< 0.31.0 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-gx7p-2j49-hfq4. This link is maintained to preserve external references.

#### Original Description
vLLM from 0.7.3 before 0.31.0 contains an uncontrolled resource consumption vulnerability that allows remote clients to control multimodal processor parameters by supplying per-request mm_processor_kwargs. Attackers can set large image size, patch count, crop count, or frame count values in Isaac, InternVL, H2OVL, and other processors to exhaust memory and terminate the shared server.

## References

- WEB: <https://github.com/vllm-project/vllm/security/advisories/GHSA-gx7p-2j49-hfq4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114055>
- WEB: <https://www.vulncheck.com/advisories/vllm-0.7.3-before-0.31.0-dos-via-unvalidated-mm-processor-kwargs>

## Additional data

- **aliases**: (none)
