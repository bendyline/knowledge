---
id: "ghsa-3w57-8xmc-8v26"
title: "GHSA-3w57-8xmc-8v26: AnyIO run_process/open_process ignores extra_groups and can retain parent supplementary groups"
aliases:
  - "GHSA-3w57-8xmc-8v26"
  - "CVE-2026-63349"
order: 79739081
ghsa:
  id: "GHSA-3w57-8xmc-8v26"
  severity: "HIGH"
  published: "2026-09-18T17:17:23Z"
  modified: "2026-09-18T17:17:23Z"
  ecosystems:
    - "PyPI"
  packages:
    - "anyio"
  cwes:
    - "CWE-266"
    - "CWE-269"
---

# GHSA-3w57-8xmc-8v26: AnyIO run_process/open_process ignores extra_groups and can retain parent supplementary groups

| Field | Value |
| --- | --- |
| Advisory | GHSA-3w57-8xmc-8v26 |
| Aliases | CVE-2026-63349 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:H/AT:P/PR:H/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-266](https://cwe.mitre.org/data/definitions/266.html), [CWE-269](https://cwe.mitre.org/data/definitions/269.html) |
| Published | 2026-09-18T17:17:23Z |
| Modified | 2026-09-18T17:17:23Z |
| Reviewed by GitHub | 2026-09-18T17:17:23Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | anyio | introduced 4.14.0, fixed 4.14.2 |  |

## Details

AnyIO 4.14.0 accepts the POSIX extra_groups argument on anyio.run_process() and anyio.open_process(), but open_process() forwards the wrong variable to the backend: when extra_groups is not None, it assigns kwargs["extra_groups"] = group instead of extra_groups. As a result, callers cannot reliably clear or set supplementary groups for child processes. In a disposable Linux container, Python's subprocess.run(..., extra_groups=[]) clears a synthetic parent supplementary group list, while anyio.run_process(..., extra_groups=[]) preserves the parent groups. If group is also supplied, AnyIO passes an integer as extra_groups and the call fails with TypeError. This is a POSIX privilege-dropping correctness issue for applications that rely on AnyIO subprocess helpers to launch less-privileged child processes.

## References

- WEB: <https://github.com/agronholm/anyio/security/advisories/GHSA-3w57-8xmc-8v26>
- WEB: <https://github.com/agronholm/anyio/pull/1209>
- WEB: <https://github.com/agronholm/anyio/commit/eb562e6462ee46b1904e50b02ce00a858cdeb200>
- PACKAGE: <https://github.com/agronholm/anyio>
- WEB: <https://github.com/agronholm/anyio/releases/tag/4.14.2>
