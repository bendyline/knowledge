---
id: "ghsa-8fmv-6rg5-5924"
title: "GHSA-8fmv-6rg5-5924: Kubeflow Pipelines: Pipeline archive upload allows decompression bomb to exhaust server memory"
aliases:
  - "GHSA-8fmv-6rg5-5924"
  - "CVE-2026-118761"
order: 79738969
ghsa:
  id: "GHSA-8fmv-6rg5-5924"
  severity: "HIGH"
  published: "2026-10-30T23:13:38Z"
  modified: "2026-10-30T23:13:39Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/kubeflow/pipelines"
  cwes:
    - "CWE-409"
---

# GHSA-8fmv-6rg5-5924: Kubeflow Pipelines: Pipeline archive upload allows decompression bomb to exhaust server memory

| Field | Value |
| --- | --- |
| Advisory | GHSA-8fmv-6rg5-5924 |
| Aliases | CVE-2026-118761 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-409](https://cwe.mitre.org/data/definitions/409.html) |
| Published | 2026-10-30T23:13:38Z |
| Modified | 2026-10-30T23:13:39Z |
| Reviewed by GitHub | 2026-10-30T23:13:38Z |
| Published by NVD | 2026-10-29T17:18:06Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/kubeflow/pipelines | introduced 0, fixed 0.0.0-20260831164314-ba9ae72cc860 |  |
| Go | github.com/kubeflow/pipelines | versions 1.7.0-alpha.3 |  |

## Details

#### Summary

The Kubeflow Pipelines API server decompresses uploaded pipeline archives without adequately bounding expanded data in affected versions. A small ZIP or gzip-compressed tar archive can consume disproportionately large amounts of memory while the server locates or reads the pipeline file, potentially exhausting API-server resources and interrupting service.

Multipart pipeline and pipeline-version upload processing decompresses the archive before namespace authorization, so a caller who can reach those endpoints does not need a successful pipeline-create authorization decision to trigger the issue. External authentication and network controls can restrict reachability. URL-import handlers authorize before fetching and decompressing a remote archive.

The amount of expansion needed to exhaust memory depends on deployment resource limits and concurrent activity; no particular archive is guaranteed to crash every deployment.

#### Remediation

Upgrade the API server to **[Kubeflow Pipelines 2.18.0](https://github.com/kubeflow/pipelines/releases/tag/2.18.0)**. Versions through 2.17.3 are affected; the first affected release has not been established.

[PR #14171](https://github.com/kubeflow/pipelines/pull/14171) bounds compressed input and extracted pipeline data. [PR #14186](https://github.com/kubeflow/pipelines/pull/14186) strengthens the total tar traversal budget, including metadata and skipped entries. The 2.18 release also includes configurable upload and specification limits; operators should review the shipped settings and resource budget. These controls address pipeline archive amplification and do not establish general HTTP-body, temporary-disk, concurrency, or CPU limits.

Until upgrading, restrict access to upload and import endpoints and apply deployment-level request and resource controls. A compressed upload-size limit alone does not prevent decompression amplification. Regression tests cover compressed input, selected-entry boundaries, and tar traversal budgets; no deployed-server OOM test was performed for this assessment.

#### Credit

[bugbunny.ai](https://bugbunny.ai) discovered and reported the issue. Ayush Gupta ([@Ayush-kathil](https://github.com/Ayush-kathil)) authored the archive fixes in #14171 and #14186, with Jeff Spahr ([@jeffspahr](https://github.com/jeffspahr)) contributing regression coverage to #14171.

[@BrianWillows](https://github.com/BrianWillows) later submitted a mixed report that included source analysis of pipeline-archive decompression.

## References

- WEB: <https://github.com/kubeflow/pipelines/security/advisories/GHSA-8fmv-6rg5-5924>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-118761>
- WEB: <https://github.com/kubeflow/pipelines/pull/14171>
- WEB: <https://github.com/kubeflow/pipelines/pull/14186>
- WEB: <https://github.com/kubeflow/pipelines/commit/1121d9a081fdf9e2107c39abb2cd8947727c6953>
- WEB: <https://github.com/kubeflow/pipelines/commit/ba9ae72cc860e3afbea232185e4132fc2896cac5>
- PACKAGE: <https://github.com/kubeflow/pipelines>
- WEB: <https://github.com/kubeflow/pipelines/releases/tag/2.18.0>
