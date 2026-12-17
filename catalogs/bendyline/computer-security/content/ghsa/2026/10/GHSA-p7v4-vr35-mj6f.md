---
id: "ghsa-p7v4-vr35-mj6f"
title: "GHSA-p7v4-vr35-mj6f: containerd CRI plugin: Checkpoint restore bypasses destination security context"
aliases:
  - "GHSA-p7v4-vr35-mj6f"
  - "CVE-2026-95837"
order: 79738984
ghsa:
  id: "GHSA-p7v4-vr35-mj6f"
  severity: "HIGH"
  published: "2026-10-15T20:21:57Z"
  modified: "2026-10-15T20:21:57Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/containerd/containerd/v2"
  cwes:
    - "CWE-269"
---

# GHSA-p7v4-vr35-mj6f: containerd CRI plugin: Checkpoint restore bypasses destination security context

| Field | Value |
| --- | --- |
| Advisory | GHSA-p7v4-vr35-mj6f |
| Aliases | CVE-2026-95837 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-269](https://cwe.mitre.org/data/definitions/269.html) |
| Published | 2026-10-15T20:21:57Z |
| Modified | 2026-10-15T20:21:57Z |
| Reviewed by GitHub | 2026-10-15T20:21:57Z |
| Published by NVD | 2026-10-12T20:17:10Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/containerd/containerd/v2 | introduced 2.1.0, fixed 2.2.7 |  |
| Go | github.com/containerd/containerd/v2 | introduced 2.3.0, fixed 2.3.4 |  |

## Details

##### Impact

A vulnerability in containerd's CRI implementation allows a container restored from an untrusted checkpoint via the `CreateContainer` API to bypass the destination security context and execute with elevated privileges. When restoring a container from a checkpoint archive or annotated OCI image, CRIU restores process credentials, Linux capabilities, `no_new_privs`, and seccomp state directly from checkpoint data rather than enforcing the destination CRI `ContainerConfig`. An attacker who can run a container with a crafted checkpoint image can execute processes as root with full capabilities and no enforced seccomp filters despite restrictive security policies requested by the orchestrator. Additionally, containerd's CRI status reporting reflects the requested configuration rather than the actual restored process state, masking the privilege discrepancy from orchestrators. This issue affects Linux systems running containerd with CRI checkpoint restore enabled; users not utilizing CRI checkpoint restore are not affected.

##### Patches

This bug has been addressed in containerd 2.2.7 and 2.3.4 by disabling checkpoint restore via `CreateContainer` by default.  The feature has been removed entirely in containerd 2.4.0. Users should update to these versions to resolve the issue. Running containers that were restored from untrusted checkpoints should be stopped, deleted, and recreated.

Users who rely on restore via the `CreateContainer` API can re-enable the feature by setting the new `enable_experimental_restore_via_create` configuration option. However, enabling restore via `CreateContainer` leaves this vulnerability present, as containerd cannot enforce destination security policy during CRIU process restoration. 

##### Workarounds

On unpatched versions, containerd does not provide a configuration option to disable checkpoint restore via `CreateContainer`. Deployments should restrict container creation permissions to trusted users, validate container image registries, or use admission controllers to reject images containing checkpoint data.

##### References

* [CRIU image security](https://checkpoint-restore.github.io/criu/security/image-security.html)

##### Credits

The containerd project would like to thank @l2yyd5 and @berkpolatCE for responsibly disclosing this issue in accordance with the [containerd security policy](https://github.com/containerd/project/blob/main/SECURITY.md).

##### For more information

If you have any questions or comments about this advisory:

* Open an issue in [containerd](https://github.com/containerd/containerd/issues/new/choose)
* Email us at [security@containerd.io](mailto:security@containerd.io)

To report a security issue in containerd:
* [Report a new vulnerability](https://github.com/containerd/containerd/security/advisories/new)
* Email us at [security@containerd.io](mailto:security@containerd.io)

## References

- WEB: <https://github.com/containerd/containerd/security/advisories/GHSA-p7v4-vr35-mj6f>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-95837>
- WEB: <https://github.com/containerd/containerd/pull/13913>
- WEB: <https://github.com/containerd/containerd/commit/928c03c6898cad95f795300281fdff0dbc55a32f>
- PACKAGE: <https://github.com/containerd/containerd>
