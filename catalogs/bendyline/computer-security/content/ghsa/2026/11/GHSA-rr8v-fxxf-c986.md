---
id: "ghsa-rr8v-fxxf-c986"
title: "GHSA-rr8v-fxxf-c986: Gradle Shadow: Zip Slip path traversal in ShadowCopyAction — no independent entry-name sanitization"
aliases:
  - "GHSA-rr8v-fxxf-c986"
  - "CVE-2026-75598"
order: 79738890
ghsa:
  id: "GHSA-rr8v-fxxf-c986"
  severity: "HIGH"
  published: "2026-11-09T21:48:13Z"
  modified: "2026-11-09T21:48:13Z"
  ecosystems:
    - "Maven"
  packages:
    - "com.gradleup.shadow:com.gradleup.shadow.gradle.plugin"
  cwes:
    - "CWE-22"
---

# GHSA-rr8v-fxxf-c986: Gradle Shadow: Zip Slip path traversal in ShadowCopyAction — no independent entry-name sanitization

| Field | Value |
| --- | --- |
| Advisory | GHSA-rr8v-fxxf-c986 |
| Aliases | CVE-2026-75598 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:N/I:H/A:H` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-11-09T21:48:13Z |
| Modified | 2026-11-09T21:48:13Z |
| Reviewed by GitHub | 2026-11-09T21:48:13Z |
| Published by NVD | 2026-11-06T18:18:18Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `com.gradleup.shadow:com.gradleup.shadow.gradle.plugin` | introduced 0, fixed 9.6.0 |  |

## Details

##### Summary
ShadowCopyAction in the Shadow plugin does not validate or sanitize ZIP entry names before writing them to the output fat JAR. A malicious upstream dependency containing path traversal sequences (e.g. `../../../../tmp/pwned.txt`) in entry names will have those entries reproduced verbatim in the output shadow JAR.

##### Details
The vulnerability exists because Shadow relies entirely on Gradle's ZipFileTree for entry sanitization rather than implementing its own path validation. This means:

1. Users on Gradle < 7.6.2 / 8.x < 8.2.0 are directly exploitable
2. The produced shadow JAR becomes a Zip Slip weapon against any 
downstream consumer using unprotected extraction (raw ZipInputStream, 
older CI tooling, custom Java unpackers)
3. If Shadow ever uses a non-ZipFileTree code path, protection 
disappears silently

Affected file: `src/main/kotlin/com/github/jengelman/gradle/plugins/shadow/internal/ShadowCopyAction.kt`

##### PoC
1. Create a malicious JAR with path traversal entry:
```python
import zipfile
with zipfile.ZipFile('evil.jar', 'w') as zf:
    zf.writestr('../../../../tmp/zipslip_proof.txt', 'pwned')
```
2. Add as dependency in a shadow project
3. Run `gradle shadowJar`
4. Run `unzip -l build/libs/*.jar | grep "\.\."`
5. Traversal entry survives in output JAR

##### Impact
Any tool extracting the shadow JAR with unprotected extraction is subject to arbitrary file overwrite. Users on older Gradle versions  are directly vulnerable at build time.

## References

- WEB: <https://github.com/GradleUp/shadow/security/advisories/GHSA-rr8v-fxxf-c986>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-75598>
- WEB: <https://github.com/GradleUp/shadow/commit/0c2744fcc050e34a084f5131d5e167b13c342bfd>
- PACKAGE: <https://github.com/GradleUp/shadow>
- WEB: <https://github.com/GradleUp/shadow/releases/tag/9.6.0>
