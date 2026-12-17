---
id: "ghsa-m6qr-m48x-3xhh"
title: "GHSA-m6qr-m48x-3xhh: cross-spawn: Argument injection on Windows via backslashes before a double quote"
aliases:
  - "GHSA-m6qr-m48x-3xhh"
  - "CVE-2026-137198"
order: 79738795
ghsa:
  id: "GHSA-m6qr-m48x-3xhh"
  severity: "HIGH"
  published: "2026-12-04T00:14:09Z"
  modified: "2026-12-04T00:14:09Z"
  ecosystems:
    - "npm"
  packages:
    - "cross-spawn"
  cwes:
    - "CWE-88"
---

# GHSA-m6qr-m48x-3xhh: cross-spawn: Argument injection on Windows via backslashes before a double quote

| Field | Value |
| --- | --- |
| Advisory | GHSA-m6qr-m48x-3xhh |
| Aliases | CVE-2026-137198 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:N/VI:H/VA:L/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-88](https://cwe.mitre.org/data/definitions/88.html) |
| Published | 2026-12-04T00:14:09Z |
| Modified | 2026-12-04T00:14:09Z |
| Reviewed by GitHub | 2026-12-04T00:14:09Z |
| Published by NVD | 2026-11-30T21:17:25Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | cross-spawn | introduced 7.0.4, fixed 7.1.0 |  |
| npm | cross-spawn | introduced 6.0.6, fixed 6.0.7; versions 6.0.6 |  |

## Details

##### Impact

On Windows, when `cross-spawn` runs a command through `cmd.exe`, it quotes each argument and doubles the backslashes that precede a double quote or the end of the argument, so that they aren't taken as escaping the quote.

Since `7.0.4`, `7.0.5` and `6.0.6`, which changed the regular expressions to fix a ReDoS vulnerability (GHSA-3xgq-45jj-v275), backslash runs weren't doubled correctly: `7.0.4` didn't double them at all, and `7.0.5`, `7.0.6` and `6.0.6` added only one backslash to each run. An argument with two or more backslashes before a double quote, or at its end, had its closing quote escaped, which let it split into extra arguments or swallow the next ones:

```js
const spawn = require('cross-spawn');

// On Windows, the program received two arguments: `x\\` and `--evil`
spawn.sync('foo.cmd', ['x\\\\" --evil']);
```

The caller can't tell: the command still exits successfully and nothing is written to stderr. Even an ordinary directory path such as `C:\some\dir\\` makes the caller's following arguments disappear.

Applications are affected if they pass untrusted input as arguments to a command that runs through `cmd.exe` on Windows, which includes every npm cmd-shim in `node_modules/.bin`. The impact depends on the program: one that accepts extra arguments may act on the injected ones, e.g. a tool called with `--check` receiving an injected `--write`, while one that rejects an unexpected argument fails instead. This doesn't allow running other commands. Other platforms aren't affected.

##### Patches

This is fixed in `7.1.0` and `6.0.7`, which escape backslashes with a loop that handles any number of them in linear time.

##### Workarounds

Validate untrusted input so that only a safe subset is allowed.

##### Credits

MOXY Studio thanks Duong Bui Thai ([LinkedIn](https://www.linkedin.com/in/thaiducng/)) for privately reporting this vulnerability, and both @trackoor and @ogffx for independently reporting and fixing it in #188 and #190.

## References

- WEB: <https://github.com/moxystudio/node-cross-spawn/security/advisories/GHSA-m6qr-m48x-3xhh>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-137198>
- WEB: <https://github.com/moxystudio/node-cross-spawn/issues/188>
- WEB: <https://github.com/moxystudio/node-cross-spawn/pull/160>
- WEB: <https://github.com/moxystudio/node-cross-spawn/pull/162>
- WEB: <https://github.com/moxystudio/node-cross-spawn/pull/191>
- WEB: <https://github.com/moxystudio/node-cross-spawn/pull/192>
- WEB: <https://github.com/moxystudio/node-cross-spawn/commit/1b71aa519a2e4f97d1f3ee27f0e2fc24ba17cf1a>
- WEB: <https://github.com/moxystudio/node-cross-spawn/commit/244ffeaa8473de0080c93ebbf779bb953b94114b>
- PACKAGE: <https://github.com/moxystudio/node-cross-spawn>
- WEB: <https://github.com/moxystudio/node-cross-spawn/releases/tag/v6.0.7>
- WEB: <https://github.com/moxystudio/node-cross-spawn/releases/tag/v7.1.0>
