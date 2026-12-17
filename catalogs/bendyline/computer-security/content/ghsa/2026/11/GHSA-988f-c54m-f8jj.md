---
id: "ghsa-988f-c54m-f8jj"
title: "GHSA-988f-c54m-f8jj: Apache Axis 1.x: Unauthenticated SOAP faults can trigger remote code execution"
aliases:
  - "GHSA-988f-c54m-f8jj"
  - "CVE-2026-90436"
order: 79738893
ghsa:
  id: "GHSA-988f-c54m-f8jj"
  severity: "CRITICAL"
  published: "2026-11-06T18:35:15Z"
  modified: "2026-12-16T19:37:57Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.axis:axis"
    - "axis:axis"
  cwes:
    - "CWE-470"
---

# GHSA-988f-c54m-f8jj: Apache Axis 1.x: Unauthenticated SOAP faults can trigger remote code execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-988f-c54m-f8jj |
| Aliases | CVE-2026-90436 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-470](https://cwe.mitre.org/data/definitions/470.html) |
| Published | 2026-11-06T18:35:15Z |
| Modified | 2026-12-16T19:37:57Z |
| Reviewed by GitHub | 2026-12-16T19:37:56Z |
| Published by NVD | 2026-11-06T16:18:59Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Known exploitation

CVE-2026-90436 is in the CISA Known Exploited Vulnerabilities catalog: [KEV entry](../../../kev/2026/CVE-2026-90436.md)

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.apache.axis:axis` | introduced 1.0, last_affected 1.4 |  |
| Maven | `axis:axis` | introduced 1.0, last_affected 1.4 |  |

## Details

** UNSUPPORTED WHEN ASSIGNED ** Deserialization of an inbound SOAP fault in Apache Axis 1.x allows unauthenticated remote class instantiation. When a SOAP <Fault> carries a <detail><exceptionName> element, Axis loads the named class and, if a String <data> element is also present, instantiates it through its String constructor before checking that it is an AxisFault. Loading alone runs the class's static initializer. With a suitable class on the application's classpath this leads to remote code execution. The fault is parsed while the engine resolves the target service, before any per-service handler chain runs, so authentication handlers configured on a service do not protect against it. This affects all Apache Axis 1.x versions through 1.4.

As Axis 1 has been EOL we recommend you migrate to a different SOAP engine, such as Apache Axis 2/Java. Alternatively you could use a build of Axis with the patch from https://github.com/apache/axis-axis1-java/commit/41f3b4e8d04e310ca81f86b92630ab2c11d608bd applied. The Apache Axis project does not expect to create an Axis 1.x release fixing this problem.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-90436>
- WEB: <https://github.com/apache/axis-axis1-java/commit/41f3b4e8d04e310ca81f86b92630ab2c11d608bd>
- PACKAGE: <https://github.com/apache/axis-axis1-java>
- WEB: <https://lists.apache.org/thread.html/8slf0j9gz35z56t0glt5h0ncwlbn4bdz>
- WEB: <https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-90436>
- WEB: <http://www.openwall.com/lists/oss-security/2026/11/06/12>
