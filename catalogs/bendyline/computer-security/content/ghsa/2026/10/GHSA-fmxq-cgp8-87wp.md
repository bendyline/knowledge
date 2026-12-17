---
id: "ghsa-fmxq-cgp8-87wp"
title: "GHSA-fmxq-cgp8-87wp: Argo CD: AppProject destination-namespace and resource restrictions bypassed by PreDelete/PostDelete resource hooks"
aliases:
  - "GHSA-fmxq-cgp8-87wp"
  - "CVE-2026-77459"
order: 79738984
ghsa:
  id: "GHSA-fmxq-cgp8-87wp"
  severity: "CRITICAL"
  published: "2026-10-15T20:19:31Z"
  modified: "2026-10-15T20:19:31Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/argoproj/argo-cd/v2"
    - "github.com/argoproj/argo-cd/v3"
  cwes:
    - "CWE-863"
---

# GHSA-fmxq-cgp8-87wp: Argo CD: AppProject destination-namespace and resource restrictions bypassed by PreDelete/PostDelete resource hooks

| Field | Value |
| --- | --- |
| Advisory | GHSA-fmxq-cgp8-87wp |
| Aliases | CVE-2026-77459 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-10-15T20:19:31Z |
| Modified | 2026-10-15T20:19:31Z |
| Reviewed by GitHub | 2026-10-15T20:19:31Z |
| Published by NVD | 2026-10-13T17:17:46Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/argoproj/argo-cd/v2 | introduced 2.10.0, last_affected 2.14.21 |  |
| Go | github.com/argoproj/argo-cd/v3 | introduced 3.0.0, fixed 3.3.15 |  |
| Go | github.com/argoproj/argo-cd/v3 | introduced 3.4.0, fixed 3.4.10 |  |
| Go | github.com/argoproj/argo-cd/v3 | introduced 3.5.0, fixed 3.5.4 |  |
| Go | github.com/argoproj/argo-cd/v3 | introduced 3.6.0-rc1, fixed 3.6.0-rc2 |  |

## Details

##### Impact

Argo CD checks an Application's AppProject before it creates resources during a sync. That check covers destination namespaces and servers, cluster-scoped resource allow and deny lists, and namespaced resource allow and deny lists, including resource names. PreDelete and PostDelete hooks skip it. When the Application is deleted, Argo CD creates those hooks with the application-controller's credentials on the destination cluster.

All versions from v2.10.0 onward are affected, including every currently supported release. v2.9.22 and earlier are not. PostDelete hooks were introduced in [dcc17f70bf](https://github.com/argoproj/argo-cd/commit/dcc17f70bf7db973fe480b8b613189b2c5ac4b4b) (2023-12-18, [#16595](https://github.com/argoproj/argo-cd/pull/16595)) and first released in v2.10.0. That creation path has never applied the project check. PreDelete hooks, added in [3bf3d8a212](https://github.com/argoproj/argo-cd/commit/3bf3d8a2124e772ac651f3fd42375c4e9b8008af) (2025-12-05, [#22288](https://github.com/argoproj/argo-cd/pull/22288)) and first released in v3.3.0, use the same path. v3.2.12 and earlier do not have PreDelete hooks. PreSync, Sync, PostSync, and SyncFail hooks still go through the project check.

A user who can push to the Git repository an Application syncs from can commit a hook whose namespace, group, kind, or name the AppProject would refuse on sync. The controller adds the delete finalizer when it sees the hook, and the Application stays Synced until someone deletes it. Deleting the Application creates the hook. What that can reach is bounded by the application-controller's access to the destination cluster. In a typical install that access is broad, so a tenant can create a cluster-scoped object such as a `ClusterRoleBinding`, or an object in a namespace the project does not allow. A hook with no deletion policy is removed after it succeeds. A deletion policy that does not remove the hook on success leaves the object in the cluster. A hook such as a Job can create further objects that Argo CD does not clean up.

##### Patches

A patch for this vulnerability has been released in the following Argo CD versions:

* v3.6.0-rc2
* v3.5.4
* v3.4.10
* v3.3.15

The fix applies the same AppProject destination and resource checks used on sync before creating a PreDelete or PostDelete hook.

Argo CD 2.x and 3.0 through 3.2 are out of support and will not receive a patch. Upgrade to a patched 3.3 or newer release.

##### Workarounds

There is no configuration setting that applies the project check to delete hooks while those hooks stay in use.

* Do not grant untrusted users write access to Git repositories that back Applications in restrictive AppProjects.
* Limit who can delete Applications. Deletion is what runs PreDelete and PostDelete hooks.
* Tighten the application-controller's Kubernetes access so a hook cannot reach sensitive namespaces or APIs.

##### Credits

The Argo CD team would like to thank @RealFakeAccount, @AdamKorcz, @0xshylines, @thevilledev, @HenriWilliams, @cherez0ff, @ARSB1, and @zwindler for responsibly disclosing this issue according to our [security reporting guidelines](https://github.com/argoproj/argo-cd/blob/master/SECURITY.md#reporting-a-vulnerability).

##### References

* PostDelete introducing commit: [dcc17f70bf7db973fe480b8b613189b2c5ac4b4b](https://github.com/argoproj/argo-cd/commit/dcc17f70bf7db973fe480b8b613189b2c5ac4b4b) ([#16595](https://github.com/argoproj/argo-cd/pull/16595)), first released in v2.10.0
* PreDelete introducing commit: [3bf3d8a2124e772ac651f3fd42375c4e9b8008af](https://github.com/argoproj/argo-cd/commit/3bf3d8a2124e772ac651f3fd42375c4e9b8008af) ([#22288](https://github.com/argoproj/argo-cd/pull/22288)), first released in v3.3.0
* [AppProject specification](https://argo-cd.readthedocs.io/en/stable/user-guide/projects/)
* [Resource hooks](https://argo-cd.readthedocs.io/en/stable/user-guide/resource_hooks/)

##### For more information

* Open an issue in [the Argo CD issue tracker](https://github.com/argoproj/argo-cd/issues) or [discussions](https://github.com/argoproj/argo-cd/discussions)
* Join us on [Slack](https://argoproj.github.io/community/join-slack) in channel #argo-cd

## References

- WEB: <https://github.com/argoproj/argo-cd/security/advisories/GHSA-fmxq-cgp8-87wp>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-77459>
- WEB: <https://github.com/argoproj/argo-cd/commit/1149cdc6e932208c4402183cc3d7b7485239940c>
- WEB: <https://github.com/argoproj/argo-cd/commit/4bc8085b0a6d2296b849539d3d09fc7be7a4a511>
- WEB: <https://github.com/argoproj/argo-cd/commit/7f0a05834b05103d69d7c150e1ee36541b314696>
- WEB: <https://github.com/argoproj/argo-cd/commit/d5dd7019ee65be8895133fe4df554e28074242c4>
- PACKAGE: <https://github.com/argoproj/argo-cd>
- WEB: <https://github.com/argoproj/argo-cd/releases/tag/v3.3.15>
- WEB: <https://github.com/argoproj/argo-cd/releases/tag/v3.4.10>
- WEB: <https://github.com/argoproj/argo-cd/releases/tag/v3.5.4>
- WEB: <https://github.com/argoproj/argo-cd/releases/tag/v3.6.0-rc2>
