---
id: "ghsa-vwhp-8p66-mq4f"
title: "GHSA-vwhp-8p66-mq4f: containerd image-triggered daemon crash via malformed digest in subject-annotated descriptor"
aliases:
  - "GHSA-vwhp-8p66-mq4f"
  - "CVE-2026-95839"
order: 79738880
ghsa:
  id: "GHSA-vwhp-8p66-mq4f"
  severity: "HIGH"
  published: "2026-11-19T22:46:24Z"
  modified: "2026-11-19T22:46:25Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/containerd/containerd/v2"
  cwes:
    - "CWE-248"
---

# GHSA-vwhp-8p66-mq4f: containerd image-triggered daemon crash via malformed digest in subject-annotated descriptor

| Field | Value |
| --- | --- |
| Advisory | GHSA-vwhp-8p66-mq4f |
| Aliases | CVE-2026-95839 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-11-19T22:46:24Z |
| Modified | 2026-11-19T22:46:25Z |
| Reviewed by GitHub | 2026-11-19T22:46:24Z |
| Published by NVD | 2026-11-16T20:19:20Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/containerd/containerd/v2 | introduced 2.2.0, fixed 2.2.10 |  |
| Go | github.com/containerd/containerd/v2 | introduced 2.3.0, fixed 2.3.7 |  |
| Go | github.com/containerd/containerd/v2 | introduced 2.4.0, fixed 2.4.2 |  |

## Details

##### Impact

A bug in containerd's image manifest processing causes an unrecovered panic when a child descriptor contains the `io.containerd.manifest.subject` annotation and a malformed digest. Pulling or importing such an image through the transfer service (including default CRI `PullImage` requests) crashes the containerd daemon. In Kubernetes environments, `kubelet` retries failed image pulls with backoff, allowing a pod referencing an untrusted image to repeatedly crash containerd and disrupt container operations on the worker node.

##### Patches

This bug has been fixed in containerd 2.4.2, 2.3.7, and 2.2.10. Users should update to these versions to resolve the issue.

##### Workarounds

Restrict pod image references to trusted registries (for example, using a Kubernetes `ValidatingAdmissionPolicy` or admission webhook) and only pull or import images from trusted sources.

##### Credits

The containerd project would like to thank @melihgurlek, LEI WANG (@ssst0n3) and Haoyuan Zhang (@zj1ng7), and OpenSec Intelligence who independently discovered and responsibly disclosed this issue in accordance with the [containerd security policy](https://github.com/containerd/project/blob/main/SECURITY.md).

##### For more information

If you have any questions or comments about this advisory:

* Open an issue in [containerd](https://github.com/containerd/containerd/issues/new/choose)
* Email us at [security@containerd.io](mailto:security@containerd.io)

To report a security issue in containerd:
* [Report a new vulnerability](https://github.com/containerd/containerd/security/advisories/new)
* Email us at [security@containerd.io](mailto:security@containerd.io)

## References

- WEB: <https://github.com/containerd/containerd/security/advisories/GHSA-vwhp-8p66-mq4f>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-95839>
- WEB: <https://github.com/containerd/containerd/commit/20a3b31390653d7a83fdaeb0c318b01a263c9d9a>
- WEB: <https://github.com/containerd/containerd/commit/2181d7baa2a303ea2082e5c0f1a7697787b61ef2>
- WEB: <https://github.com/containerd/containerd/commit/2455fec2f7bfa63adb1f993c63ba0cea9cdedb8c>
- WEB: <https://github.com/containerd/containerd/commit/a2eb01f667b320b00ec218216f26f7b79197d4cd>
- PACKAGE: <https://github.com/containerd/containerd>
- WEB: <https://github.com/containerd/containerd/releases/tag/v2.2.10>
- WEB: <https://github.com/containerd/containerd/releases/tag/v2.3.7>
- WEB: <https://github.com/containerd/containerd/releases/tag/v2.4.2>
