---
id: "ghsa-w7qv-268h-9h3f"
title: "GHSA-w7qv-268h-9h3f: Logging Redactor: PII data in str/repr of non primitive objects was not being redacted"
aliases:
  - "GHSA-w7qv-268h-9h3f"
  - "CVE-2026-63417"
order: 79738890
ghsa:
  id: "GHSA-w7qv-268h-9h3f"
  severity: "HIGH"
  published: "2026-11-09T18:15:18Z"
  modified: "2026-11-09T18:15:18Z"
  ecosystems:
    - "PyPI"
  packages:
    - "loggingredactor"
  cwes:
    - "CWE-532"
---

# GHSA-w7qv-268h-9h3f: Logging Redactor: PII data in str/repr of non primitive objects was not being redacted

| Field | Value |
| --- | --- |
| Advisory | GHSA-w7qv-268h-9h3f |
| Aliases | CVE-2026-63417 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-532](https://cwe.mitre.org/data/definitions/532.html) |
| Published | 2026-11-09T18:15:18Z |
| Modified | 2026-11-09T18:15:18Z |
| Reviewed by GitHub | 2026-11-09T18:15:18Z |
| Published by NVD | 2026-11-03T19:18:09Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | loggingredactor | introduced 0, fixed 0.0.7 |  |

## Details

Impact
PII data in str/repr of non primitive objects was not being redacted, leading to leakage of PII in logs that should have been redacted for custom `__str__` and `__repr__` functions

Patches
The problem has been patched in version 0.0.7.

Workarounds
None without patching.

## References

- WEB: <https://github.com/armurox/loggingredactor/security/advisories/GHSA-w7qv-268h-9h3f>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63417>
- WEB: <https://github.com/armurox/loggingredactor/issues/12>
- WEB: <https://github.com/armurox/loggingredactor/pull/15>
- WEB: <https://github.com/armurox/loggingredactor/commit/361a528e56437b9c269e69f3863de4b3e568391b>
- PACKAGE: <https://github.com/armurox/loggingredactor>
- WEB: <https://github.com/armurox/loggingredactor/releases/tag/0.0.7>
