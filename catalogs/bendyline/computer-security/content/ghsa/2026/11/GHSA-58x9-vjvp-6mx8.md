---
id: "ghsa-58x9-vjvp-6mx8"
title: "GHSA-58x9-vjvp-6mx8: Refitter allows code execution through unescaped OpenAPI header parameter names"
aliases:
  - "GHSA-58x9-vjvp-6mx8"
  - "CVE-2026-63346"
order: 79738879
ghsa:
  id: "GHSA-58x9-vjvp-6mx8"
  severity: "CRITICAL"
  published: "2026-11-20T00:06:28Z"
  modified: "2026-11-20T00:06:28Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Refitter"
  cwes:
    - "CWE-116"
    - "CWE-94"
---

# GHSA-58x9-vjvp-6mx8: Refitter allows code execution through unescaped OpenAPI header parameter names

| Field | Value |
| --- | --- |
| Advisory | GHSA-58x9-vjvp-6mx8 |
| Aliases | CVE-2026-63346 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-11-20T00:06:28Z |
| Modified | 2026-11-20T00:06:28Z |
| Reviewed by GitHub | 2026-11-20T00:06:28Z |
| Published by NVD | 2026-10-30T23:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Refitter | introduced 0, fixed 2.1.2 |  |

## Details

##### Summary

Refitter emits the spec's header parameter name (parameters[].name with in: header) verbatim into a Refit `[Header("<name>")]` attribute string without escaping
`"`. A crafted value survives Refitter's default OpenAPI validation, breaks out of the attribute and
the enclosing interface + namespace, injects a top-level `file class` with a `[ModuleInitializer]`
method, and reopens so the file stays valid. .NET runs `[ModuleInitializer]` methods at assembly
load, so the attacker's code executes at application startup. Verified on Refitter 2.0.0 / .NET 8.

Notable: the breakout starts from a PARAMETER-LIST position (it closes the params and method first).
The malicious input is a header parameter name. No `--skip-validation` is required. The query
`AliasAs` and value sinks (enum, default) are escaped; the gap is in the attribute-string emission.

##### PoC

`reproduce.sh` (+ `make_spec.py`) attached: generates with default validation, compiles into a
console app, runs it (Main does not touch the client), and shows a marker written at assembly load.

##### Impact

Code execution at assembly load (process startup) in any application that compiles a Refitter client
generated from an attacker-controlled or attacker-influenced OpenAPI description. Estimated Critical, e.g.
`CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` (the CNA sets the final score).

##### Suggested fix

Escape every spec-derived string before emitting it into a Refit attribute (escape `"`, `\`,
reject newlines) and validate characters. We recommend auditing all attribute emissions that embed
spec-derived values, using one shared encoder.
[maintainer-report.txt](https://github.com/user-attachments/files/29395048/maintainer-report.txt)
[make_spec.py](https://github.com/user-attachments/files/29395050/make_spec.py)
[reproduce.sh](https://github.com/user-attachments/files/29395051/reproduce.sh)

## References

- WEB: <https://github.com/christianhelle/refitter/security/advisories/GHSA-58x9-vjvp-6mx8>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63346>
- WEB: <https://github.com/christianhelle/refitter/pull/1178>
- WEB: <https://github.com/christianhelle/refitter/commit/63a19b03699a9c267d6fab5f758ec26484db83a1>
- PACKAGE: <https://github.com/christianhelle/refitter>
- WEB: <https://github.com/christianhelle/refitter/releases/tag/2.1.2>
- WEB: <https://github.com/user-attachments/files/29395048/maintainer-report.txt>
- WEB: <https://github.com/user-attachments/files/29395050/make_spec.py>
- WEB: <https://github.com/user-attachments/files/29395051/reproduce.sh>
