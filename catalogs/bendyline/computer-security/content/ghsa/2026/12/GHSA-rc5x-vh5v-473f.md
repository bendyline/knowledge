---
id: "ghsa-rc5x-vh5v-473f"
title: "GHSA-rc5x-vh5v-473f: AVideo has an incomplete fix for CVE-2026-45578: `execAsync()` re-wrapping in `sh -c \"…\"`"
aliases:
  - "GHSA-rc5x-vh5v-473f"
  - "CVE-2026-64625"
order: 79738769
ghsa:
  id: "GHSA-rc5x-vh5v-473f"
  severity: "CRITICAL"
  published: "2026-12-30T19:18:29Z"
  modified: "2026-12-30T19:18:30Z"
  ecosystems:
    - "Packagist"
  packages:
    - "wwbn/avideo"
  cwes:
    - "CWE-78"
---

# GHSA-rc5x-vh5v-473f: AVideo has an incomplete fix for CVE-2026-45578: \`execAsync()\` re-wrapping in \`sh -c "…"\`

| Field | Value |
| --- | --- |
| Advisory | GHSA-rc5x-vh5v-473f |
| Aliases | CVE-2026-64625 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-12-30T19:18:29Z |
| Modified | 2026-12-30T19:18:30Z |
| Reviewed by GitHub | 2026-12-30T19:18:29Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | wwbn/avideo | introduced 0, fixed 29.1.0 | \<= 29.0 |

## Details

### Responsible-disclosure draft — AVideo

**Title:** Incomplete fix for CVE-2026-45578: `execAsync()` re-wrapping in `sh -c "…"` re-enables OS command injection via `$()`/backtick despite `escapeshellarg()`

**Summary**

The remediation for CVE-2026-45578 (GHSA-xw67-cg5f-4m2r) replaced unsafe single-quote interpolation in `plugin/Live/on_publish.php` with `escapeshellarg()` per token — the primitive the advisory recommended and that the project already uses in ~137 places. However, the patched code forwards the assembled command to the shared helper `execAsync()` (`objects/functionsExec.php`), which re-embeds the whole string inside an **outer double-quoted** `sh -c`:

```php
$command = addcslashes($command, '"');   // escapes only "
$cmd = "nohup sh -c \"$command & echo \\$!\" > /dev/null 2>&1 &";
exec($cmd);
```

Inside those double quotes, `$( … )` command substitution and backticks remain active even when the value is wrapped in `escapeshellarg()`'s single quotes, and `addcslashes($command,'"')` does not neutralise `$` or `` ` ``. A value carrying a `$( … )` payload therefore executes arbitrary commands — same sink, same impact as the original CVE.

This affects every `execAsync()` caller that forwards attacker-influenced data protected only by `escapeshellarg()`. The standalone FFmpeg path (`sanitizeFFmpegCommand()`) is the lone predecessor that strips `$()`/`` ` ``, and is not affected.

**Proof (benign)**

Running the unmodified upstream `execAsync()` with a command built exactly as patched `on_publish.php` does, where one `escapeshellarg()`-quoted token is `$(touch /tmp/SENTINEL)`, creates the sentinel file — confirming command substitution. A control using `sanitizeFFmpegCommand()` (which strips `$()`) does not, and a benign value does not. No destructive action is performed; the sentinel is an empty marker file.

**Remediation**

Fix the helper, not each call site:
- have `execAsync()` execute via an **argv array** without a shell
  (`proc_open` array form / Symfony `Process` array), eliminating shell re-parsing; or
- if a shell is required, `escapeshellarg()` the complete assembled `sh -c` payload at the
  helper boundary and remove the `addcslashes($command,'"')`-only escaping.

**Credit:** measurement study of incomplete security fixes (responsible disclosure).

## References

- WEB: <https://github.com/WWBN/AVideo/security/advisories/GHSA-rc5x-vh5v-473f>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-64625>
- PACKAGE: <https://github.com/WWBN/AVideo>
- WEB: <https://www.vulncheck.com/advisories/avideo-before-os-command-injection-via-execasync>
