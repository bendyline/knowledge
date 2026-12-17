---
id: "ghsa-rjr3-43j3-4q8g"
title: "GHSA-rjr3-43j3-4q8g: Kubeflow Pipelines API server lacks authorization for shared pipeline uploads"
aliases:
  - "GHSA-rjr3-43j3-4q8g"
  - "CVE-2026-77596"
order: 79738890
ghsa:
  id: "GHSA-rjr3-43j3-4q8g"
  severity: "CRITICAL"
  published: "2026-11-09T22:22:41Z"
  modified: "2026-11-09T22:22:41Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/kubeflow/pipelines"
  cwes:
    - "CWE-639"
    - "CWE-862"
---

# GHSA-rjr3-43j3-4q8g: Kubeflow Pipelines API server lacks authorization for shared pipeline uploads

| Field | Value |
| --- | --- |
| Advisory | GHSA-rjr3-43j3-4q8g |
| Aliases | CVE-2026-77596 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:N` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-11-09T22:22:41Z |
| Modified | 2026-11-09T22:22:41Z |
| Reviewed by GitHub | 2026-11-09T22:22:41Z |
| Published by NVD | 2026-11-05T23:17:00Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/kubeflow/pipelines | introduced 0, fixed 0.0.0-20260909234119-62516d8c525f |  |

## Details

#### Summary

In multi-user mode, the Kubeflow Pipelines API server's HTTP multipart upload endpoints (`POST /apis/v2beta1/pipelines/upload` and `POST /apis/v2beta1/pipelines/upload_version`) perform no authorization when the target namespace is empty. The authorization helper `canUploadVersionedPipeline` returns `nil`, skipping `SubjectAccessReview`, whenever the resolved namespace is the empty string (`backend/src/apiserver/server/pipeline_upload_server.go:401-403`). An empty namespace is how KFP addresses shared, cluster-wide pipelines and is the default whenever the caller omits the `namespace` query parameter, because `REQUIRE_NAMESPACE_FOR_PIPELINES` defaults to `false` and is unset in every shipped manifest. As a result, an arbitrary low-privilege tenant (or, when the API server is reachable, an unauthenticated caller) can create cluster-shared pipelines and inject new versions into existing shared pipelines, replacing the container image, command, and args that other tenants execute. The gRPC sibling for the same write, `canAccessPipeline`, instead remaps the empty namespace to the system namespace and authorizes, with a comment stating shared-pipeline writes "must still be authorized". That confirms this is an omission, not intended behavior.

#### Description

`uploadPipeline` and `uploadPipelineVersion` both build a `ResourceAttributes{Verb: create}` and delegate the access decision to `canUploadVersionedPipeline`:

```go
// backend/src/apiserver/server/pipeline_upload_server.go:387-421
func (s *PipelineUploadServer) canUploadVersionedPipeline(r *http.Request, pipelineID string, resourceAttributes *authorizationv1.ResourceAttributes) error {
	if !common.IsMultiUserMode() {
		return nil
	}
	if len(pipelineID) > 0 {
		namespace, err := s.resourceManager.FetchNamespaceFromPipelineId(pipelineID)
		if err != nil {
			return util.Wrap(err, "Failed to authorize with the Pipeline ID")
		}
		if len(resourceAttributes.Namespace) == 0 {
			resourceAttributes.Namespace = namespace
		}
	}
	if resourceAttributes.Namespace == "" {
		return nil          // empty namespace = no SubjectAccessReview
	}
	// ... only here does IsAuthorized() run ...
}
```

When the namespace is empty (a shared/cluster-wide pipeline, or simply an upload with no `namespace` parameter), the function returns at line 401-403 and `IsAuthorized` is never reached.

Reachability is the default. `ValidateNamespaceRequired` only rejects an empty namespace when `IsNamespaceRequiredForPipelines()` is true:

```go
// backend/src/apiserver/validation/namespace.go:25-30
func ValidateNamespaceRequired(namespace string) error {
	if common.IsMultiUserMode() && common.IsNamespaceRequiredForPipelines() && namespace == "" {
		return util.NewInvalidInputError("Namespace is required for pipeline operations")
	}
	return nil
}
// backend/src/apiserver/common/config.go:73-74  -> default FALSE
func IsNamespaceRequiredForPipelines() bool {
	return GetBoolConfigWithDefault(RequireNamespaceForPipelines, false)
}
```

`REQUIRE_NAMESPACE_FOR_PIPELINES` (`config.go:41`) defaults to `false` and is not set in any manifest under `manifests/`. So in a default multi-user install, empty namespaces pass validation and flow into the unguarded branch.

The gRPC sibling proves the intended behavior is to authorize empty-namespace writes:

```go
// backend/src/apiserver/server/pipeline_server.go:1290-1306 (canAccessPipeline)
	// Skip authorization for read-only operations on shared pipelines in multi-user mode.
	// Write operations (create, update, delete) on shared pipelines must still be authorized
	// against the KFP system namespace, since shared pipelines have no namespace of their own.
	if s.resourceManager.IsEmptyNamespace(resourceAttributes.Namespace) {
		if resourceAttributes.Verb == common.RbacResourceVerbGet || resourceAttributes.Verb == common.RbacResourceVerbList {
			return nil
		}
		resourceAttributes.Namespace = common.GetPodNamespace()
		// ... IsAuthorized(...) ...
		return nil
	}
```

Reads of shared pipelines intentionally skip authorization; writes must be authorized against the system namespace. The upload endpoints only ever perform writes, yet `canUploadVersionedPipeline` applies the read behavior to them.

#### Proof of Concept

Reproduced live against the real API server binary (`ghcr.io/kubeflow/kfp-api-server@sha256:621fdae9bfcc93405eca299c24f715bc7f17dbb76f1b53e8b2b35852e4d7d423`, `MULTIUSER=true`, `REQUIRE_NAMESPACE_FOR_PIPELINES` unset). The API server SA holds `subjectaccessreviews/tokenreviews: [create]` (authz fully functional); identity `attacker@evil.com` has no RBAC anywhere; `victim-ns` exists with no grant to the attacker.

1. Shared (empty-namespace) pipeline create as the unprivileged attacker (HTTP 200):
   ```
   curl -F uploadfile=@pipeline.yaml -H "kubeflow-userid: attacker@evil.com" \
     "http://APISERVER:8888/apis/v2beta1/pipelines/upload?name=shared-pwn"
   -> {"pipeline_id":"80cd99df-...","name":"shared-pwn", ...}
   ```
2. Inject a new version into that shared pipeline, the high-impact primitive (HTTP 200):
   ```
   curl -F uploadfile=@pipeline2.yaml -H "kubeflow-userid: attacker@evil.com" \
     "http://APISERVER:8888/apis/v2beta1/pipelines/upload_version?name=evilversion&pipelineid=80cd99df-..."
   -> {"pipeline_version_id":"32299f65-...","name":"evilversion","pipeline_spec":{ attacker IR }}
   ```
3. Same create with no identity header at all: HTTP 200 (`anon-shared-pwn` created).
4. Negative control, same attacker, `&namespace=victim-ns` (real namespace, no RBAC): HTTP 400, rejected at `pipeline_upload_server.go:135` (the `canUploadVersionedPipeline` error path). Authorization is live; only the empty-namespace branch bypasses it.
5. Asymmetry, gRPC `POST /apis/v2beta1/pipelines` with empty namespace as the same attacker: HTTP 403 PermissionDenied (`ResourceAttributes{Namespace:kubeflow,Verb:create,...}`). The gRPC path remapped empty to the system namespace and authorized.

API server logs corroborate: every empty-namespace upload logs `Upload pipeline called` with no following `Authorizing request`, while every namespaced upload and every gRPC create logs `Authorizing request` then `PermissionDenied`. Database state persists the attacker's `shared-pwn` and `anon-shared-pwn` pipelines and the injected `evilversion`; the denied `ns-pwn` created nothing.

Full scaffolding (`run.sh`, `01-mysql.yaml` through `05-apiserver.yaml`, `pipeline.yaml`, `pipeline2.yaml`) and captured evidence are available on request.

#### Impact

In multi-user deployments that permit shared pipelines, a low-privilege tenant can create shared pipelines or add attacker-controlled versions to existing shared pipelines without the required write permission. Direct access to the API server without an authenticating proxy can also expose the bypass to unauthenticated callers; the CVSS vector below assesses the authenticated tenant scenario.

An attacker can upload a malicious version of an existing shared pipeline consumed by a recurring run configured to follow the latest version. On its next scheduled execution, the controller resolves the newly uploaded version and executes it in the consuming run's namespace using its configured service account, without further user interaction. Recurring runs pinned to a specific version or containing an embedded specification are not subject to this automatic substitution.

This automatic path requires an enabled, unpinned recurring run consuming the targeted shared pipeline and an uploaded specification compatible with the run's inputs. Latest-version selection queries the newest ready pipeline version; it does not depend on the `UpdatePipelineVersionByDefault` setting.

The automatic execution path was verified by source inspection, including the `2.17.2` tag: recurring-run creation preserves an unpinned pipeline reference, the scheduled-workflow controller submits it to `CreateRun`, and the API resolves the latest version before constructing the workflow. This is distinct from the live upload-bypass reproduction above; an end-to-end scheduled victim-execution reproduction has not been performed as part of this maintainer assessment.

Execution occurs with the victim workload's permissions and access to its mounted data and credentials. It can compromise confidential data and execution integrity available to that workload. It does not inherently grant access to every secret in the victim namespace or cluster-admin privileges.

##### CVSS rationale

The retained CVSS v3.1 vector is **9.6 Critical — `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:N`**.

- **AV\:N / AC\:L / PR:L:** an authenticated low-privilege tenant can submit a normal multipart version upload targeting a shared pipeline, without shared-pipeline write permission.
- **UI:N:** an existing unpinned recurring run can consume the injected version automatically; no further victim action is required.
- **S:C:** the scored consequence extends from unauthorized modification of the shared pipeline catalog to code execution under a separate victim workload's Kubernetes namespace and service-account authority, not merely modification of another catalog entry.
- **C\:H / I:H:** attacker-controlled workload code can compromise the confidentiality and integrity of resources available under that victim execution authority. These impacts do not imply cluster-wide access.
- **A:N:** this vector does not claim an independently established availability impact.

#### Patches / Remediation

The fix merged into `master` on September 9, 2026 in [kubeflow/pipelines#14352](https://github.com/kubeflow/pipelines/pull/14352), commit [62516d8c525f146b754cb515cf441dd0290ad841](https://github.com/kubeflow/pipelines/commit/62516d8c525f146b754cb515cf441dd0290ad841).

The upload authorization helper now uses `ResourceManager.IsEmptyNamespace` to recognize both the empty string and the legacy `model.NoNamespace` (`"-"`) representation of shared pipelines. It checks shared writes against the configured KFP system namespace through `IsAuthorized`, requiring `create` on the `pipelines` resource in the `pipelines.kubeflow.org` API group. This matches the gRPC shared-write policy without changing the stored pipeline namespace. Namespaced authorization, single-user behavior, and intentional latest-version scheduling remain unchanged.

The original fix by Vito Carolillo (@vcrll) was carried forward with its authorship and DCO sign-off preserved. Separate maintainer commits added regression coverage, sentinel handling, and test-harness compatibility corrections.

##### Validation

- 32 endpoint regression cases cover both v1beta1 and v2beta1 pipeline and pipeline-version uploads: allowed and denied shared writes (empty and sentinel namespaces), namespaced writes, and single-user behavior. Tests verify exact SubjectAccessReview attributes and preservation of stored namespaces.
- A negative control restoring the original early return caused the new shared-upload tests to fail, including denied requests returning HTTP 200 without an authorization check.
- The full server unit-test package and changed-package lint passed during remediation.
- E2E test clients were corrected to send their generated authentication token and target the tenant namespace for HTTP uploads. Kubernetes-native clients retain their constructor-configured namespace rather than receiving an unsupported upload parameter. Helper regression tests and E2E/API package compilation passed.

##### Release status and upgrade guidance

The first fixed release is **[2.18.0](https://github.com/kubeflow/pipelines/releases/tag/2.18.0)**. Releases through **2.17.3** remain affected; the affected-version upper bound is `<= 2.17.3` and the patched version is `2.18.0`.

The 2.18 [RBAC and client migration guide](https://github.com/kubeflow/pipelines/blob/2.18.0/docs/operator-guides/rbac-migration-2.18.md) is included through [PR #14655](https://github.com/kubeflow/pipelines/pull/14655). Related trusted-scheduling changes do not replace upload authorization or remove previously uploaded versions. Roll out the matching server/manifests and review existing shared versions and schedules.

In multi-user deployments, callers that previously relied on unauthenticated or unauthorized shared uploads will now be rejected:

- **UI:** choose **Private** (the default in the upload dialog) for tenant-owned pipelines. **Shared** uploads require an authorized shared-pipeline writer.
- **Python SDK:** explicitly pass the tenant namespace, for example `client.upload_pipeline("pipeline.yaml", namespace="my-namespace")`. Setting `Client(namespace=...)` alone does not populate this upload argument.
- **New versions:** inherit the existing pipeline's namespace. Existing shared pipelines must be maintained by an identity with the required system-namespace pipeline permission, or re-uploaded as new namespaced pipelines with consuming runs and schedules repointed.
- **Kubernetes-native uploads:** retain their existing client-configured namespace contract.

Do not grant blanket system-namespace access or restore the authorization bypass to preserve old upload scripts. Grant only the required pipeline-write permission to designated shared-pipeline maintainers.

As an interim hardening measure before deploying the fix, operators can set `REQUIRE_NAMESPACE_FOR_PIPELINES=true` to reject empty-namespace pipeline operations, with the corresponding compatibility impact on shared uploads.

Restoring upload authorization does not remove previously uploaded malicious versions or migrate existing pipelines and runs. Operators should review shared-pipeline versions and consuming recurring runs for unauthorized changes; pinning to a reviewed version prevents subsequent latest-version substitution.

The visualization authorization issue is tracked separately in [GHSA-w9j6-6675-75m4](https://github.com/kubeflow/pipelines/security/advisories/GHSA-w9j6-6675-75m4) and is outside this fix's scope.

#### Resources

- `backend/src/apiserver/server/pipeline_upload_server.go:387-421` (`canUploadVersionedPipeline`; bypass at `:401-403`), `:118-138`, `:290-312`
- `backend/src/apiserver/server/pipeline_server.go:1290-1306` (`canAccessPipeline`; load-bearing comment `:1290-1292`)
- `backend/src/apiserver/validation/namespace.go:25-30`
- `backend/src/apiserver/common/config.go:41`, `:73-74`
- `backend/src/apiserver/resource/resource_manager.go` (`CreateJob`, `fetchPipelineVersionFromPipelineSpec`, `CreateRun`)
- `backend/src/crd/controller/scheduledworkflow/controller.go` (`submitNewWorkflowIfNotAlreadySubmitted`)
- `backend/src/apiserver/storage/pipeline_store.go` (`GetLatestPipelineVersion`)
- Distinct from CVE-2023-6570 and CVE-2023-6571 (both in `kubeflow/kubeflow`, different components and classes).

<!-- maintainer-family-cleanup:2026-09-04 -->
##### Maintainer disposition

This is the canonical advisory for the **shared pipeline upload authorization** family. Related submissions closed as duplicates or superseded by this canonical:

- [GHSA-87q5-j5jh-fhp8](https://github.com/kubeflow/pipelines/security/advisories/GHSA-87q5-j5jh-fhp8)

Each linked submission retains its own reporter attribution. A cross-link does not transfer authorship or grant co-reporter credit on this advisory. The fix merged through [#14352](https://github.com/kubeflow/pipelines/pull/14352) on September 9, 2026. The fix is available in 2.18.0. This advisory remains a maintained draft pending publication; CVE-2026-77596 and the 9.6 CVSS score are unchanged.

##### Private patch disposition

The earlier [private PR #1](https://github.com/kubeflow/pipelines-ghsa-rjr3-43j3-4q8g/pull/1) is closed as superseded by [public PR #14352](https://github.com/kubeflow/pipelines/pull/14352) and the released follow-ups described above. The private branch and review history are retained; this closure does not dismiss the report or change reporter credit. The advisory remains a draft pending the publication review.

## References

- WEB: <https://github.com/kubeflow/pipelines/security/advisories/GHSA-rjr3-43j3-4q8g>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-77596>
- WEB: <https://github.com/kubeflow/pipelines/pull/14352>
- WEB: <https://github.com/kubeflow/pipelines/commit/62516d8c525f146b754cb515cf441dd0290ad841>
- PACKAGE: <https://github.com/kubeflow/pipelines>
- WEB: <https://github.com/kubeflow/pipelines/releases/tag/2.18.0>
