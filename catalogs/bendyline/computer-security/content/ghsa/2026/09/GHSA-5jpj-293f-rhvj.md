---
id: "ghsa-5jpj-293f-rhvj"
title: "GHSA-5jpj-293f-rhvj: KubeEdge: Command Injection in NodeUpgradeJob - RCE on edge nodes via v1alpha2 API"
aliases:
  - "GHSA-5jpj-293f-rhvj"
  - "CVE-2026-62371"
order: 79739077
ghsa:
  id: "GHSA-5jpj-293f-rhvj"
  severity: "HIGH"
  published: "2026-09-22T20:37:04Z"
  modified: "2026-09-22T20:37:04Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/kubeedge/kubeedge"
  cwes:
    - "CWE-78"
---

# GHSA-5jpj-293f-rhvj: KubeEdge: Command Injection in NodeUpgradeJob - RCE on edge nodes via v1alpha2 API

| Field | Value |
| --- | --- |
| Advisory | GHSA-5jpj-293f-rhvj |
| Aliases | CVE-2026-62371 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-09-22T20:37:04Z |
| Modified | 2026-09-22T20:37:04Z |
| Reviewed by GitHub | 2026-09-22T20:37:04Z |
| Published by NVD | 2026-09-21T17:17:37Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/kubeedge/kubeedge | introduced 1.12.0, fixed 1.21.2 |  |
| Go | github.com/kubeedge/kubeedge | introduced 1.22.0, fixed 1.22.2 |  |
| Go | github.com/kubeedge/kubeedge | introduced 1.23.0, fixed 1.23.1 |  |

## Details

#### Impact

The KubeEdge NodeUpgradeJob handler constructed the `keadm upgrade edge` command by concatenating the user-controlled `spec.version` and `spec.image` fields into a shell command.

An authenticated user with permission to create or update `NodeUpgradeJob` resources through the v1alpha2 API could include shell metacharacters in either field. When the upgrade job was processed, the injected command could be executed on the targeted edge node with the privileges available to the upgrade process.

Successful exploitation could result in arbitrary command execution and compromise the confidentiality, integrity, and availability of the affected edge node.

#### Patches

The fix removes shell-based command construction and invokes `keadm` using a structured argument list through `exec.Command`.

The version and image values are passed as separate literal arguments and are no longer interpreted by a command shell.

The fixed versions:

* KubeEdge v1.23.1
* KubeEdge v1.22.2
* KubeEdge v1.21.2

#### Workarounds

Until a patched version is available:

* restrict permission to create or update `NodeUpgradeJob` resources to trusted administrators;
* do not allow untrusted users or tenants to control the `spec.version` or `spec.image` fields;
* avoid using NodeUpgradeJob-based edge upgrades in environments where these fields may be influenced by untrusted users.

#### Credits

KubeEdge thanks Sang-Hoon Choi ([KoreaSecurity](https://github.com/KoreaSecurity), Sejong University)
for responsibly reporting this issue and for coordinating with the KubeEdge
maintainers through the security disclosure process.

## References

- WEB: <https://github.com/kubeedge/kubeedge/security/advisories/GHSA-5jpj-293f-rhvj>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-62371>
- WEB: <https://github.com/kubeedge/kubeedge/pull/7028>
- WEB: <https://github.com/kubeedge/kubeedge/pull/7029>
- WEB: <https://github.com/kubeedge/kubeedge/pull/7030>
- WEB: <https://github.com/kubeedge/kubeedge/commit/552af457a4c7ce80ea1678ab5889f475b36ea103>
- WEB: <https://github.com/kubeedge/kubeedge/commit/657b745bebcdd7a221eb34c0aac13231ef12c37f>
- WEB: <https://github.com/kubeedge/kubeedge/commit/b72db7f8a0f7be23261b4349eab33024b2007df0>
- PACKAGE: <https://github.com/kubeedge/kubeedge>
- WEB: <https://github.com/kubeedge/kubeedge/blob/master/CHANGELOG/CHANGELOG-1.21.md>
- WEB: <https://github.com/kubeedge/kubeedge/blob/master/CHANGELOG/CHANGELOG-1.22.md>
- WEB: <https://github.com/kubeedge/kubeedge/blob/master/CHANGELOG/CHANGELOG-1.23.md>
- WEB: <https://github.com/kubeedge/kubeedge/releases/tag/v1.21.2>
- WEB: <https://github.com/kubeedge/kubeedge/releases/tag/v1.22.2>
- WEB: <https://github.com/kubeedge/kubeedge/releases/tag/v1.23.1>
