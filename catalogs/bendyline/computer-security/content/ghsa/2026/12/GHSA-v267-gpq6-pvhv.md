---
id: "ghsa-v267-gpq6-pvhv"
title: "GHSA-v267-gpq6-pvhv: vllm: Oversized images can exhaust server memory and disrupt service"
aliases:
  - "GHSA-v267-gpq6-pvhv"
  - "CVE-2026-59719"
order: 79738783
ghsa:
  id: "GHSA-v267-gpq6-pvhv"
  severity: "HIGH"
  published: "2026-12-16T18:30:48Z"
  modified: "2026-12-16T18:30:49Z"
  ecosystems:
    - "PyPI"
  packages:
    - "vllm"
  cwes:
    - "CWE-409"
---

# GHSA-v267-gpq6-pvhv: vllm: Oversized images can exhaust server memory and disrupt service

| Field | Value |
| --- | --- |
| Advisory | GHSA-v267-gpq6-pvhv |
| Aliases | CVE-2026-59719 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-409](https://cwe.mitre.org/data/definitions/409.html) |
| Published | 2026-12-16T18:30:48Z |
| Modified | 2026-12-16T18:30:49Z |
| Reviewed by GitHub | 2026-12-16T18:30:48Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | vllm | introduced 0, fixed 0.25.0 |  |

## Details

#### Summary

The vLLM multimodal image loader can exhaust server memory when it decodes an image with excessive dimensions. Deployments that accept user-supplied images are affected.

#### Details

The loader opened images with Pillow and proceeded to normalization and pixel decoding without enforcing a vLLM pixel limit. Decoding can allocate substantially more memory than the encoded file occupies.

#### Impact

Exhausting host memory can terminate the API worker and interrupt service for other requests.

#### Affected versions

This affects `vllm` versions `< 0.25.0`. The first fixed release is `0.25.0`.

#### Remediation

The image loader now checks the declared width and height against `VLLM_MAX_IMAGE_PIXELS` before normalization and pixel decoding. Keep a finite pixel limit enabled on deployments that accept untrusted images.

A fix for this was introduced in https://github.com/vllm-project/vllm/pull/47010.

## References

- WEB: <https://github.com/vllm-project/vllm/security/advisories/GHSA-v267-gpq6-pvhv>
- WEB: <https://github.com/vllm-project/vllm/pull/47010>
- WEB: <https://github.com/vllm-project/vllm/commit/364ee36af1ed72a7ae3700b14db8099bc1b94e6c>
- PACKAGE: <https://github.com/vllm-project/vllm>
- WEB: <https://github.com/vllm-project/vllm/releases/tag/v0.25.0>
