---
id: "ghsa-wg5q-x4j9-qm54"
title: "GHSA-wg5q-x4j9-qm54: Kubeflow Pipelines: Run-log endpoint permits unauthorized access to pod logs"
aliases:
  - "GHSA-wg5q-x4j9-qm54"
  - "CVE-2026-118759"
order: 79738969
ghsa:
  id: "GHSA-wg5q-x4j9-qm54"
  severity: "HIGH"
  published: "2026-10-30T23:13:29Z"
  modified: "2026-10-30T23:13:29Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/kubeflow/pipelines"
  cwes:
    - "CWE-200"
    - "CWE-862"
---

# GHSA-wg5q-x4j9-qm54: Kubeflow Pipelines: Run-log endpoint permits unauthorized access to pod logs

| Field | Value |
| --- | --- |
| Advisory | GHSA-wg5q-x4j9-qm54 |
| Aliases | CVE-2026-118759 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-10-30T23:13:29Z |
| Modified | 2026-10-30T23:13:29Z |
| Reviewed by GitHub | 2026-10-30T23:13:29Z |
| Published by NVD | 2026-10-29T17:18:06Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/kubeflow/pipelines | introduced 0, fixed 0.0.0-20260904182349-be4723e33727 |  |
| Go | github.com/kubeflow/pipelines | versions 1.7.0-alpha.3 |  |

## Details

#### Summary

The Kubeflow Pipelines API server's `GET /apis/v1alpha1/runs/{run_id}/nodes/{node_id}/log` handler retrieves logs without authorizing the caller against the selected run. A caller who can reach the backend and knows a victim run ID and a suitable pod or node identifier can read live or archived logs using the API server's permissions.

For live logs, the vulnerable handler also accepts the supplied node ID as a pod name in the run's namespace without verifying that the pod belongs to the run. Depending on the API server's pod-log permissions, a known run ID can therefore permit reading the `main` container logs of an unrelated pod in that namespace. Logs may contain sensitive workload data or credentials.

The affected handler does not authenticate the request itself. An external authentication gate or network policy can restrict reachability; public ingress exposure and unauthenticated enumeration of run IDs are not assumed.

#### Remediation

Upgrade the API server to **[Kubeflow Pipelines 2.18.0](https://github.com/kubeflow/pipelines/releases/tag/2.18.0)**. Versions through 2.17.3 are affected; the first affected release has not been established.

[PR #13684](https://github.com/kubeflow/pipelines/pull/13684) authorizes the caller with the `readLog` verb before retrieving live or archived logs. For live logs, it also verifies that the pod's `pipeline/runid` label matches the requested run. Custom Kubernetes roles must grant `readLog` on `runs` in the `pipelines.kubeflow.org` API group; the bundled viewer and editor roles include it. Shared read access alone does not grant log access.

Until upgrading, restrict access to the backend log endpoint. Focused regression tests cover authorization denial, HTTP identity propagation, pod/run mismatch, archive retrieval, and cancellation; no new deployed-cluster end-to-end test was performed for this assessment.

#### Credit

[bugbunny.ai](https://bugbunny.ai) discovered and reported the issue. Nayyar ([@naruto-lgtm](https://github.com/naruto-lgtm)) authored the fix in #13684.

[@patchmyday](https://github.com/patchmyday), [@thesecguy45](https://github.com/thesecguy45), [@VitoCrl](https://github.com/VitoCrl), [@Grg0rry](https://github.com/Grg0rry), [@arpitjain099](https://github.com/arpitjain099), and [@BrianWillows](https://github.com/BrianWillows) made later submissions concerning the run-log authorization gap. **MUTEDCYBERSECURITY S.L.** separately reported a synthetic two-tenant reproduction, including the unrelated-pod log path.

## References

- WEB: <https://github.com/kubeflow/pipelines/security/advisories/GHSA-wg5q-x4j9-qm54>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-118759>
- WEB: <https://github.com/kubeflow/pipelines/pull/13684>
- WEB: <https://github.com/kubeflow/pipelines/commit/be4723e33727c6dad71a95cba61e8f61562ab20f>
- PACKAGE: <https://github.com/kubeflow/pipelines>
- WEB: <https://github.com/kubeflow/pipelines/releases/tag/2.18.0>
