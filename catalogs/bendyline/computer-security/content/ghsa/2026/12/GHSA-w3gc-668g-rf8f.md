---
id: "ghsa-w3gc-668g-rf8f"
title: "GHSA-w3gc-668g-rf8f: cross-spawn: Command injection on Windows when the command is not a plain program name or path"
aliases:
  - "GHSA-w3gc-668g-rf8f"
  - "CVE-2026-137197"
order: 79738795
ghsa:
  id: "GHSA-w3gc-668g-rf8f"
  severity: "HIGH"
  published: "2026-12-04T19:52:52Z"
  modified: "2026-12-04T19:52:52Z"
  ecosystems:
    - "npm"
  packages:
    - "cross-spawn"
  cwes:
    - "CWE-78"
---

# GHSA-w3gc-668g-rf8f: cross-spawn: Command injection on Windows when the command is not a plain program name or path

| Field | Value |
| --- | --- |
| Advisory | GHSA-w3gc-668g-rf8f |
| Aliases | CVE-2026-137197 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-12-04T19:52:52Z |
| Modified | 2026-12-04T19:52:52Z |
| Reviewed by GitHub | 2026-12-04T19:52:52Z |
| Published by NVD | 2026-11-30T21:17:25Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | cross-spawn | introduced 7.0.0, fixed 7.1.1 |  |
| npm | cross-spawn | introduced 0, fixed 6.0.8 |  |

## Details

##### Impact

On Windows, cross-spawn runs commands that aren't executables, such as batch files (`.bat` and `.cmd`), through `cmd.exe`, and escapes their arguments for it. Batch files need a stricter escaping, because `cmd.exe` parses their arguments a second time. 7.1.0 and 6.0.7 fixed that escaping ([GHSA-ghv9-86vm-4v8m](https://github.com/moxystudio/node-cross-spawn/security/advisories/GHSA-ghv9-86vm-4v8m)), but it only applies when cross-spawn detects that the command is a batch file.

The detection could be bypassed when the command isn't written as a plain program name or path, while `cmd.exe` still runs a batch file:

- the command contains double quotes, e.g. `spawn('"tool.bat"', args)` or `spawn('"tool"', args)`;
- the command contains a space, tab, `,`, `;` or `=`, where `cmd.exe` ends the command name, e.g. `spawn('npm install', args)`, which runs `npm.cmd`;
- the command ends with a tab or other whitespace;
- the `PATHEXT` passed in `options.env` makes `cmd.exe` find a batch file that the parent's `PATHEXT` doesn't.

In those cases the arguments were escaped for a regular program, and an argument such as `"&calc` could run arbitrary commands.

Applications are affected if they run on Windows, pass a command in one of these forms, and pass untrusted input as arguments.

##### Patches

Fixed in 7.1.1 and 6.0.8. The command is now always quoted when it runs through `cmd.exe`, so `cmd.exe` treats it as a single name. Double quotes are removed from it first, since Windows file names can't contain them, and it's looked up with the child's `PATHEXT`. As a consequence, the command must be the name or path of a single program, as documented: `spawn('npm install')` now fails with `ENOENT`, like on other platforms.

Versions before 6.0.0 are not maintained and won't be fixed. Upgrade to 7.1.1, or force it with `overrides` in `package.json`.

##### Workarounds

Pass the program as the command and its arguments in `args`, without quotes, e.g. `spawn('npm', ['install', ...])`, and don't set `PATHEXT` in `options.env`.

## References

- WEB: <https://github.com/moxystudio/node-cross-spawn/security/advisories/GHSA-w3gc-668g-rf8f>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-137197>
- WEB: <https://github.com/moxystudio/node-cross-spawn/pull/196>
- WEB: <https://github.com/moxystudio/node-cross-spawn/pull/197>
- WEB: <https://github.com/moxystudio/node-cross-spawn/commit/4a15965b05415e9f817315206771b25558804b16>
- WEB: <https://github.com/moxystudio/node-cross-spawn/commit/d0ead352a7380492cbb0f6548fa86f19448323c9>
- PACKAGE: <https://github.com/moxystudio/node-cross-spawn>
- WEB: <https://github.com/moxystudio/node-cross-spawn/releases/tag/v6.0.8>
- WEB: <https://github.com/moxystudio/node-cross-spawn/releases/tag/v7.1.1>
