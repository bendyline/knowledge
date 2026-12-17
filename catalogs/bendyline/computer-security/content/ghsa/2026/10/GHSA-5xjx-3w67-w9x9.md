---
id: "ghsa-5xjx-3w67-w9x9"
title: "GHSA-5xjx-3w67-w9x9: pypi-publish action revocation of CA in the chain that Sigstore uses in Trusted Publishing and Digital Attestations for PyPI"
aliases:
  - "GHSA-5xjx-3w67-w9x9"
order: 79738969
ghsa:
  id: "GHSA-5xjx-3w67-w9x9"
  severity: "CRITICAL"
  published: "2026-10-30T20:24:24Z"
  modified: "2026-10-30T20:24:24Z"
  ecosystems:
    - "GitHub Actions"
  packages:
    - "pypa/gh-action-pypi-publish"
  cwes:
    - "CWE-295"
---

# GHSA-5xjx-3w67-w9x9: pypi-publish action revocation of CA in the chain that Sigstore uses in Trusted Publishing and Digital Attestations for PyPI

| Field | Value |
| --- | --- |
| Advisory | GHSA-5xjx-3w67-w9x9 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Published | 2026-10-30T20:24:24Z |
| Modified | 2026-10-30T20:24:24Z |
| Reviewed by GitHub | 2026-10-30T20:24:24Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| GitHub Actions | pypa/gh-action-pypi-publish | introduced 0, fixed 1.14.3 | \<= 1.14.2 |

## Details

##### Summary

The [pypi-publish action][pypi-publish] versions before 1.14.2 used to bundle the `emSign` root CA trust store certificate through the `certifi` distribution. It has since been removed through the bundle and the new version no longer includes them.

[pypi-publish]: https://github.com/marketplace/actions/pypi-publish

##### Details

The `certifi`-provided TLS trust store is typically used by many projects in the Python ecosystem, including Sigstore that [pypi-publish] relies on for Trusted Publishing and Digital Attestations.

##### Related

The external compromise is being tracked at https://emudhra.we-have-a-problem.com

## References

- WEB: <https://github.com/pypa/gh-action-pypi-publish/security/advisories/GHSA-5xjx-3w67-w9x9>
- PACKAGE: <https://github.com/pypa/gh-action-pypi-publish>

## Additional data

- **aliases**: (none)
