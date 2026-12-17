---
id: "ghsa-46r4-q7wv-32fc"
title: "GHSA-46r4-q7wv-32fc: OpenChoreo: Authorization bypass on WorkflowRun update allows cross-project takeover of workflow runs"
aliases:
  - "GHSA-46r4-q7wv-32fc"
  - "CVE-2026-113727"
order: 79738978
ghsa:
  id: "GHSA-46r4-q7wv-32fc"
  severity: "HIGH"
  published: "2026-10-21T16:29:53Z"
  modified: "2026-10-21T16:29:53Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/openchoreo/openchoreo"
  cwes:
    - "CWE-639"
---

# GHSA-46r4-q7wv-32fc: OpenChoreo: Authorization bypass on WorkflowRun update allows cross-project takeover of workflow runs

| Field | Value |
| --- | --- |
| Advisory | GHSA-46r4-q7wv-32fc |
| Aliases | CVE-2026-113727 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:L/I:L/A:L` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html) |
| Published | 2026-10-21T16:29:53Z |
| Modified | 2026-10-21T16:29:53Z |
| Reviewed by GitHub | 2026-10-21T16:29:53Z |
| Published by NVD | 2026-10-20T22:19:29Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/openchoreo/openchoreo | introduced 1.0.0, fixed 1.0.6 |  |
| Go | github.com/openchoreo/openchoreo | introduced 1.1.0, fixed 1.1.7 |  |
| Go | github.com/openchoreo/openchoreo | introduced 1.2.0, fixed 1.2.5 |  |

## Details

#### Summary

The OpenChoreo API server authorized `PUT .../workflowruns/{runName}` against ownership metadata taken from the request body, while the object it actually mutated was selected by the URL path. Nothing forced the two to agree.

A `WorkflowRun`'s membership in a project and component is carried entirely by its `openchoreo.dev/project` and `openchoreo.dev/component` labels. Because the `workflowrun:update` check read those labels from the submitted object rather than the stored one, a caller holding `workflowrun:update` on one component could name a run belonging to a different project or component in the URL, supply labels for the component they legitimately control, pass the check, and have the unrelated run rewritten with their own ownership labels.

The namespace is taken from the URL and feeds both the authorization check and the Kubernetes read, so it cannot diverge. This is cross-project and cross-component escalation inside a single namespace, not a cross-tenant issue.

#### Impact

Rewriting the ownership labels transfers authority over the run. Every other WorkflowRun check (view, logs, events, status, delete, list) derives its scope from the stored labels, so once the write lands the policy engine legitimately grants the attacker access to an object they never had rights to. They can then:

- Read the victim's build logs. These stream raw pod logs from the workflow plane and routinely carry source paths, registry destinations, and credentials a build step echoed by accident.
- Read the run's Kubernetes events.
- Delete the run.

So the primary impact is confidentiality and availability, not only integrity. On the integrity side, `spec.workflow.parameters` can be overwritten on a pending run, and manipulating the two ownership labels can either wedge the run in a permanent `ComponentValidationFailed` condition or downgrade it to a standalone run that skips component validation.

Exploitation requires an authenticated caller with an `AuthzRoleBinding` or `ClusterAuthzRoleBinding` granting `workflowrun:update` at project or component scope in the victim's namespace, plus knowledge of the target run's name. An anonymous caller cannot reach this.

#### Patches

The authorization check now loads the stored WorkflowRun and derives every ownership attribute from it instead of from the request body. Separately, the `openchoreo.dev/project` and `openchoreo.dev/component` labels are now immutable on update, so an authorized caller cannot hand their own run to another project either.

| Line | Affected | Fixed in |
| --- | --- | --- |
| 1.0.x | 1.0.0 through 1.0.5 | 1.0.6 |
| 1.1.x | 1.1.0 through 1.1.6 | 1.1.7 |
| 1.2.x | 1.2.0 through 1.2.4 | 1.2.5 |

Upgrade to the patched release on your line. No configuration change is needed after upgrading.

#### Workarounds

If you cannot upgrade immediately, restrict who holds `workflowrun:update`.

Audit your `AuthzRole` and `ClusterAuthzRole` definitions for that action and remove it from any role granted to principals you would not trust with write access to every workflow run in the namespace. Among the roles shipped with OpenChoreo, only the system role `workload-publisher` lists `workflowrun:update` explicitly, and `admin` holds it through its `*` wildcard. Custom roles in your own values file may also include it, so check those.

Treat any credential bound to `workload-publisher` as privileged. CI systems are the usual holder, and a leaked CI token is enough to run this.

## References

- WEB: <https://github.com/openchoreo/openchoreo/security/advisories/GHSA-46r4-q7wv-32fc>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-113727>
- WEB: <https://github.com/openchoreo/openchoreo/pull/4596>
- WEB: <https://github.com/openchoreo/openchoreo/pull/4618>
- WEB: <https://github.com/openchoreo/openchoreo/pull/4626>
- WEB: <https://github.com/openchoreo/openchoreo/pull/4627>
- WEB: <https://github.com/openchoreo/openchoreo/commit/0e311468bb704b0dce7753b89c9d0204009285ca>
- WEB: <https://github.com/openchoreo/openchoreo/commit/477031c6fece0666f144942fb02c0b579dacc0bb>
- WEB: <https://github.com/openchoreo/openchoreo/commit/91e1e868eb8e0e67274109018d00a767b22eda14>
- WEB: <https://github.com/openchoreo/openchoreo/commit/d5ed0ef62d9c9af7b05a72aed2bcbc0ac9d45426>
- PACKAGE: <https://github.com/openchoreo/openchoreo>
- WEB: <https://github.com/openchoreo/openchoreo/releases/tag/v1.0.6>
- WEB: <https://github.com/openchoreo/openchoreo/releases/tag/v1.1.7>
- WEB: <https://github.com/openchoreo/openchoreo/releases/tag/v1.2.5>
