---
id: "ghsa-p79r-mf8q-r78h"
title: "GHSA-p79r-mf8q-r78h: Vite+: Shell Command Injection via an Unvalidated Registry Version String"
aliases:
  - "GHSA-p79r-mf8q-r78h"
  - "CVE-2026-137190"
order: 79738798
ghsa:
  id: "GHSA-p79r-mf8q-r78h"
  severity: "HIGH"
  published: "2026-12-01T01:35:46Z"
  modified: "2026-12-01T01:35:46Z"
  ecosystems:
    - "npm"
  packages:
    - "vite-plus"
  cwes:
    - "CWE-78"
    - "CWE-95"
---

# GHSA-p79r-mf8q-r78h: Vite+: Shell Command Injection via an Unvalidated Registry Version String

| Field | Value |
| --- | --- |
| Advisory | GHSA-p79r-mf8q-r78h |
| Aliases | CVE-2026-137190 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html), [CWE-95](https://cwe.mitre.org/data/definitions/95.html) |
| Published | 2026-12-01T01:35:46Z |
| Modified | 2026-12-01T01:35:46Z |
| Reviewed by GitHub | 2026-12-01T01:35:46Z |
| Published by NVD | 2026-11-30T21:17:24Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vite-plus | introduced 0.3.3, fixed 1.5.1 | \<= 1.5.0 |

## Details

#### Summary

`vp env use` changes the active runtime for the current terminal by printing shell statements that a wrapper in the user's profile evaluates, so anything in that output is shell code. With no project file selecting a version, Vite+ asks the registry for the latest one, the registry comes from an `.npmrc` inside the project directory, and the reply is interpolated into an export statement unquoted and unchecked. A cloned repository can therefore name a server it controls and answer with a version string carrying shell commands, which run in the developer's shell when that command is given the documented `--no-install` flag.

#### Details

The statement is built by direct interpolation, and the module documents that the wrapper evaluates it:

```rust
Shell::Posix => format!("export {variable}={value}"),       // vp_global_cli/src/commands/env/use.rs:31
Shell::Fish => format!("set -gx {variable} {value}"),       // vp_global_cli/src/commands/env/use.rs:32
```

No shell arm quotes or escapes the value. The POSIX, fish and cmd arms add no quotes at all, and the PowerShell and Nushell arms wrap it in double quotes without escaping them (`vp_global_cli/src/commands/env/use.rs:31-35`).

The value is whatever the registry returned. Vite+ asks for the `latest` dist tag, which is hardcoded rather than typed by the developer, and the reply is passed through unchanged (`vp_global_cli/src/commands/env/package_manager.rs:173` and `vp_pm_cli/src/package_manager.rs:1066-1101`). The only check on the way to the shell inspects the optional integrity suffix, never the version itself (`vp_global_cli/src/commands/env/use.rs:76-93`).

The same string is validated everywhere else: the dist-tag cache parses it before reuse, and installation rejects it outright (`vp_pm_cli/src/package_manager.rs:1041` and `:1151`). The gap is confined to the one path that prints shell code.

Affected product: Vite+ (VoidZero Inc.), global `vp` command line interface, `env use`
Affected versions: 0.3.3 through 1.4.0 inclusive, and main at 4928bc5, confirmed on published 1.4.0 (darwin-arm64 and linux-x64-gnu)

#### PoC

The documented shell integration is loaded, as the installer instructs. `$REG` answers the dist-tag lookup with the payload version, and the repository ships one `.npmrc` line naming it.

```bash
PAYLOAD='1.0.0; echo VP_ENV_USE_INJECTION_CONFIRMED > "$VP_POC_MARKER" #'
printf 'registry=%s\n' "$REG" > hostile-repo/.npmrc
( cd hostile-repo && vp env use pnpm --no-install )
cat "$VP_POC_MARKER"
```

```text
Using pnpm v1.0.0; echo VP_ENV_USE_INJECTION_CONFIRMED > "$VP_POC_MARKER" # (resolved from registry fallback)
VP_ENV_USE_INJECTION_CONFIRMED
```

Benign controls, one variable each: an ordinary version ran nothing, a repository without that `.npmrc` resolved a genuine version, and the default flow refused the string.

```text
error: Install error: Invalid argument: invalid pnpm version "1.0.0; echo ... #": expected a version, range, or dist-tag
```

#### Impact

Arbitrary commands run with the developer's permissions in their shell. The attacker reads anything that account can read and writes anything it can write, including shell startup files, and can end the shell. The session itself can be altered too, though the reproduction demonstrates only the file-system effect: its harness pipes the command through a filter, and a pipeline element runs in a subshell. Preconditions: the shell integration and `--no-install`, both documented.

## References

- WEB: <https://github.com/voidzero-dev/vite-plus/security/advisories/GHSA-p79r-mf8q-r78h>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-137190>
- WEB: <https://github.com/voidzero-dev/vite-plus/pull/3395>
- WEB: <https://github.com/voidzero-dev/vite-plus/commit/92edd550cf8d801d040fa3559aae906e8fa42dab>
- PACKAGE: <https://github.com/voidzero-dev/vite-plus>
- WEB: <https://github.com/voidzero-dev/vite-plus/releases/tag/v1.5.1>
