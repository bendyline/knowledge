---
id: "ghsa-62ch-8vmq-8xm7"
title: "GHSA-62ch-8vmq-8xm7: figlet is vulnerable to denial of service via unbounded loop when whitespaceBreak is used with a small width"
aliases:
  - "GHSA-62ch-8vmq-8xm7"
  - "CVE-2026-96780"
order: 79738997
ghsa:
  id: "GHSA-62ch-8vmq-8xm7"
  severity: "HIGH"
  published: "2026-10-02T22:39:16Z"
  modified: "2026-10-02T22:39:16Z"
  ecosystems:
    - "npm"
  packages:
    - "figlet"
  cwes:
    - "CWE-835"
---

# GHSA-62ch-8vmq-8xm7: figlet is vulnerable to denial of service via unbounded loop when whitespaceBreak is used with a small width

| Field | Value |
| --- | --- |
| Advisory | GHSA-62ch-8vmq-8xm7 |
| Aliases | CVE-2026-96780 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-835](https://cwe.mitre.org/data/definitions/835.html) |
| Published | 2026-10-02T22:39:16Z |
| Modified | 2026-10-02T22:39:16Z |
| Reviewed by GitHub | 2026-10-02T22:39:16Z |
| Published by NVD | 2026-10-01T21:17:26Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | figlet | introduced 0, fixed 1.11.3 |  |

## Details

##### Impact
A denial-of-service (infinite loop) can occur in `text()` / `textSync()` when
**both**:
- `whitespaceBreak: true` is set, **and**
- `width` is set smaller than the rendered width of a single FIGlet character.
Under these conditions `breakWord()` could never find a valid break point, so the
word-wrapping loop in `generateFigTextLines()` never terminated. This pins a CPU
core and grows memory without bound, blocking the Node.js event loop.

##### Severity
Low or Medium. Triggering requires a non-default configuration (`whitespaceBreak: true`) and
an attacker-controlled `width` value reaching `text()`/`textSync()`. This library is typically
used with fixed options, where this is not
reachable. Applications that pass an untrusted `width` together with
`whitespaceBreak` on a request path are affected.

##### Patches
Fixed in **figlet 1.11.3**. `breakWord()` now always makes forward progress
(emitting an over-wide character on its own line), and FIGlet header parsing now
rejects invalid values (e.g. zero/negative height).

##### Workarounds
Do not expose `width` to untrusted input, or leave `whitespaceBreak` disabled
(the default), or upgrade to 1.11.3.

## References

- WEB: <https://github.com/patorjk/figlet.js/security/advisories/GHSA-62ch-8vmq-8xm7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-96780>
- WEB: <https://github.com/patorjk/figlet.js/pull/169>
- WEB: <https://github.com/patorjk/figlet.js/commit/cb2839d0e53aeafbd361e9587abc72e49e41cbb3>
- PACKAGE: <https://github.com/patorjk/figlet.js>
