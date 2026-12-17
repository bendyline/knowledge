---
id: "ghsa-94p9-xgh2-xp45"
title: "GHSA-94p9-xgh2-xp45: virtualenv: Downloaded seed wheels (pip/setuptools) are not integrity-checked before use"
aliases:
  - "GHSA-94p9-xgh2-xp45"
  - "CVE-2026-102930"
order: 79739069
ghsa:
  id: "GHSA-94p9-xgh2-xp45"
  severity: "HIGH"
  published: "2026-09-30T23:54:13Z"
  modified: "2026-09-30T23:54:13Z"
  ecosystems:
    - "PyPI"
  packages:
    - "virtualenv"
  cwes:
    - "CWE-494"
---

# GHSA-94p9-xgh2-xp45: virtualenv: Downloaded seed wheels (pip/setuptools) are not integrity-checked before use

| Field | Value |
| --- | --- |
| Advisory | GHSA-94p9-xgh2-xp45 |
| Aliases | CVE-2026-102930 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-494](https://cwe.mitre.org/data/definitions/494.html) |
| Published | 2026-09-30T23:54:13Z |
| Modified | 2026-09-30T23:54:13Z |
| Reviewed by GitHub | 2026-09-30T23:54:13Z |
| Published by NVD | 2026-09-29T21:17:18Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | virtualenv | introduced 0, fixed 21.7.12 | \<= 21.7.11 |

## Details

`download_wheel()` runs `pip download` and hands the result straight to the seeder, with nothing checking the bytes it gets back. The embedded pip and setuptools wheels carry a `BUNDLE_SHA256` that virtualenv checks on every load, but a wheel fetched over the network for the periodic-update feature or the `--download` flag had no equivalent verification.

A compromised index, a stale mirror, or a MITM'd download (when TLS is intercepted, e.g. via a misconfigured or malicious CA) could substitute a different wheel under the same distribution/version/filename, and virtualenv would cache and seed it into every environment created afterward with no warning.

Fixed by computing the downloaded wheel's sha256 and comparing it against the digest PyPI's public JSON API reports for that exact release, independent of which index actually served the file. The check is skipped, not treated as failure, when a custom index (`PIP_INDEX_URL`, `PIP_EXTRA_INDEX_URL`, `PIP_INDEX`) is configured, since a private index can legitimately serve a different, intentionally rebuilt wheel. Fix: https://github.com/pypa/virtualenv/pull/3251

## References

- WEB: <https://github.com/pypa/virtualenv/security/advisories/GHSA-94p9-xgh2-xp45>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102930>
- WEB: <https://github.com/pypa/virtualenv/pull/3251>
- WEB: <https://github.com/pypa/virtualenv/commit/a01ed3e2f239d6ab1fce62c5c7664ccf268fff6d>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/virtualenv/PYSEC-2026-4011.yaml>
- PACKAGE: <https://github.com/pypa/virtualenv>
- WEB: <https://github.com/pypa/virtualenv/releases/tag/21.7.12>
- WEB: <https://pypi.org/project/virtualenv>
