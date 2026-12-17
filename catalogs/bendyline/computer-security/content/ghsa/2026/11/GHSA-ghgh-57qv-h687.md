---
id: "ghsa-ghgh-57qv-h687"
title: "GHSA-ghgh-57qv-h687: Kubeflow Pipelines: RBAC bypass on shared pipelines allows any authenticated user to delete or modify global pipelines"
aliases:
  - "GHSA-ghgh-57qv-h687"
  - "CVE-2026-88984"
order: 79738890
ghsa:
  id: "GHSA-ghgh-57qv-h687"
  severity: "HIGH"
  published: "2026-11-09T22:48:03Z"
  modified: "2026-11-09T22:48:03Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/kubeflow/pipelines"
  cwes:
    - "CWE-285"
    - "CWE-863"
---

# GHSA-ghgh-57qv-h687: Kubeflow Pipelines: RBAC bypass on shared pipelines allows any authenticated user to delete or modify global pipelines

| Field | Value |
| --- | --- |
| Advisory | GHSA-ghgh-57qv-h687 |
| Aliases | CVE-2026-88984 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-285](https://cwe.mitre.org/data/definitions/285.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-11-09T22:48:03Z |
| Modified | 2026-11-09T22:48:03Z |
| Reviewed by GitHub | 2026-11-09T22:48:03Z |
| Published by NVD | 2026-11-05T23:17:01Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/kubeflow/pipelines | introduced 0, fixed 0.0.0-20260420170029-186dd1f3b040 |  |

## Details

#### Summary

In multi-user mode, the Kubeflow Pipelines API server skipped authorization checks for shared/global pipelines with an empty namespace. This exception applied to write and delete operations as well as reads, allowing an authenticated user to modify or delete shared pipelines without the required Kubernetes RBAC permissions.

#### Impact

Unauthorized modification compromises the integrity of shared pipeline definitions and versions. Unauthorized deletion can make shared pipelines unavailable.

Execution of a modified pipeline can cause attacker-controlled workload behavior, but this is a conditional downstream consequence requiring the modified pipeline to be executed. Modification alone does not demonstrate immediate worker code execution.

Reading shared pipelines is intentionally permitted and remains permitted after the fix. Consequently, access to shared pipeline configuration does not establish an additional confidentiality impact from this write-authorization defect. The confidentiality metric is None; the integrity and availability metrics reflect unauthorized modification and deletion of shared pipelines.

The affected authorization boundary is shared pipelines in multi-user deployments. Single-user deployments intentionally bypass these multi-user authorization checks.

#### Patches

Fixed by [kubeflow/pipelines#13288](https://github.com/kubeflow/pipelines/pull/13288), with the fix included in 2.16.1.

Read-only operations on shared pipelines remain allowed. For write and delete operations, the API server checks Kubernetes RBAC permissions against the KFP system namespace, because shared pipelines have no namespace of their own.

#### Scope of this fix

The 2.16.1 fix addresses the shared-pipeline authorization paths described above. It does not fix every shared-pipeline write path: the separate shared-pipeline upload authorization defect is tracked in [GHSA-rjr3-43j3-4q8g / CVE-2026-77596](https://github.com/kubeflow/pipelines/security/advisories/GHSA-rjr3-43j3-4q8g). Consult that advisory for its affected versions and remediation; 2.16.1 must not be interpreted as fixing that separate upload defect.

#### Workarounds

Until upgrading, restrict access to the Pipelines API to trusted users through deployment-level access controls. Namespace RBAC alone does not correct the affected shared-pipeline authorization path.

## References

- WEB: <https://github.com/kubeflow/pipelines/security/advisories/GHSA-ghgh-57qv-h687>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-88984>
- WEB: <https://github.com/kubeflow/pipelines/pull/13288>
- WEB: <https://github.com/kubeflow/pipelines/commit/186dd1f3b0403af841c9b4ea7ab94f405339ef6c>
- PACKAGE: <https://github.com/kubeflow/pipelines>
- WEB: <https://github.com/kubeflow/pipelines/releases/tag/2.16.1>
