---
id: "ghsa-3r8g-jcqq-3p5j"
title: "GHSA-3r8g-jcqq-3p5j: SvelteKit: DoS while parsing form data from a remote functions `form`"
aliases:
  - "GHSA-3r8g-jcqq-3p5j"
  - "CVE-2026-128120"
order: 79738883
ghsa:
  id: "GHSA-3r8g-jcqq-3p5j"
  severity: "HIGH"
  published: "2026-11-16T14:57:35Z"
  modified: "2026-11-16T14:57:35Z"
  ecosystems:
    - "npm"
  packages:
    - "@sveltejs/kit"
  cwes:
    - "CWE-407"
---

# GHSA-3r8g-jcqq-3p5j: SvelteKit: DoS while parsing form data from a remote functions \`form\`

| Field | Value |
| --- | --- |
| Advisory | GHSA-3r8g-jcqq-3p5j |
| Aliases | CVE-2026-128120 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-11-16T14:57:35Z |
| Modified | 2026-11-16T14:57:35Z |
| Reviewed by GitHub | 2026-11-16T14:57:35Z |
| Published by NVD | 2026-11-13T20:18:56Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @sveltejs/kit | introduced 2.42.0, fixed 3.1.1 | \<= 3.1.0 |

## Details

This only affects applications using the experimental remote functions flag and utilizing the `form`, `query`, or `command` remote functions. A specially-crafted request could block the event loop for extended periods of time during parsing.

## References

- WEB: <https://github.com/sveltejs/kit/security/advisories/GHSA-3r8g-jcqq-3p5j>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-128120>
- WEB: <https://github.com/sveltejs/kit/commit/24d8ee409d83c438330ff2850b4f159c1222aa27>
- PACKAGE: <https://github.com/sveltejs/kit>
- WEB: <https://github.com/sveltejs/kit/releases/tag/@sveltejs/kit@3.1.1>
