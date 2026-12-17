---
id: "ghsa-f623-hjm8-5wg5"
title: "GHSA-f623-hjm8-5wg5: Duplicate Advisory: vLLM: Request-controlled mm_processor_kwargs.code_revision allows remote code execution"
aliases:
  - "GHSA-f623-hjm8-5wg5"
order: 79738978
ghsa:
  id: "GHSA-f623-hjm8-5wg5"
  severity: "CRITICAL"
  published: "2026-10-21T03:32:16Z"
  modified: "2026-10-27T15:36:11Z"
  withdrawn: "2026-10-27T15:36:11Z"
  ecosystems:
    - "PyPI"
  packages:
    - "vllm"
  cwes:
    - "CWE-94"
---

# GHSA-f623-hjm8-5wg5: Duplicate Advisory: vLLM: Request-controlled mm_processor_kwargs.code_revision allows remote code execution

> This advisory was withdrawn on 2026-10-27T15:36:11Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-f623-hjm8-5wg5 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-21T03:32:16Z |
| Modified | 2026-10-27T15:36:11Z |
| Withdrawn | 2026-10-27T15:36:11Z |
| Reviewed by GitHub | 2026-10-27T15:36:11Z |
| Published by NVD | 2026-10-21T01:17:28Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | vllm | introduced 0.7.3, fixed 0.31.0 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-h3rc-6mm3-gc2m. This link is maintained to preserve external references.

#### Original Description
vLLM from 0.7.3 before 0.31.0 forwards the request-supplied mm_processor_kwargs.code_revision to Transformers AutoProcessor.from_pretrained, letting clients select which revision of a model's dynamic processor code is imported when trust_remote_code is enabled. An attacker controlling a revision in the served model repository can send a multimodal request to the unauthenticated /tokenize endpoint to execute arbitrary Python in the vLLM API process.

## References

- WEB: <https://github.com/vllm-project/vllm/security/advisories/GHSA-h3rc-6mm3-gc2m>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114053>
- WEB: <https://github.com/vllm-project/vllm/commit/570735520942b6428ae98f1eb442c6d88adae55e>
- WEB: <https://www.vulncheck.com/advisories/vllm-0.7.3-before-0.31.0-rce-via-mm-processor-kwargs-code-revision>

## Additional data

- **aliases**: (none)
