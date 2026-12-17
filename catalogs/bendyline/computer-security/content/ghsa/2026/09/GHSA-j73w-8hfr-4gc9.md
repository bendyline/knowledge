---
id: "ghsa-j73w-8hfr-4gc9"
title: "GHSA-j73w-8hfr-4gc9: CliInvoke: Argument Injection in Extensibility Runner Factory"
aliases:
  - "GHSA-j73w-8hfr-4gc9"
  - "CVE-2026-100369"
order: 79739074
ghsa:
  id: "GHSA-j73w-8hfr-4gc9"
  severity: "HIGH"
  published: "2026-09-25T21:41:36Z"
  modified: "2026-09-25T21:41:36Z"
  ecosystems:
    - "NuGet"
  packages:
    - "CliInvoke"
    - "AlastairLundy.CliInvoke"
  cwes:
    - "CWE-88"
---

# GHSA-j73w-8hfr-4gc9: CliInvoke: Argument Injection in Extensibility Runner Factory

| Field | Value |
| --- | --- |
| Advisory | GHSA-j73w-8hfr-4gc9 |
| Aliases | CVE-2026-100369 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-88](https://cwe.mitre.org/data/definitions/88.html) |
| Published | 2026-09-25T21:41:36Z |
| Modified | 2026-09-25T21:41:36Z |
| Reviewed by GitHub | 2026-09-25T21:41:36Z |
| Published by NVD | 2026-09-25T21:17:21Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | CliInvoke | introduced 2.0.0, fixed 2.8.5 | \<= 2.8.4 |
| NuGet | CliInvoke | introduced 2.9.0, fixed 2.9.4 | \<= 2.9.3 |
| NuGet | CliInvoke | introduced 2.10.0, fixed 2.10.5 | \<= 2.10.4 |
| NuGet | CliInvoke | introduced 3.0.0-alpha.1, fixed 3.0.0-beta.2 | \<= 3.0.0-beta.1 |
| NuGet | AlastairLundy.CliInvoke | introduced 2.0.0-alpha.1, fixed 2.0.2 | \<= 2.0.0 |

## Details

##### Impact
An argument-injection vulnerability exists in the `CliInvoke`
package's runner factory: `RunnerProcessFactory` on the 2.x line and
`RunnerConfigurationFactory` on the 3.x line.

The factory joins the runner arguments, the caller's target, and the
caller's arguments into a single `ProcessStartInfo.Arguments` string and
hands it to the OS. The OS command-line parser re-tokenizes the string
before the runner sees it. A double quote (`"`) in the target or in any
argument closes the OS-level quoted region and lets the next character
enter argv as a separate element.

##### Patches
Upgrade to:

- **2.8.5** (2.8.x line)
- **2.9.4** (2.9.x line)
- **2.10.5** (2.10.x line)
- **3.0.0-beta.2** (3.x pre-release line)

##### Workarounds
No complete workaround is available. Until you can upgrade:

- Strip `"` from any target or argument before passing it to the
  factory. On shell runners, also strip `;`, `|`, `&`, `$`, backtick,
  and parentheses.
- Or bypass the factory entirely and build the `ProcessConfiguration`
  directly. Set `ArgumentList` explicitly to the argv you want the
  runner to receive.

These are partial mitigations. They shift the quoting problem to your
code.

## References

- WEB: <https://github.com/alastairlundy/CliInvoke/security/advisories/GHSA-j73w-8hfr-4gc9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-100369>
- WEB: <https://github.com/alastairlundy/CliInvoke/commit/1e98582f02eb43e345e5b97b8dd6ff9443806685>
- WEB: <https://github.com/alastairlundy/CliInvoke/commit/fac321c7cc9cf4372919842701829ca2be5e7307>
- PACKAGE: <https://github.com/alastairlundy/CliInvoke>
- WEB: <https://github.com/alastairlundy/CliInvoke/releases/tag/2.10.5>
- WEB: <https://github.com/alastairlundy/CliInvoke/releases/tag/3.0.0-beta.2>
