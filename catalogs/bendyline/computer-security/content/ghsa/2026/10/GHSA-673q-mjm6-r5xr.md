---
id: "ghsa-673q-mjm6-r5xr"
title: "GHSA-673q-mjm6-r5xr: Next.js: Unauthenticated Remote Code Execution in `use cache` functions returning typed arrays"
aliases:
  - "GHSA-673q-mjm6-r5xr"
order: 79738977
ghsa:
  id: "GHSA-673q-mjm6-r5xr"
  severity: "CRITICAL"
  published: "2026-10-22T16:42:31Z"
  modified: "2026-10-22T16:42:32Z"
  ecosystems:
    - "npm"
  packages:
    - "next"
  cwes:
    - "CWE-502"
---

# GHSA-673q-mjm6-r5xr: Next.js: Unauthenticated Remote Code Execution in \`use cache\` functions returning typed arrays

| Field | Value |
| --- | --- |
| Advisory | GHSA-673q-mjm6-r5xr |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:N` |
| Weaknesses | [CWE-502](https://cwe.mitre.org/data/definitions/502.html) |
| Published | 2026-10-22T16:42:31Z |
| Modified | 2026-10-22T16:42:32Z |
| Reviewed by GitHub | 2026-10-22T16:42:31Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | next | introduced 16.0.0, fixed 16.4.1 | \<= 16.4.0 |

## Details

#### Impact

A vulnerability in applications using App router with Cache Component can lead to remote code execution. The application needs to have a `use cache` function that returns multiple typed arrays.

#### Workaround

There is no known workaround for affected applications with such `use cache` functions. You should upgrade immediately even if your application does not have similar functions.

## References

- WEB: <https://github.com/vercel/next.js/security/advisories/GHSA-673q-mjm6-r5xr>
- WEB: <https://github.com/vercel/next.js/commit/a4cea6aec5da89d116b8960e113189cf51745d2f>
- PACKAGE: <https://github.com/vercel/next.js>
- WEB: <https://github.com/vercel/next.js/releases/tag/v16.4.1>

## Additional data

- **aliases**: (none)
