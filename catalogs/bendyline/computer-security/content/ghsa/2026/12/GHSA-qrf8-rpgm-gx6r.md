---
id: "ghsa-qrf8-rpgm-gx6r"
title: "GHSA-qrf8-rpgm-gx6r: Spring Boot request matchers may allow authorization bypass through trailing-slash path normalization"
aliases:
  - "GHSA-qrf8-rpgm-gx6r"
  - "CVE-2026-59414"
order: 79738797
ghsa:
  id: "GHSA-qrf8-rpgm-gx6r"
  severity: "CRITICAL"
  published: "2026-12-02T09:30:34Z"
  modified: "2026-12-22T22:52:44Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.springframework.boot:spring-boot-security"
    - "org.springframework.boot:spring-boot-actuator-autoconfigure"
    - "org.springframework.boot:spring-boot-autoconfigure"
  cwes:
    - "CWE-22"
---

# GHSA-qrf8-rpgm-gx6r: Spring Boot request matchers may allow authorization bypass through trailing-slash path normalization

| Field | Value |
| --- | --- |
| Advisory | GHSA-qrf8-rpgm-gx6r |
| Aliases | CVE-2026-59414 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-12-02T09:30:34Z |
| Modified | 2026-12-22T22:52:44Z |
| Reviewed by GitHub | 2026-12-22T22:52:42Z |
| Published by NVD | 2026-12-02T08:17:45Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.springframework.boot:spring-boot-security` | introduced 4.0.0, fixed 4.0.10 |  |
| Maven | `org.springframework.boot:spring-boot-security` | introduced 4.1.0, fixed 4.1.3 |  |
| Maven | `org.springframework.boot:spring-boot-actuator-autoconfigure` | introduced 0, last_affected 2.7.18 |  |
| Maven | `org.springframework.boot:spring-boot-actuator-autoconfigure` | introduced 3.0.0, last_affected 3.4.13 |  |
| Maven | `org.springframework.boot:spring-boot-actuator-autoconfigure` | introduced 3.5.0, last_affected 3.5.16 |  |
| Maven | `org.springframework.boot:spring-boot-autoconfigure` | introduced 0, last_affected 2.7.18 |  |
| Maven | `org.springframework.boot:spring-boot-autoconfigure` | introduced 3.0.0, last_affected 3.4.13 |  |
| Maven | `org.springframework.boot:spring-boot-autoconfigure` | introduced 3.5.0, last_affected 3.5.16 |  |

## Details

Request matchers created by EndpointRequest and PathRequest may not correctly handle paths with trailing slashes.
This may prevent security matching rules from having the intended effect and leave a path unintentionally unsecured.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-59414>
- WEB: <https://github.com/spring-projects/spring-boot/commit/7681ebe18ace1334adc395d802beed7681237b39>
- WEB: <https://github.com/spring-projects/spring-boot/commit/a540dafae61eeb1312d7b9baa985be6cbc6914ff>
- PACKAGE: <https://github.com/spring-projects/spring-boot>
- WEB: <https://github.com/spring-projects/spring-boot/releases/tag/v4.0.10>
- WEB: <https://github.com/spring-projects/spring-boot/releases/tag/v4.1.3>
- WEB: <https://spring.io/security/cve-2026-59414>
