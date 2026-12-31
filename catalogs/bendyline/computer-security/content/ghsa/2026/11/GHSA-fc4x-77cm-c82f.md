---
id: "ghsa-fc4x-77cm-c82f"
title: "GHSA-fc4x-77cm-c82f: promzard context property names allow JavaScript code injection"
aliases:
  - "GHSA-fc4x-77cm-c82f"
  - "CVE-2026-127109"
order: 79738887
ghsa:
  id: "GHSA-fc4x-77cm-c82f"
  severity: "HIGH"
  published: "2026-11-12T18:31:44Z"
  modified: "2026-12-21T23:16:32Z"
  ecosystems:
    - "npm"
  packages:
    - "promzard"
  cwes:
    - "CWE-94"
---

# GHSA-fc4x-77cm-c82f: promzard context property names allow JavaScript code injection

| Field | Value |
| --- | --- |
| Advisory | GHSA-fc4x-77cm-c82f |
| Aliases | CVE-2026-127109 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-11-12T18:31:44Z |
| Modified | 2026-12-21T23:16:32Z |
| Reviewed by GitHub | 2026-12-21T23:16:31Z |
| Published by NVD | 2026-11-12T16:19:07Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | promzard | introduced 0, last_affected 4.0.0 |  |

## Details

A code injection vulnerability in promzard’s template-loading functionality allows an attacker who can control property names in the context object (ctx) to execute arbitrary code with the privileges of the Node.js process. The library inserts context property names into a generated function’s parameter list without validation or escaping and evaluates the resulting source using `vm.runInThisContext()`. A crafted property name can escape the parameter list and inject JavaScript code, even when the template file is fully trusted.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-127109>
- PACKAGE: <https://github.com/npm/promzard>
- WEB: <https://www.kb.cert.org/vuls/id/685399>
