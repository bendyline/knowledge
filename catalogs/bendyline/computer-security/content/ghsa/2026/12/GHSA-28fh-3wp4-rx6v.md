---
id: "ghsa-28fh-3wp4-rx6v"
title: "GHSA-28fh-3wp4-rx6v: MLflow has authorization bypass through writable mlflow.artifactLocation trace tag"
aliases:
  - "GHSA-28fh-3wp4-rx6v"
  - "CVE-2026-150441"
order: 79738788
ghsa:
  id: "GHSA-28fh-3wp4-rx6v"
  severity: "HIGH"
  published: "2026-12-11T21:32:53Z"
  modified: "2026-12-22T00:24:13Z"
  ecosystems:
    - "PyPI"
  packages:
    - "mlflow-skinny"
    - "mlflow"
  cwes:
    - "CWE-639"
---

# GHSA-28fh-3wp4-rx6v: MLflow has authorization bypass through writable mlflow.artifactLocation trace tag

| Field | Value |
| --- | --- |
| Advisory | GHSA-28fh-3wp4-rx6v |
| Aliases | CVE-2026-150441 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html) |
| Published | 2026-12-11T21:32:53Z |
| Modified | 2026-12-22T00:24:13Z |
| Reviewed by GitHub | 2026-12-22T00:24:12Z |
| Published by NVD | 2026-12-11T21:20:41Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | mlflow-skinny | introduced 3.7.0, fixed 3.18.0 |  |
| PyPI | mlflow | introduced 3.7.0, fixed 3.18.0 |  |

## Details

MLflow from 3.7.0 before 3.18.0 contains an authorization bypass vulnerability that allows authenticated users to read trace data from unauthorized experiments by overwriting the mlflow.artifactLocation trace tag. Attackers can use set-trace-tag endpoints to point their own trace's tag at another trace's artifact location, causing get-trace-artifact to return that trace's data and attachments.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-150441>
- WEB: <https://github.com/mlflow/mlflow/pull/27031>
- WEB: <https://github.com/mlflow/mlflow/commit/ab5bfe944ebfdd10a3910a8150dcd5263e4f6aa6>
- PACKAGE: <https://github.com/mlflow/mlflow>
- WEB: <https://github.com/mlflow/mlflow/blob/v3.17.2/mlflow/server/handlers.py#L2787-L2802>
- WEB: <https://github.com/mlflow/mlflow/releases/tag/v3.18.0>
- WEB: <https://www.vulncheck.com/advisories/mlflow-from-3.7.0-before-3.18.0-authorization-bypass-via-mlflow-artifactlocation-trace-tag>
