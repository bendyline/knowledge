---
id: "ghsa-wrvw-254r-wpmv"
title: "GHSA-wrvw-254r-wpmv: CliInvoke.Specializations has command injection in PowerShell and Cmd shell wrappers"
aliases:
  - "GHSA-wrvw-254r-wpmv"
  - "CVE-2026-100368"
order: 79739074
ghsa:
  id: "GHSA-wrvw-254r-wpmv"
  severity: "HIGH"
  published: "2026-09-25T21:41:48Z"
  modified: "2026-09-25T21:41:48Z"
  ecosystems:
    - "NuGet"
  packages:
    - "CliInvoke.Specializations"
    - "AlastairLundy.CliInvoke.Specializations"
  cwes:
    - "CWE-78"
---

# GHSA-wrvw-254r-wpmv: CliInvoke.Specializations has command injection in PowerShell and Cmd shell wrappers

| Field | Value |
| --- | --- |
| Advisory | GHSA-wrvw-254r-wpmv |
| Aliases | CVE-2026-100368 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-09-25T21:41:48Z |
| Modified | 2026-09-25T21:41:48Z |
| Reviewed by GitHub | 2026-09-25T21:41:48Z |
| Published by NVD | 2026-09-25T20:17:05Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | CliInvoke.Specializations | introduced 2.2.0, fixed 2.8.5 | \<= 2.8.4 |
| NuGet | CliInvoke.Specializations | introduced 2.9.0, fixed 2.9.4 | \<= 2.9.3 |
| NuGet | CliInvoke.Specializations | introduced 2.10.0, fixed 2.10.5 | \<= 2.10.4 |
| NuGet | CliInvoke.Specializations | introduced 3.0.0-alpha.1, fixed 3.0.0-beta.1 | \<= 3.0.0-alpha.4 |
| NuGet | CliInvoke.Specializations | introduced 3.0.0-alpha.8, fixed 3.0.0-beta.1 | \<= 3.0.0-alpha.10 |
| NuGet | AlastairLundy.CliInvoke.Specializations | introduced 1.0.0-rc.1, fixed 2.0.2 | \<= 1.6.1.1 |

## Details

##### Impact
An OS command injection vulnerability exists in the PowerShell and Cmd shell wrappers provided by the `CliInvoke.Specializations` package (the `PowershellProcessInvoker`/`CmdProcessInvoker` invokers, and the `UsePowerShell`/`UseCmd` middleware in v3 pre-release versions).

The wrappers re-run a caller-supplied target and arguments inside a shell command (`pwsh -Command ...` / `cmd /c ...`). In affected versions the wrapped command was delivered to the operating system as a single `ProcessStartInfo.Arguments` string. The OS command-line parser re-tokenizes that string before the shell parses it, so a double quote (`"`) in the target or arguments breaks OS-level quoting and lets the wrapped shell reassemble a second, unintended command. 

An attacker could exploit this to execute arbitrary commands with the privileges of the host process.

##### Patches
The Specializations Packages now deliver the command via `ProcessStartInfo.ArgumentList` (natively where supported, and polyfilled in older TFMs), so that the operating system passes argv verbatim and only the shell parses the command once. 

Upgrade to:
- **2.8.5** (2.8.x line)
- **2.9.4** (2.9.x line)
- **2.10.5** (2.10.x line)
- **3.0.0-beta.1** (3.x pre-release line)

##### Workarounds
No complete workaround is available. Until upgraded:

- Reject or strip `"` from any target path or argument passed to the PowerShell/Cmd wrappers. On 2.2.0 – 2.9.2 and 3.0.0-alpha.1 – alpha.4, also reject shell metacharacters (`;`, `|`, `&`, `$`, backtick, parentheses).
- Alternatively, bypass the wrappers for untrusted input and invoke the target process directly so that no second shell parse of the data occurs.

## References

- WEB: <https://github.com/alastairlundy/CliInvoke/security/advisories/GHSA-wrvw-254r-wpmv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-100368>
- WEB: <https://github.com/alastairlundy/CliInvoke/commit/1e98582f02eb43e345e5b97b8dd6ff9443806685>
- WEB: <https://github.com/alastairlundy/CliInvoke/commit/2077e5239850e83dc9cc67ae6036dcd4e68a1876>
- PACKAGE: <https://github.com/alastairlundy/CliInvoke>
- WEB: <https://github.com/alastairlundy/CliInvoke/releases/tag/2.10.5>
- WEB: <https://github.com/alastairlundy/CliInvoke/releases/tag/3.0.0-beta.1>
