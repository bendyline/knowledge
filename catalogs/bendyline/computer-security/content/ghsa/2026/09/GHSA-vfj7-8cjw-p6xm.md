---
id: "ghsa-vfj7-8cjw-p6xm"
title: "GHSA-vfj7-8cjw-p6xm: Withdrawn Advisory: braces vulnerable to stack-exhaustion denial of service through deeply nested patterns"
aliases:
  - "GHSA-vfj7-8cjw-p6xm"
  - "CVE-2026-93687"
order: 79739081
ghsa:
  id: "GHSA-vfj7-8cjw-p6xm"
  severity: "HIGH"
  published: "2026-09-18T18:31:41Z"
  modified: "2026-10-23T12:53:02Z"
  withdrawn: "2026-10-23T12:53:02Z"
  ecosystems:
    - "npm"
  packages:
    - "braces"
  cwes:
    - "CWE-674"
---

# GHSA-vfj7-8cjw-p6xm: Withdrawn Advisory: braces vulnerable to stack-exhaustion denial of service through deeply nested patterns

> This advisory was withdrawn on 2026-10-23T12:53:02Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-vfj7-8cjw-p6xm |
| Aliases | CVE-2026-93687 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-674](https://cwe.mitre.org/data/definitions/674.html) |
| Published | 2026-09-18T18:31:41Z |
| Modified | 2026-10-23T12:53:02Z |
| Withdrawn | 2026-10-23T12:53:02Z |
| Reviewed by GitHub | 2026-10-02T22:36:33Z |
| Published by NVD | 2026-09-18T16:17:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | braces | introduced 0, last_affected 3.0.3 |  |

## Details

##### Withdrawn Advisory
This advisory has been withdrawn because it's not a practically exploitable vulnerability. This link is maintained to preserve external references.

##### Original Description
braces through 3.0.3 contains a stack overflow vulnerability in the recursive AST walkers that lack depth guards. Attackers can supply deeply nested brace patterns under the character limit to exhaust the call stack and terminate the Node.js process with an uncaught RangeError.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-93687>
- WEB: <https://github.com/micromatch/braces/issues/70>
- WEB: <https://github.com/micromatch/braces/issues/73#issuecomment-5996574974>
- PACKAGE: <https://github.com/micromatch/braces>
- WEB: <https://github.com/micromatch/braces/blob/3.0.3/lib/compile.js#L49-L53>
- WEB: <https://github.com/micromatch/braces/blob/3.0.3/lib/expand.js#L102-L105>
- WEB: <https://github.com/micromatch/braces/blob/3.0.3/lib/parse.js#L38-L40>
- WEB: <https://www.vulncheck.com/advisories/braces-through-3.0.3-stack-overflow-via-deeply-nested-patterns>
