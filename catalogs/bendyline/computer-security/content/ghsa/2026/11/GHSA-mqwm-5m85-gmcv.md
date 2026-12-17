---
id: "ghsa-mqwm-5m85-gmcv"
title: "GHSA-mqwm-5m85-gmcv: Gradle resolves dependencies from the next repository when a repository does not answer"
aliases:
  - "GHSA-mqwm-5m85-gmcv"
  - "CVE-2026-22865"
order: 79738876
ghsa:
  id: "GHSA-mqwm-5m85-gmcv"
  severity: "HIGH"
  published: "2026-11-23T15:41:57Z"
  modified: "2026-12-02T16:21:01Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.gradle:gradle-core"
  cwes:
    - "CWE-494"
    - "CWE-829"
---

# GHSA-mqwm-5m85-gmcv: Gradle resolves dependencies from the next repository when a repository does not answer

| Field | Value |
| --- | --- |
| Advisory | GHSA-mqwm-5m85-gmcv |
| Aliases | CVE-2026-22865 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:P/VC:H/VI:H/VA:N/SC:N/SI:H/SA:N` |
| Weaknesses | [CWE-494](https://cwe.mitre.org/data/definitions/494.html), [CWE-829](https://cwe.mitre.org/data/definitions/829.html) |
| Published | 2026-11-23T15:41:57Z |
| Modified | 2026-12-02T16:21:01Z |
| Reviewed by GitHub | 2026-11-23T15:41:57Z |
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

###### Vulnerability caused by continuing after max retries on transient errors

An exception like [`NoHttpResponseException`](https://hc.apache.org/httpclient-legacy/exception-handling.html#org_apache_commons_httpclient_NoHttpResponseException) can indicate transient errors. If the errors persist after a maximum number of retries, Gradle would continue to the next repository. 

This behavior could allow an attacker to disrupt the service of a repository and leverage another repository to serve malicious artifacts. This attack requires the attacker to have control over a repository after the disrupted repository.

##### Patches

Gradle has introduced a change in behavior in Gradle 9.3.0 and 8.14.4 to stop searching other repositories when encountering these errors. 

Upgrading to either version will protect you against the vulnerabilities described here.

##### Workarounds

If you are using strict [repository content filtering](https://docs.gradle.org/9.3.0/userguide/filtering_repository_content.html#header) and / or [dependency verification](https://docs.gradle.org/9.3.0/userguide/dependency_verification.html), your build is safe from the potential vulnerabilities described above.

If you cannot update to a newer Gradle version, configuring [dependency verification](https://docs.gradle.org/9.3.0/userguide/dependency_verification.html) is the best way to make sure your build resolves the dependencies you expect and nothing else.

You should also review which repositories your builds use to check for unused or outdated repository declarations. 

##### References
* [Security feature of failing fast on bad repos does not seem to be implemented](https://github.com/gradle/gradle/issues/35927)
* [Repository disabling](https://docs.gradle.org/current/userguide/graph_resolution.html#sec:repository-disabling)
* [Advisory about repositories with unknown host](https://github.com/gradle/gradle/security/advisories/GHSA-w78c-w6vf-rw82) 

More about this type of vulnerabilities:

* https://cwe.mitre.org/data/definitions/494.html
* https://cwe.mitre.org/data/definitions/829.html

## References

- WEB: <https://github.com/gradle/gradle/security/advisories/GHSA-mqwm-5m85-gmcv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-22865>
- WEB: <https://github.com/gradle/gradle/commit/d38bfc0f1d4dabd38b305a67489bb8a6645138a1>
- WEB: <https://github.com/gradle/gradle/commit/fa96c8bc7f7741e5dfa1da002c559afca3fa1fc1>
- WEB: <https://docs.gradle.org/8.14.4/release-notes.html>
- WEB: <https://docs.gradle.org/9.3.0/release-notes.html>
- PACKAGE: <https://github.com/gradle/gradle>
- WEB: <https://github.com/gradle/gradle/releases/tag/v8.14.4>
- WEB: <https://github.com/gradle/gradle/releases/tag/v9.3.0>
