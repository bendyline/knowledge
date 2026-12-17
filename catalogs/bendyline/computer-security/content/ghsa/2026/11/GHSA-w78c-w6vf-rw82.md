---
id: "ghsa-w78c-w6vf-rw82"
title: "GHSA-w78c-w6vf-rw82: Gradle resolves dependencies from the next repository when a repository host is unknown"
aliases:
  - "GHSA-w78c-w6vf-rw82"
  - "CVE-2026-22816"
order: 79738876
ghsa:
  id: "GHSA-w78c-w6vf-rw82"
  severity: "HIGH"
  published: "2026-11-23T15:33:34Z"
  modified: "2026-12-02T16:20:23Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.gradle:gradle-core"
  cwes:
    - "CWE-494"
    - "CWE-829"
---

# GHSA-w78c-w6vf-rw82: Gradle resolves dependencies from the next repository when a repository host is unknown

| Field | Value |
| --- | --- |
| Advisory | GHSA-w78c-w6vf-rw82 |
| Aliases | CVE-2026-22816 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:P/VC:H/VI:H/VA:N/SC:N/SI:H/SA:N` |
| Weaknesses | [CWE-494](https://cwe.mitre.org/data/definitions/494.html), [CWE-829](https://cwe.mitre.org/data/definitions/829.html) |
| Published | 2026-11-23T15:33:34Z |
| Modified | 2026-12-02T16:20:23Z |
| Reviewed by GitHub | 2026-11-23T15:33:34Z |
| Published by NVD | 2026-01-16T23:15:50Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.gradle:gradle-core` | introduced 0, fixed 8.14.4 |  |
| Maven | `org.gradle:gradle-core` | introduced 9.0.0, fixed 9.3.0 |  |

## Details

##### Impact

When resolving dependencies, Gradle searches repositories in declaration order. If it encounters connection errors, Gradle will disable the repository and fail dependency resolution. This is necessary for both reproducibility and security reasons to prevent dependencies from being resolved from other repositories without warning. 

In previous versions of Gradle, some exceptions were not treated as fatal errors and would not cause a repository to be disabled. If a build encountered one of these exceptions, Gradle would continue to the next repository in the list and potentially resolve dependencies from a different repository. 

###### Vulnerability caused by unresolvable host names

[`UnknownHostException`](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/net/UnknownHostException.html) are caused when a host name cannot be resolved to an IP address. This can be caused by DNS misconfiguration, host name typos or any problem that prevents host name resolution. 

If a Gradle build used an unresolvable host name, Gradle would continue to work as long as all dependencies could be resolved from another repository. An unresolvable host name could be caused by allowing a repository's domain name registration to lapse or typo-ing the real domain name. 

This behavior could allow an attacker to register a service under the host name used by the build and serve malicious artifacts. The attack requires the repository to be listed before others in the build configuration. 

##### Patches

Gradle has introduced a change in behavior in Gradle 9.3.0 and 8.14.4 to stop searching other repositories when encountering these errors. 

Upgrading to either version will protect you against the vulnerabilities described here.

##### Workarounds

If you are using strict [repository content filtering](https://docs.gradle.org/9.3.0/userguide/filtering_repository_content.html#header) and / or [dependency verification](https://docs.gradle.org/9.3.0/userguide/dependency_verification.html), your build is safe from the potential vulnerabilities described above.

If you cannot update to a newer Gradle version, configuring [dependency verification](https://docs.gradle.org/9.3.0/userguide/dependency_verification.html) is the best way to make sure your build resolves the dependencies you expect and nothing else.

You should also review which repositories your builds use to check for unused or outdated repository declarations.

## References

- WEB: <https://github.com/gradle/gradle/security/advisories/GHSA-w78c-w6vf-rw82>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-22816>
- WEB: <https://github.com/gradle/gradle/commit/4f2e3bbee4d0cee307dd97b684f11cfbe711b6f3>
- WEB: <https://github.com/gradle/gradle/commit/e5707d0d8fce3d768c9c489004700d78eab1773a>
- WEB: <https://docs.gradle.org/8.14.4/release-notes.html>
- WEB: <https://docs.gradle.org/9.3.0/release-notes.html>
- PACKAGE: <https://github.com/gradle/gradle>
- WEB: <https://github.com/gradle/gradle/releases/tag/v8.14.4>
- WEB: <https://github.com/gradle/gradle/releases/tag/v9.3.0>
