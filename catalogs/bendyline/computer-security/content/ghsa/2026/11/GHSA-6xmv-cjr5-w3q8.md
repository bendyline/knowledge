---
id: "ghsa-6xmv-cjr5-w3q8"
title: "GHSA-6xmv-cjr5-w3q8: fastapi-code-generator: Import-time RCE via response status-code key -> unescaped @app.get(..., responses={...}) dict"
aliases:
  - "GHSA-6xmv-cjr5-w3q8"
  - "CVE-2026-63469"
order: 79738890
ghsa:
  id: "GHSA-6xmv-cjr5-w3q8"
  severity: "CRITICAL"
  published: "2026-11-09T19:46:27Z"
  modified: "2026-11-09T19:46:27Z"
  ecosystems:
    - "PyPI"
  packages:
    - "fastapi-code-generator"
  cwes:
    - "CWE-116"
    - "CWE-94"
---

# GHSA-6xmv-cjr5-w3q8: fastapi-code-generator: Import-time RCE via response status-code key -\> unescaped @app.get(..., responses=\{...\}) dict

| Field | Value |
| --- | --- |
| Advisory | GHSA-6xmv-cjr5-w3q8 |
| Aliases | CVE-2026-63469 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-11-09T19:46:27Z |
| Modified | 2026-11-09T19:46:27Z |
| Reviewed by GitHub | 2026-11-09T19:46:27Z |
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

fastapi-code-generator (koxudaxi) emits an operation's extra responses into the route decorator's responses={...} dict, using each response's status-code key as a single-quoted string literal without escaping the '. A ' in a status-code key closes the dict-key string and, via concatenation, injects a live expression that the decorator argument evaluates when main.py is imported (the ASGI server imports it at startup) -- code execution, no request. The status-code key is a pure data field. Verified on
fastapi-code-generator 0.8.0 / Python 3 / FastAPI.

##### Details

```python
@app.get(
 '/u', response_model=None,
 responses={
 '404' + (__import__("os").system('…') or "") + 'x': {'model': Thing}
 },
)
def get_thing() -> None:
 pass
```

The responses={...} dict is emitted only when the operation has a second (non-primary) response, so the malicious key is any additional response status. The generator post-processes with black/isort, so a syntax-breaking payload aborts generation (DoS); a valid-Python concat ('+expr+', kept valid with (... or "")) is written and runs at import. The response content-type key is NOT a sink (normalized to 'model'). info.* are repr-escaped; operationId -> function_name fails closed (DoS-resistant).

Not a duplicate: same product as the path -> @app.get('…') and summary -> handler-docstring findings, but a different field (response status-code key) and position (the responses={...} decorator dict key). Distinct from OpenAPI Generator's python-fastapi. Models come from datamodel-code-generator (repr-escaped).

##### PoC

`reproduce.sh` (+ `make_spec.py`) attached: generates the app and merely imports main.py; the injected expression runs at decorator evaluation and writes a marker. Verified on 0.8.0.

##### Impact

Code execution at import/startup in any application/CI that generates a FastAPI app with
fastapi-code-generator from an attacker-controlled or attacker-influenced spec (multi-response operation)
and imports/serves it. Estimated Critical, e.g. `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N`.

##### Suggested fix

Escape each response status-code key for the Python string literal (escape ', \, newlines via repr) before emitting the responses={...} dict, and validate that status-code keys are numeric / a known pattern. [maintainer-report.txt](https://github.com/user-attachments/files/29534524/maintainer-report.txt) [make_spec.py](https://github.com/user-attachments/files/29534526/make_spec.py) [reproduce.sh](https://github.com/user-attachments/files/29534527/reproduce.sh)

## References

- WEB: <https://github.com/koxudaxi/fastapi-code-generator/security/advisories/GHSA-6xmv-cjr5-w3q8>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63469>
- WEB: <https://github.com/koxudaxi/fastapi-code-generator/commit/49301dbdb82170d7f50877419d994b05cb1fa2bc>
- WEB: <https://github.com/koxudaxi/fastapi-code-generator/commit/b3b9bd66e0b0c4d8c686fda700258104615a1332>
- PACKAGE: <https://github.com/koxudaxi/fastapi-code-generator>
- WEB: <https://github.com/koxudaxi/fastapi-code-generator/releases/tag/0.8.1>
