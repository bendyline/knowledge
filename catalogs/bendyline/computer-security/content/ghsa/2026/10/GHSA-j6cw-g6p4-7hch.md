---
id: "ghsa-j6cw-g6p4-7hch"
title: "GHSA-j6cw-g6p4-7hch: Argo CD repo-server command injection via crafted SSH repository SOCKS5 proxy URL"
aliases:
  - "GHSA-j6cw-g6p4-7hch"
  - "CVE-2026-55797"
order: 79738990
ghsa:
  id: "GHSA-j6cw-g6p4-7hch"
  severity: "HIGH"
  published: "2026-10-09T16:37:24Z"
  modified: "2026-10-09T16:37:25Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/argoproj/argo-cd/v2"
    - "github.com/argoproj/argo-cd/v3"
  cwes:
    - "CWE-78"
---

# GHSA-j6cw-g6p4-7hch: Argo CD repo-server command injection via crafted SSH repository SOCKS5 proxy URL

| Field | Value |
| --- | --- |
| Advisory | GHSA-j6cw-g6p4-7hch |
| Aliases | CVE-2026-55797 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-10-09T16:37:24Z |
| Modified | 2026-10-09T16:37:25Z |
| Reviewed by GitHub | 2026-10-09T16:37:24Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/argoproj/argo-cd/v2 | introduced 2.11.0, last_affected 2.14.21 |  |
| Go | github.com/argoproj/argo-cd/v3 | introduced 3.0.0, fixed 3.3.15 |  |
| Go | github.com/argoproj/argo-cd/v3 | introduced 3.4.0, fixed 3.4.10 |  |
| Go | github.com/argoproj/argo-cd/v3 | introduced 3.5.0, fixed 3.5.4 |  |
| Go | github.com/argoproj/argo-cd/v3 | introduced 3.6.0-rc1, fixed 3.6.0-rc2; versions 3.6.0-rc1 |  |

## Details

##### Impact

Argo CD runs a shell command in the repo-server when it clones or fetches an SSH Git repository that has a proxy URL. The proxy host and port are copied into an SSH `ProxyCommand`. A host that contains shell metacharacters breaks out of that command and runs in the repo-server.

All versions from v2.11.0 onward are affected, including every currently supported release. v2.10.20 and earlier are not. The behavior was introduced in [9b27aeb1a4](https://github.com/argoproj/argo-cd/commit/9b27aeb1a4fb15d11a0f01cad65dea1fdfc60205) (2024-01-09, [#15864](https://github.com/argoproj/argo-cd/pull/15864)), the change that added SOCKS5 proxy support for SSH Git URLs, and was first released in v2.11.0.

The repository must use SSH. `http`, `https`, and `socks5` proxy URLs all take this path when they are set on an SSH repository. An HTTPS Git repository uses the proxy as an HTTP proxy and does not build this command.

Anyone who can create or update a repository or a repository credential template can set the proxy. That includes a project-scoped repository permission, `argocd repo add --proxy`, and a repository Secret. A credential template applies its proxy to every matching SSH repository that does not have its own credentials. Argo CD runs the command when it tests the repository connection and on later fetches. The process can read other Git, Helm, and OCI credentials stored for the repo-server.

##### Patches

A patch for this vulnerability has been released in the following Argo CD versions:

* v3.6.0-rc2
* v3.5.4
* v3.4.10
* v3.3.15

The fix stops passing the proxy host and port through a shell.

Argo CD 2.x and 3.0 through 3.2 are out of support and will not receive a patch. Upgrade to a patched 3.3 or newer release.

##### Workarounds

There is no setting that keeps SSH repository proxies and removes the shell command.

* Do not grant repository create or update to untrusted users, including project-scoped repository access. See [RBAC resources](https://argo-cd.readthedocs.io/en/stable/operator-manual/rbac/#rbac-model-structure) and [project-scoped repositories](https://argo-cd.readthedocs.io/en/stable/user-guide/projects/#project-scoped-repositories-and-clusters).
* Do not set a proxy on an SSH repository or on a credential template that matches SSH repositories. The proxy field is documented in [Configure repositories with proxy](https://argo-cd.readthedocs.io/en/stable/operator-manual/declarative-setup/#configure-repositories-with-proxy). Credential templates are documented in [Credential templates](https://argo-cd.readthedocs.io/en/stable/user-guide/private-repositories/#credential-templates). The `--proxy` flag is documented in [`argocd repo add`](https://argo-cd.readthedocs.io/en/stable/user-guide/commands/argocd_repo_add/).

An HTTPS Git repository with an HTTP proxy does not use this command. Review existing repository and credential-template Secrets for unexpected `proxy` values.

##### Credits

The Argo CD team would like to thank @kamil-sawicki, @yuvalelarat, @cherez0ff, @McCaulay, @gehan-psbc, @ria-labs-security, @parameter-ai-security, and @zwindler for responsibly disclosing this issue according to our [security reporting guidelines](https://github.com/argoproj/argo-cd/blob/master/SECURITY.md#reporting-a-vulnerability).

##### References

* Introducing commit: [9b27aeb1a4fb15d11a0f01cad65dea1fdfc60205](https://github.com/argoproj/argo-cd/commit/9b27aeb1a4fb15d11a0f01cad65dea1fdfc60205) ([#15864](https://github.com/argoproj/argo-cd/pull/15864)), first released in v2.11.0
* [Configure repositories with proxy](https://argo-cd.readthedocs.io/en/stable/operator-manual/declarative-setup/#configure-repositories-with-proxy)

##### For more information

* Open an issue in [the Argo CD issue tracker](https://github.com/argoproj/argo-cd/issues) or [discussions](https://github.com/argoproj/argo-cd/discussions)
* Join us on [Slack](https://argoproj.github.io/community/join-slack) in channel #argo-cd

## References

- WEB: <https://github.com/argoproj/argo-cd/security/advisories/GHSA-j6cw-g6p4-7hch>
- WEB: <https://github.com/argoproj/argo-cd/commit/1e3ddd0b7250aa23f489956b5fab8c13d0493a9f>
- PACKAGE: <https://github.com/argoproj/argo-cd>
