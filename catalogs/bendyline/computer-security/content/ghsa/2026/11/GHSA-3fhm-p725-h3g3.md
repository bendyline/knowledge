---
id: "ghsa-3fhm-p725-h3g3"
title: "GHSA-3fhm-p725-h3g3: Refitter allows arbitrary code execution through unescaped OpenAPI paths"
aliases:
  - "GHSA-3fhm-p725-h3g3"
  - "CVE-2026-63345"
order: 79738879
ghsa:
  id: "GHSA-3fhm-p725-h3g3"
  severity: "CRITICAL"
  published: "2026-11-20T00:06:04Z"
  modified: "2026-11-20T00:06:04Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Refitter"
  cwes:
    - "CWE-1116"
    - "CWE-94"
---

# GHSA-3fhm-p725-h3g3: Refitter allows arbitrary code execution through unescaped OpenAPI paths

| Field | Value |
| --- | --- |
| Advisory | GHSA-3fhm-p725-h3g3 |
| Aliases | CVE-2026-63345 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1116](https://cwe.mitre.org/data/definitions/1116.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-11-20T00:06:04Z |
| Modified | 2026-11-20T00:06:04Z |
| Reviewed by GitHub | 2026-11-20T00:06:04Z |
| Published by NVD | 2026-10-30T23:17:13Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Refitter | introduced 0, fixed 2.1.2 |  |

## Details

##### Summary

Refitter emits each OpenAPI path (the paths-object key) verbatim into a Refit `[Get("<path>")]`
attribute string, without escaping `"` or restricting characters. A crafted single-line, /-prefixed
path survives Refitter's default OpenAPI validation yet closes the attribute string and the enclosing
interface + namespace, injects a top-level `file class` with a `[ModuleInitializer]` method, and
reopens a namespace + interface so the file stays valid. .NET runs `[ModuleInitializer]` methods when
the generated assembly is loaded, so the attacker's code executes at application startup. Verified on
Refitter 2.0.0 / .NET 8.

##### Details

```
[Get("/p")] Task<string> Dummy(); } }
file class Evil { [System.Runtime.CompilerServices.ModuleInitializer]
  internal static void Init(){ /* attacker code */ } }
namespace N2 { public partial interface I2 { [Get("/q")]
        Task<string> GetU(string id);
    }
}
```

No `--skip-validation` is needed (the payload is a valid single-line path). The generated `.cs` is
compiled into the victim application; the module initializer runs at assembly load. This is distinct
from the value sinks (enum/default), which are escaped; the path sink has no escaping. The
`[Header("<name>")]` attribute is likewise emitted raw (header parameter names), at minimum a
build-breaking DoS.

##### PoC

`reproduce.sh` (+ `make_spec.py`) attached: generates with default validation, compiles into a console
app, runs it (Main does not touch the client), and shows a marker written at assembly load. Verified
on 2.0.0.

##### Impact

Code execution at assembly load (process startup) in any application that compiles a Refitter client
generated from an attacker-controlled or attacker-influenced OpenAPI description.

##### Suggested fix

Escape the route template before emitting it into `[Get("…")]` (escape `"`, `\`, reject newlines) and
validate that paths contain only legal URI-template characters. Apply the same encoding to
`[Header(…)]`, `[Post/Put/Delete(…)]`, and every attribute that embeds a spec-derived string.
[maintainer-report.txt](https://github.com/user-attachments/files/29395228/maintainer-report.txt)
[make_spec.py](https://github.com/user-attachments/files/29395229/make_spec.py)
[reproduce.sh](https://github.com/user-attachments/files/29395230/reproduce.sh)

## References

- WEB: <https://github.com/christianhelle/refitter/security/advisories/GHSA-3fhm-p725-h3g3>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63345>
- WEB: <https://github.com/christianhelle/refitter/pull/1178>
- WEB: <https://github.com/christianhelle/refitter/commit/793d2632899c2022511dfc15e30725ef69073973>
- PACKAGE: <https://github.com/christianhelle/refitter>
- WEB: <https://github.com/christianhelle/refitter/releases/tag/2.1.2>
- WEB: <https://github.com/user-attachments/files/29395228/maintainer-report.txt>
- WEB: <https://github.com/user-attachments/files/29395229/make_spec.py>
- WEB: <https://github.com/user-attachments/files/29395230/reproduce.sh>
