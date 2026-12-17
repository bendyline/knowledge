---
id: "ghsa-2cvf-wqm6-wr9g"
title: "GHSA-2cvf-wqm6-wr9g: Podman: The `podman run` command can be instructed to disable almost all sandboxing by image annotation"
aliases:
  - "GHSA-2cvf-wqm6-wr9g"
  - "CVE-2026-94603"
order: 79738984
ghsa:
  id: "GHSA-2cvf-wqm6-wr9g"
  severity: "CRITICAL"
  published: "2026-10-15T20:22:16Z"
  modified: "2026-11-03T15:51:31Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/containers/podman/v4"
    - "go.podman.io/podman/v6"
    - "github.com/containers/podman/v5"
  cwes:
    - "CWE-693"
---

# GHSA-2cvf-wqm6-wr9g: Podman: The \`podman run\` command can be instructed to disable almost all sandboxing by image annotation

| Field | Value |
| --- | --- |
| Advisory | GHSA-2cvf-wqm6-wr9g |
| Aliases | CVE-2026-94603 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-693](https://cwe.mitre.org/data/definitions/693.html) |
| Published | 2026-10-15T20:22:16Z |
| Modified | 2026-11-03T15:51:31Z |
| Reviewed by GitHub | 2026-10-15T20:22:16Z |
| Published by NVD | 2026-10-13T17:17:49Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/containers/podman/v4 | introduced 4.4.0, fixed 5.8.8 |  |
| Go | go.podman.io/podman/v6 | introduced 6.0.0, fixed 6.1.3 |  |
| Go | github.com/containers/podman/v5 | introduced 4.4.0, fixed 5.8.8 |  |

## Details

##### Impact
Podman v4.4.0 added a feature where container checkpoints (from the `podman container checkpoint` command) could be distributed via OCI registry, and pulled from that registry and run via the `podman run` command. This allowed easy transfer of checkpoints between systems. However, checkpoints allow complete control of how the container is created - including full control of the container sandbox. When `podman run` detects a checkpoint, it will silently ignore all user input regarding how the container should be created - for example, `podman run --cap-drop=ALL` on an image that is determined to be a checkpoint will ignore `--cap-drop=all` and use the set of capabilities specified by the checkpoint image instead, which could include all capabilities. Podman identifies checkpoint images by looking for an annotation, `io.podman.annotations.checkpoint.runtime.name`. If this annotation is set, the image is treated as a checkpoint. Conflating container images and checkpoints in `podman run` allows inherently insecure behavior as the image can now control how it is executed. The Podman Maintainers have determined that the safest course of action is to remove this functionality.

##### Patch
The commit introducing this functionality was reverted.

3721ff82ffb44a4ceeaecc5abd3808e924a6b669 c74b1d37b3fb834b0de43e176565d9d8c254b627 fa6cef22c2baf3987b581c673bb416ef0585daf7 (main)
ea9243e04d1db3886dc3a51ee3300ffb547cfc02 450c64426dbcff1097d3c7911d791101e3d16f4c 2d05a7c61f022d4f24980ea6d307fa53da2b8692 (v6.1)
7728ba0a90094408ad9078e36c3622a651d49616 24706290d5c974f078d8ca284026802515f28e92 29c8c6e50607df7a7d735ace09ff0ea099c0b3e0 (v5.8)

##### Workarounds
Images being pulled should be scanned for the `io.podman.annotations.checkpoint.runtime.name` annotation, and rejected if it is present. Podman does not presently have the ability to perform this scanning and rejection automatically.

Also not that rootless containers are not affected as they do not support checkpoint/restore at all currently.

##### Credits
This vulnerability was discovered by ADA Logics Ltd using Anthropic's Claude models.

## References

- WEB: <https://github.com/podman-container-tools/podman/security/advisories/GHSA-2cvf-wqm6-wr9g>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-94603>
- WEB: <https://github.com/podman-container-tools/podman/commit/24706290d5c974f078d8ca284026802515f28e92>
- WEB: <https://github.com/podman-container-tools/podman/commit/3721ff82ffb44a4ceeaecc5abd3808e924a6b669>
- WEB: <https://github.com/podman-container-tools/podman/commit/450c64426dbcff1097d3c7911d791101e3d16f4c>
- WEB: <https://github.com/podman-container-tools/podman/commit/7728ba0a90094408ad9078e36c3622a651d49616>
- WEB: <https://github.com/podman-container-tools/podman/commit/c74b1d37b3fb834b0de43e176565d9d8c254b627>
- WEB: <https://github.com/podman-container-tools/podman/commit/ea9243e04d1db3886dc3a51ee3300ffb547cfc02>
- PACKAGE: <https://github.com/podman-container-tools/podman>
- WEB: <https://github.com/podman-container-tools/podman/releases/tag/v5.8.8>
- WEB: <https://github.com/podman-container-tools/podman/releases/tag/v6.1.3>
