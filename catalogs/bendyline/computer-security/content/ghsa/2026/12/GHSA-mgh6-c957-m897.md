---
id: "ghsa-mgh6-c957-m897"
title: "GHSA-mgh6-c957-m897: Terragrunt: CAS Git source `ref` values can execute local commands through `git fetch`"
aliases:
  - "GHSA-mgh6-c957-m897"
  - "CVE-2026-104193"
order: 79738791
ghsa:
  id: "GHSA-mgh6-c957-m897"
  severity: "HIGH"
  published: "2026-12-08T19:00:52Z"
  modified: "2026-12-08T19:00:53Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/gruntwork-io/terragrunt"
  cwes:
    - "CWE-88"
---

# GHSA-mgh6-c957-m897: Terragrunt: CAS Git source \`ref\` values can execute local commands through \`git fetch\`

| Field | Value |
| --- | --- |
| Advisory | GHSA-mgh6-c957-m897 |
| Aliases | CVE-2026-104193 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-88](https://cwe.mitre.org/data/definitions/88.html) |
| Published | 2026-12-08T19:00:52Z |
| Modified | 2026-12-08T19:00:53Z |
| Reviewed by GitHub | 2026-12-08T19:00:52Z |
| Published by NVD | 2026-12-07T18:17:44Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/gruntwork-io/terragrunt | introduced 0, fixed 1.1.1 |  |

## Details

##### Summary

Terragrunt's Content Addressable Storage (CAS) path for Git sources took the `?ref=` value from a module source URL and passed it to `git fetch` as a positional argument without first ending Git's option parsing. Git treats an argument that begins with `-` as an option even when it appears where a refspec is expected, so a `ref` value beginning with `--upload-pack=<command>` was interpreted as the `git fetch --upload-pack` option rather than as a ref. Because `--upload-pack` names the command Git runs to speak to the remote, an attacker who controlled the `ref` value could make Git execute an arbitrary local command while Terragrunt was downloading the source.

##### Impact

This affected users who ran Terragrunt against a Git module source whose `?ref=` value was determined by a malicious actor. The CAS feature is enabled by default, so any non-local Git source reached this code path unless CAS was disabled with `--no-cas`.

Because the injected command runs as the `--upload-pack` transport command, it executes as soon as Git attempts the fetch, in the security context of the user running Terragrunt. The execution happens during Terragrunt's source download phase, before OpenTofu or Terraform evaluates the module.

On a machine where Terragrunt configurations like module source and ref are trusted, exposure is minimal.

##### Affected Versions

- Terragrunt `< v1.1.1`

##### Patches

This vulnerability has been resolved in Terragrunt version `v1.1.1`.

All users are strongly advised to upgrade.

##### Workarounds

If you cannot upgrade immediately, any of the following reduces or removes exposure:

- Only run Terragrunt against Git module sources and `ref` values you control or trust, and treat a source and its ref together as code you are about to execute.
- Disable the CAS Git path with `--no-cas` (or the equivalent environment variable). This avoids the affected code path, at the cost of the caching speedup CAS provides.

As a general practice, treat a module's source URL and its `ref` as code that is about to run in your environment. Terragrunt downloads and prepares the source before OpenTofu or Terraform ever sees it, so a source or ref chosen by a less-trusted party should be scoped to the same trust level as running that party's code.

##### Technical Details

When CAS is used to download a Git source, Terragrunt lifts the `?ref=` value out of the source URL and carries it through the CAS clone as the branch to fetch.

- `internal/getter/casgetter.go`: `CASGetter.getGit(...)` reads `ref` from the URL query and passes it as `cas.WithBranch(ref)`.
- `internal/cas/gitstore.go`: `GitStore.EnsureRef(...)` forwards that ref to `session.runner.Fetch(ctx, url, fetchRef, depth)`.
- `internal/git/git.go`: `GitRunner.Fetch(...)` builds the `git fetch` command line arguments.

In affected versions, `Fetch` appended the repository and ref directly after any `--depth` and `--no-tags` flags, producing `git fetch [--depth N --no-tags] <repo> <ref>`. Nothing separated Terragrunt's own options from the caller-influenced positional arguments. Git parses options anywhere on the command line unless told otherwise, so a `ref` such as `--upload-pack=touch${IFS}/tmp/marker` was consumed as the `--upload-pack` option. For a fetch, `--upload-pack` specifies the program Git runs to talk to the remote end, and Git invokes it through a shell, so the embedded command ran. This occurred even though the fetch itself then failed and Terragrunt fell back to a temporary clone, because the command had already executed during the connection attempt.

Terragrunt `v1.1.1` inserts an end-of-options marker before the positional arguments, so the command becomes `git fetch [--depth N --no-tags] -- <repo> <ref>`. With the marker in place, Git treats everything after it as positional, so a `ref` beginning with `--upload-pack=` is parsed as a refspec (an ordinary, if unusual, branch name) instead of an option, and no command runs. The same hardening was applied to the other Git helpers that receive source-controlled values, including `git clone` and `git ls-remote`.

#### Credit

Terragrunt would like to thank kimdu0 ([@kimdu0](https://github.com/kimdu0)) for discovering and responsibly disclosing this vulnerability.

## References

- WEB: <https://github.com/gruntwork-io/terragrunt/security/advisories/GHSA-mgh6-c957-m897>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-104193>
- WEB: <https://github.com/gruntwork-io/terragrunt/pull/6452>
- WEB: <https://github.com/gruntwork-io/terragrunt/commit/7d50250d03e4fda1ef70af8cae1ce9eb9c91a9c0>
- PACKAGE: <https://github.com/gruntwork-io/terragrunt>
- WEB: <https://github.com/gruntwork-io/terragrunt/releases/tag/v1.1.1>
