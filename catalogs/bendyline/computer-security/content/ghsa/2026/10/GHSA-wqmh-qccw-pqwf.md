---
id: "ghsa-wqmh-qccw-pqwf"
title: "GHSA-wqmh-qccw-pqwf: MLflow FileStore trace IDs allow path traversal and arbitrary file writes"
aliases:
  - "GHSA-wqmh-qccw-pqwf"
  - "CVE-2026-53995"
order: 79738979
ghsa:
  id: "GHSA-wqmh-qccw-pqwf"
  severity: "HIGH"
  published: "2026-10-20T00:31:59Z"
  modified: "2026-12-01T14:28:54Z"
  ecosystems:
    - "PyPI"
  packages:
    - "mlflow"
  cwes:
    - "CWE-22"
---

# GHSA-wqmh-qccw-pqwf: MLflow FileStore trace IDs allow path traversal and arbitrary file writes

| Field | Value |
| --- | --- |
| Advisory | GHSA-wqmh-qccw-pqwf |
| Aliases | CVE-2026-53995 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:L` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:H/VA:L/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-10-20T00:31:59Z |
| Modified | 2026-12-01T14:28:54Z |
| Reviewed by GitHub | 2026-10-23T21:34:10Z |
| Published by NVD | 2026-10-19T22:17:11Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | mlflow | introduced 0, fixed 3.18.0 |  |

## Details

MLflow 3.17.1 and earlier contains a path traversal vulnerability in the FileStore tracking backend that allows unauthenticated attackers to control filesystem paths by submitting a crafted trace ID containing traversal sequences to the POST /api/3.0/mlflow/traces endpoint. Attackers can exploit FileStore.start_trace() to write trace_info.yaml, request_metadata, and tag files with attacker-controlled metadata outside the intended experiment trace directory, subject to the server process's filesystem permissions. FileStore is the default tracking backend before MLflow 3.7.0 and opt-in thereafter (the default changed to a SQLite database), so deployments in the earlier part of the affected range are vulnerable without special configuration while later ones are affected only when FileStore is explicitly selected.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-53995>
- WEB: <https://github.com/mlflow/mlflow/issues/26979>
- WEB: <https://github.com/mlflow/mlflow/pull/26842>
- WEB: <https://github.com/mlflow/mlflow/commit/31ff9e56f5038d61ec75344518912945f60dffec>
- WEB: <https://github.com/mlflow/mlflow/commit/d64cc8b673f71d29d93a7845fc179946ad56a881>
- WEB: <https://github.com/SaiTeja-Erukude/CVE-2026-53995-mlflow-path-traversal>
- PACKAGE: <https://github.com/mlflow/mlflow>
- WEB: <https://github.com/mlflow/mlflow/releases/tag/v3.18.0>
- WEB: <https://www.vulncheck.com/advisories/mlflow-path-traversal-via-trace-id-api>
