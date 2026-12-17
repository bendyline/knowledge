---
id: "ghsa-ghv9-86vm-4v8m"
title: "GHSA-ghv9-86vm-4v8m: cross-spawn: Command injection on Windows when spawning batch files"
aliases:
  - "GHSA-ghv9-86vm-4v8m"
  - "CVE-2026-137199"
order: 79738798
ghsa:
  id: "GHSA-ghv9-86vm-4v8m"
  severity: "CRITICAL"
  published: "2026-12-01T02:58:48Z"
  modified: "2026-12-01T02:58:48Z"
  ecosystems:
    - "npm"
  packages:
    - "cross-spawn"
  cwes:
    - "CWE-78"
---

# GHSA-ghv9-86vm-4v8m: cross-spawn: Command injection on Windows when spawning batch files

| Field | Value |
| --- | --- |
| Advisory | GHSA-ghv9-86vm-4v8m |
| Aliases | CVE-2026-137199 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-12-01T02:58:48Z |
| Modified | 2026-12-01T02:58:48Z |
| Reviewed by GitHub | 2026-12-01T02:58:48Z |
| Published by NVD | 2026-11-30T21:17:25Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | cross-spawn | introduced 7.0.0, fixed 7.1.0 |  |
| npm | cross-spawn | introduced 0, fixed 6.0.7 |  |

## Details

##### Impact

On Windows, `cross-spawn` runs commands that aren't executables (`.exe` or `.com`), such as batch files (`.bat` or `.cmd`), through `cmd.exe`, and escapes the command and its arguments for it.

A batch file that forwards its arguments, e.g. with `%*`, makes `cmd.exe` parse them a second time. `cross-spawn` only accounted for that second parse when the batch file was an npm cmd-shim located in `node_modules/.bin`. For any other batch file, such as `npm.cmd`, globally installed package shims or user batch files, a crafted argument could break out of its quotes and run arbitrary commands:

```js
const spawn = require('cross-spawn');

// Runs calc.exe on Windows
spawn.sync('npm', ['" & calc & "']);
```

The following were also affected:

- Batch file detection could be bypassed with trailing dots or spaces in the command name (e.g. `tool.bat `), which Windows strips, similar to Node.js' CVE-2024-36138.
- `%VAR%` in an argument was expanded if an environment variable named `VAR^` existed.
- `!VAR!` in an argument was expanded if delayed expansion was enabled in the registry.

Applications are affected if they pass untrusted input as arguments to a command that runs through `cmd.exe` on Windows. Other platforms aren't affected, and neither is `options.shell`, which doesn't escape the command or its arguments by design.

##### Patches

This is fixed in `7.1.0` and `6.0.7`. Batch file arguments are now escaped with double quotes, like Rust does since the BatBadBut vulnerability (CVE-2024-24576), `%` is neutralized, `cmd.exe` runs with `/e:on /v:off`, batch files are detected after stripping trailing dots and spaces, and line breaks, which `cmd.exe` can't escape, are rejected with a `TypeError`.

Some limitations can't be fixed by any escaping, such as batch files that use `%~1` unquoted. Please see the "Windows argument escaping" section of the README.

##### Workarounds

Validate untrusted input so that only a safe subset is allowed, and call executables directly rather than through batch files.

##### Credits

Thanks to Duong Bui Thai ([LinkedIn](https://www.linkedin.com/in/thaiducng/)) for privately reporting the quote breakout through batch files outside `node_modules/.bin` and the `!VAR!` expansion under delayed expansion, and to @mohd-akram for publicly reporting the batch file injection in #171.

## References

- WEB: <https://github.com/moxystudio/node-cross-spawn/security/advisories/GHSA-ghv9-86vm-4v8m>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-137199>
- WEB: <https://github.com/moxystudio/node-cross-spawn/issues/171>
- WEB: <https://github.com/moxystudio/node-cross-spawn/pull/191>
- WEB: <https://github.com/moxystudio/node-cross-spawn/pull/192>
- WEB: <https://github.com/moxystudio/node-cross-spawn/commit/1b71aa519a2e4f97d1f3ee27f0e2fc24ba17cf1a>
- WEB: <https://github.com/moxystudio/node-cross-spawn/commit/244ffeaa8473de0080c93ebbf779bb953b94114b>
- PACKAGE: <https://github.com/moxystudio/node-cross-spawn>
- WEB: <https://github.com/moxystudio/node-cross-spawn/releases/tag/v6.0.7>
- WEB: <https://github.com/moxystudio/node-cross-spawn/releases/tag/v7.1.0>
