---
id: "ghsa-package-go-github.com-kubeflow-pipelines"
title: "github.com/kubeflow/pipelines"
aliases:
  - "Go/github.com/kubeflow/pipelines"
  - "github.com/kubeflow/pipelines (Go)"
  - "pkg:golang/github.com/kubeflow/pipelines"
  - "pipelines"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/kubeflow/pipelines"
  advisories: 10
  moderate: 4
  high: 5
  critical: 1
  latest: "2026-11-09"
---

# github.com/kubeflow/pipelines

Security advisories reviewed by GitHub for the Go package github.com/kubeflow/pipelines: 10 advisories (1 critical, 5 high, 4 moderate), most recently published 2026-11-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fkubeflow%2Fpipelines>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-g3qx-frcg-j979](https://github.com/advisories/GHSA-g3qx-frcg-j979) (CVE-2026-88986) | MODERATE | Kubeflow Pipelines: Reflected XSS in the frontend pod information and events error responses | introduced 0, fixed 0.0.0-20251010122814-fedc25e3f725 | 0.0.0-20251010122814-fedc25e3f725 | 2026-11-09 |
| [GHSA-r4mx-2gr2-8277](https://github.com/advisories/GHSA-r4mx-2gr2-8277) (CVE-2026-88985) | MODERATE | Kubeflow Pipelines: SQL injection through unvalidated pagination tokens in Kubeflow Pipelines API server | introduced 0, fixed 0.0.0-20260403210607-ac3a4c65677a | 0.0.0-20260403210607-ac3a4c65677a | 2026-11-09 |
| [GHSA-ghgh-57qv-h687](../../2026/11/GHSA-ghgh-57qv-h687.md) (CVE-2026-88984) | HIGH | Kubeflow Pipelines: RBAC bypass on shared pipelines allows any authenticated user to delete or modify global pipelines | introduced 0, fixed 0.0.0-20260420170029-186dd1f3b040 | 0.0.0-20260420170029-186dd1f3b040 | 2026-11-09 |
| [GHSA-f7vj-6669-qvv4](https://github.com/advisories/GHSA-f7vj-6669-qvv4) (CVE-2026-88983) | MODERATE | Kubeflow Pipelines — API server fetches a caller-supplied pipelineURL without host validation | introduced 0, fixed 0.0.0-20260517162502-504d7797c1e0 | 0.0.0-20260517162502-504d7797c1e0 | 2026-11-09 |
| [GHSA-2xwh-426q-42c5](https://github.com/advisories/GHSA-2xwh-426q-42c5) (CVE-2026-88982) | MODERATE | Kubeflow Pipelines: Cross-tenant execution-cache poisoning / output substitution via a namespace-blind cache key in the cache webhook (multi-user) | introduced 0, fixed 0.0.0-20260910172610-620d0cc89ae0 | 0.0.0-20260910172610-620d0cc89ae0 | 2026-11-09 |
| [GHSA-rjr3-43j3-4q8g](../../2026/11/GHSA-rjr3-43j3-4q8g.md) (CVE-2026-77596) | CRITICAL | Kubeflow Pipelines API server lacks authorization for shared pipeline uploads | introduced 0, fixed 0.0.0-20260909234119-62516d8c525f | 0.0.0-20260909234119-62516d8c525f | 2026-11-09 |
| [GHSA-8fmv-6rg5-5924](../../2026/10/GHSA-8fmv-6rg5-5924.md) (CVE-2026-118761) | HIGH | Kubeflow Pipelines: Pipeline archive upload allows decompression bomb to exhaust server memory | introduced 0, fixed 0.0.0-20260831164314-ba9ae72cc860 | 0.0.0-20260831164314-ba9ae72cc860 | 2026-10-30 |
| [GHSA-8fmv-6rg5-5924](../../2026/10/GHSA-8fmv-6rg5-5924.md) (CVE-2026-118761) | HIGH | Kubeflow Pipelines: Pipeline archive upload allows decompression bomb to exhaust server memory | versions 1.7.0-alpha.3 |  | 2026-10-30 |
| [GHSA-wg5q-x4j9-qm54](../../2026/10/GHSA-wg5q-x4j9-qm54.md) (CVE-2026-118759) | HIGH | Kubeflow Pipelines: Run-log endpoint permits unauthorized access to pod logs | introduced 0, fixed 0.0.0-20260904182349-be4723e33727 | 0.0.0-20260904182349-be4723e33727 | 2026-10-30 |
| [GHSA-wg5q-x4j9-qm54](../../2026/10/GHSA-wg5q-x4j9-qm54.md) (CVE-2026-118759) | HIGH | Kubeflow Pipelines: Run-log endpoint permits unauthorized access to pod logs | versions 1.7.0-alpha.3 |  | 2026-10-30 |
