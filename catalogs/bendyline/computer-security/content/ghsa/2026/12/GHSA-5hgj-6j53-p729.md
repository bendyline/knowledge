---
id: "ghsa-5hgj-6j53-p729"
title: "GHSA-5hgj-6j53-p729: OpenAM: Groovy script sandbox escape leads to authenticated RCE"
aliases:
  - "GHSA-5hgj-6j53-p729"
  - "CVE-2026-62261"
order: 79738777
ghsa:
  id: "GHSA-5hgj-6j53-p729"
  severity: "CRITICAL"
  published: "2026-12-22T19:35:49Z"
  modified: "2026-12-22T19:35:50Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.openidentityplatform.openam:openam-scripting"
  cwes:
    - "CWE-693"
    - "CWE-913"
    - "CWE-94"
---

# GHSA-5hgj-6j53-p729: OpenAM: Groovy script sandbox escape leads to authenticated RCE

| Field | Value |
| --- | --- |
| Advisory | GHSA-5hgj-6j53-p729 |
| Aliases | CVE-2026-62261 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-693](https://cwe.mitre.org/data/definitions/693.html), [CWE-913](https://cwe.mitre.org/data/definitions/913.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-12-22T19:35:49Z |
| Modified | 2026-12-22T19:35:50Z |
| Reviewed by GitHub | 2026-12-22T19:35:49Z |
| Published by NVD | 2026-12-11T23:17:53Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.openidentityplatform.openam:openam-scripting` | introduced 0, fixed 16.1.2 | \<= 16.1.1 |

## Details

#### Summary
OpenAM sandboxes Groovy scripts with `org.kohsuke.groovy.sandbox`, which only intercepts **runtime** calls. The Groovy compiler is configured with no AST-transform restriction, so compile-time annotations such as `@groovy.transform.ASTTest` and `@Grab` execute arbitrary code **during compilation**, before the runtime sandbox applies. Validating or creating a server-side script compiles it, so submitting a script is enough to run code.

#### Impact
Any authenticated user with **script validate or create rights in any realm** — including delegated realm administrators, not only the super-admin — can execute arbitrary OS commands as the OpenAM JVM user, compromising the whole instance and every realm/tenant it hosts. The `validate` action alone triggers execution; no persistence or script-execution flow is required. The JVM `SecurityManager` backstop is inert on modern JDKs (returns `null` on JDK 24+).

#### Affected
OpenAM server-side scripting (Groovy); confirmed on 16.1.1. The endpoint `/json/{realm}/scripts` is authorized only by realm `MODIFY` delegation.

#### Root cause
The Groovy `CompilerConfiguration` adds only the runtime sandbox transformer; it has no `SecureASTCustomizer` or AST-transform rejection, so local compile-time transformation annotations run during compilation — before any runtime control.

#### Remediation
Reject compile-time AST transforms (`@ASTTest`, `@Grab` family) in the Groovy `CompilerConfiguration` at the `CONVERSION` phase, before they execute, and disable Grape. Defense-in-depth: compile untrusted scripts under OS-level confinement (non-root, no network egress, seccomp/AppArmor).

## References

- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/security/advisories/GHSA-5hgj-6j53-p729>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-62261>
- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/commit/57a39069631f4c79d7d21b86cf244fcfc650ba1a>
- PACKAGE: <https://github.com/OpenIdentityPlatform/OpenAM>
- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/releases/tag/16.1.2>
