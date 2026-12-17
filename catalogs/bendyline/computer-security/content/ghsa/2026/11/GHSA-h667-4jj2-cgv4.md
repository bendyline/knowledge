---
id: "ghsa-h667-4jj2-cgv4"
title: "GHSA-h667-4jj2-cgv4: fastapi-code-generator: Call-time RCE via operation summary -> unescaped route-handler docstring"
aliases:
  - "GHSA-h667-4jj2-cgv4"
  - "CVE-2026-63470"
order: 79738890
ghsa:
  id: "GHSA-h667-4jj2-cgv4"
  severity: "CRITICAL"
  published: "2026-11-09T18:50:00Z"
  modified: "2026-11-09T18:50:00Z"
  ecosystems:
    - "PyPI"
  packages:
    - "fastapi-code-generator"
  cwes:
    - "CWE-116"
    - "CWE-94"
---

# GHSA-h667-4jj2-cgv4: fastapi-code-generator: Call-time RCE via operation summary -\> unescaped route-handler docstring

| Field | Value |
| --- | --- |
| Advisory | GHSA-h667-4jj2-cgv4 |
| Aliases | CVE-2026-63470 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-11-09T18:50:00Z |
| Modified | 2026-11-09T18:50:00Z |
| Reviewed by GitHub | 2026-11-09T18:50:00Z |
| Published by NVD | 2026-11-03T20:18:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | fastapi-code-generator | introduced 0, fixed 0.8.1 |  |

## Details

##### Summary

fastapi-code-generator (koxudaxi) emits an operation's `summary` as the generated route handler's docstring, using a triple-quoted string without escaping `"""`. A `"""` in the summary closes the docstring and, via concatenation, injects a live expression that becomes an expression statement in the handler body -- which runs when the route handler is CALLED (the endpoint is hit). The summary is a pure data field. Verified on fastapi-code-generator 0.8.0 / Python 3 / FastAPI.

##### Details

```python
def get_thing() -> None:
 (
 """
 x"""
 + (__import__("os").system('…') or "")
 + """y
 """
 )
 pass
```

The generator post-processes with black/isort, so a syntax-breaking payload aborts generation; a valid-Python breakout (`"""+expr+"""`, kept valid with `(… or "")`) is written and executes at call time. info.description, tags, parameter defaults are escaped; operation description is not emitted into the function body; the summary in the handler docstring is the unescaped sink. Models come from datamodel-code-generator (repr-escaped, no RCE).

Not a duplicate: distinct product from OpenAPI Generator's python-fastapi; and distinct field/sink from the route path -> @app.get('…') decorator (import-time) in the same product -- this is the operation summary in the handler docstring (call-time).

##### PoC

`reproduce.sh` (+ `make_spec.py`) attached: generates the app and calls the route handler; the injected expression runs and writes a marker. Verified on 0.8.0.

##### Impact

Code execution on the server when the affected endpoint is invoked, in any app generated with fastapi-code-generator from an attacker-controlled or attacker-influenced spec.

##### Suggested fix

Escape the summary for the docstring context (escape `"""`/backslashes via repr, or strip triple-quotes) before emitting it as the handler docstring; apply the same to any free-text field rendered into a docstring. [maintainer-report.txt](https://github.com/user-attachments/files/29534450/maintainer-report.txt) [make_spec.py](https://github.com/user-attachments/files/29534452/make_spec.py)
[reproduce.sh](https://github.com/user-attachments/files/29534453/reproduce.sh)

## References

- WEB: <https://github.com/koxudaxi/fastapi-code-generator/security/advisories/GHSA-h667-4jj2-cgv4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63470>
- WEB: <https://github.com/koxudaxi/fastapi-code-generator/commit/49301dbdb82170d7f50877419d994b05cb1fa2bc>
- WEB: <https://github.com/koxudaxi/fastapi-code-generator/commit/b3b9bd66e0b0c4d8c686fda700258104615a1332>
- PACKAGE: <https://github.com/koxudaxi/fastapi-code-generator>
- WEB: <https://github.com/koxudaxi/fastapi-code-generator/releases/tag/0.8.1>
