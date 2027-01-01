---
id: "ghsa-jhx3-h4jg-xvj3"
title: "GHSA-jhx3-h4jg-xvj3: Duplicate Advisory: numcodecs: Arbitrary code execution when decoding data with the Pickle codec"
aliases:
  - "GHSA-jhx3-h4jg-xvj3"
order: 79738789
ghsa:
  id: "GHSA-jhx3-h4jg-xvj3"
  severity: "HIGH"
  published: "2026-12-10T03:31:14Z"
  modified: "2026-12-21T22:56:49Z"
  withdrawn: "2026-12-21T22:56:48Z"
  ecosystems:
    - "PyPI"
  packages:
    - "numcodecs"
  cwes:
    - "CWE-502"
---

# GHSA-jhx3-h4jg-xvj3: Duplicate Advisory: numcodecs: Arbitrary code execution when decoding data with the Pickle codec

> This advisory was withdrawn on 2026-12-21T22:56:48Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-jhx3-h4jg-xvj3 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-502](https://cwe.mitre.org/data/definitions/502.html) |
| Published | 2026-12-10T03:31:14Z |
| Modified | 2026-12-21T22:56:49Z |
| Withdrawn | 2026-12-21T22:56:48Z |
| Reviewed by GitHub | 2026-12-21T22:56:48Z |
| Published by NVD | 2026-12-10T02:17:32Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | numcodecs | introduced 0.1.0 | \< 0.15.2 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-jqc8-qjfv-5m6r. This link is maintained to preserve external references.

#### Original Description
numcodecs 0.1.0 before 0.15.2, 0.16.0 before 0.16.6, and 0.17.0 before 0.17.1 contains a deserialization of untrusted data vulnerability in Pickle.decode that passes chunk bytes directly to pickle.loads. Attackers can publish arrays whose metadata, such as a Zarr v2 .zarray file, names the default-registered pickle codec with malicious chunk data to execute code when victims read them.

## References

- WEB: <https://github.com/zarr-developers/numcodecs/security/advisories/GHSA-jqc8-qjfv-5m6r>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-149205>
- WEB: <https://github.com/zarr-developers/numcodecs/commit/40c29ef2a886f74df10a5debe5db868c11432f4d>
- WEB: <https://github.com/zarr-developers/numcodecs/commit/54fc2744c5d08adcb1f987204d690d41dfc48785>
- WEB: <https://github.com/zarr-developers/numcodecs/commit/c00099581671a7bb5b8d7db6a90ade4d02212891>
- WEB: <https://github.com/zarr-developers/numcodecs/blob/v0.17.0/src/numcodecs/__init__.py#L92-L94>
- WEB: <https://github.com/zarr-developers/numcodecs/blob/v0.17.0/src/numcodecs/pickles.py#L41-L43>
- WEB: <https://github.com/zarr-developers/numcodecs/releases/tag/v0.15.2>
- WEB: <https://github.com/zarr-developers/numcodecs/releases/tag/v0.16.6>
- WEB: <https://github.com/zarr-developers/numcodecs/releases/tag/v0.17.1>
- WEB: <https://www.vulncheck.com/advisories/numcodecs-0.1.0-before-0.15.2-0.16.0-before-0.16.6-and-0.17.0-before-0.17.1-rce-via-pickle-codec>

## Additional data

- **aliases**: (none)
