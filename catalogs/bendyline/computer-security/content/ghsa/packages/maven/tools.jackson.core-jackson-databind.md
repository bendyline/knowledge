---
id: "ghsa-package-maven-tools.jackson.core-jackson-databind"
title: "tools.jackson.core:jackson-databind"
aliases:
  - "Maven/tools.jackson.core:jackson-databind"
  - "tools.jackson.core:jackson-databind (Maven)"
  - "pkg:maven/tools.jackson.core/jackson-databind"
  - "jackson-databind"
ghsaPackage:
  ecosystem: "Maven"
  name: "tools.jackson.core:jackson-databind"
  advisories: 22
  high: 8
  moderate: 14
  latest: "2026-09-30"
---

# tools.jackson.core\:jackson-databind

Security advisories reviewed by GitHub for the Maven package tools.jackson.core\:jackson-databind: 22 advisories (8 high, 14 moderate), most recently published 2026-09-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=tools.jackson.core%3Ajackson-databind>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-cxp5-3px4-pw24](https://github.com/advisories/GHSA-cxp5-3px4-pw24) (CVE-2026-91777) | HIGH | jackson-databind quadratic forward-reference completion | introduced 3.0.0, fixed 3.1.7 | 3.1.7 | 2026-09-30 |
| [GHSA-cxp5-3px4-pw24](https://github.com/advisories/GHSA-cxp5-3px4-pw24) (CVE-2026-91777) | HIGH | jackson-databind quadratic forward-reference completion | introduced 3.2.0, fixed 3.2.3 | 3.2.3 | 2026-09-30 |
| [GHSA-wv8q-qhhj-9h54](https://github.com/advisories/GHSA-wv8q-qhhj-9h54) (CVE-2026-91776) | HIGH | jackson-databind retains every unknown raw type ID | introduced 3.0.0, fixed 3.1.7 | 3.1.7 | 2026-09-30 |
| [GHSA-wv8q-qhhj-9h54](https://github.com/advisories/GHSA-wv8q-qhhj-9h54) (CVE-2026-91776) | HIGH | jackson-databind retains every unknown raw type ID | introduced 3.2.0, fixed 3.2.3 | 3.2.3 | 2026-09-30 |
| [GHSA-gx83-3vf8-gh7j](https://github.com/advisories/GHSA-gx83-3vf8-gh7j) (CVE-2026-83557) | MODERATE | jackson-databind: Comparable missing from DefaultBaseTypeLimitingValidator's unsafe base types (incomplete PolymorphicTypeValidator denylist) | introduced 3.0.0, fixed 3.1.6 | 3.1.6 | 2026-09-28 |
| [GHSA-gx83-3vf8-gh7j](https://github.com/advisories/GHSA-gx83-3vf8-gh7j) (CVE-2026-83557) | MODERATE | jackson-databind: Comparable missing from DefaultBaseTypeLimitingValidator's unsafe base types (incomplete PolymorphicTypeValidator denylist) | introduced 3.2.0, fixed 3.2.2 | 3.2.2 | 2026-09-28 |
| [GHSA-q4xh-88c3-wmh7](https://github.com/advisories/GHSA-q4xh-88c3-wmh7) (CVE-2026-68497) | HIGH | jackson-databind: Duration XMLGregorianCalendar Unbounded Number Parse DoS | introduced 3.2.0, fixed 3.2.2 | 3.2.2 | 2026-09-28 |
| [GHSA-q4xh-88c3-wmh7](https://github.com/advisories/GHSA-q4xh-88c3-wmh7) (CVE-2026-68497) | HIGH | jackson-databind: Duration XMLGregorianCalendar Unbounded Number Parse DoS | introduced 3.0.0, fixed 3.1.6 | 3.1.6 | 2026-09-28 |
| [GHSA-wjgm-6hv5-3cvf](https://github.com/advisories/GHSA-wjgm-6hv5-3cvf) (CVE-2026-19032) | MODERATE | jackson-databind: Path Deserialization Missing Scheme Allowlist for FileSystemProvider Resolution | introduced 3.0.0, fixed 3.1.6 | 3.1.6 | 2026-09-28 |
| [GHSA-wjgm-6hv5-3cvf](https://github.com/advisories/GHSA-wjgm-6hv5-3cvf) (CVE-2026-19032) | MODERATE | jackson-databind: Path Deserialization Missing Scheme Allowlist for FileSystemProvider Resolution | introduced 3.2.0, fixed 3.2.2 | 3.2.2 | 2026-09-28 |
| [GHSA-vvgp-rfg2-7rr6](https://github.com/advisories/GHSA-vvgp-rfg2-7rr6) (CVE-2026-77310) | MODERATE | jackson-databind: Incomplete fix for CVE-2026-54514: eager DNS resolution (SSRF) still present in InetAddress deserialization | introduced 3.0.0, fixed 3.1.5 | 3.1.5 | 2026-09-28 |
| [GHSA-vvgp-rfg2-7rr6](https://github.com/advisories/GHSA-vvgp-rfg2-7rr6) (CVE-2026-77310) | MODERATE | jackson-databind: Incomplete fix for CVE-2026-54514: eager DNS resolution (SSRF) still present in InetAddress deserialization | introduced 3.2.0, fixed 3.2.1 | 3.2.1 | 2026-09-28 |
| [GHSA-5gvw-p9qm-jgwh](https://github.com/advisories/GHSA-5gvw-p9qm-jgwh) (CVE-2026-59889) | MODERATE | jackson-databind: @JsonView bypassed for @JsonUnwrapped container properties on deserialization | introduced 3.0.0, fixed 3.1.5 | 3.1.5 | 2026-07-21 |
| [GHSA-5gvw-p9qm-jgwh](https://github.com/advisories/GHSA-5gvw-p9qm-jgwh) (CVE-2026-59889) | MODERATE | jackson-databind: @JsonView bypassed for @JsonUnwrapped container properties on deserialization | introduced 3.2.0, fixed 3.2.1 | 3.2.1 | 2026-07-21 |
| [GHSA-3pjw-73gf-8qr5](https://github.com/advisories/GHSA-3pjw-73gf-8qr5) (CVE-2026-59888) | MODERATE | jackson-databind: @JsonIgnore on a Record property is bypassed with a PropertyNamingStrategy | introduced 3.0.0, fixed 3.1.4 | 3.1.4 | 2026-07-21 |
| [GHSA-5hh8-q8hv-fr38](https://github.com/advisories/GHSA-5hh8-q8hv-fr38) (CVE-2026-54517) | MODERATE | jackson-databind has @JsonView bypass for setterless creator properties | introduced 3.0.0, fixed 3.1.4 | 3.1.4 | 2026-06-23 |
| [GHSA-9fxm-vc8v-hj55](https://github.com/advisories/GHSA-9fxm-vc8v-hj55) (CVE-2026-54516) | MODERATE | jackson-databind's renamed @JsonIgnore'd setters can deserialize via private fields | introduced 3.0.0, fixed 3.1.4 | 3.1.4 | 2026-06-23 |
| [GHSA-5jmj-h7xm-6q6v](https://github.com/advisories/GHSA-5jmj-h7xm-6q6v) (CVE-2026-54515) | MODERATE | jackson-databind has case-insensitive deserialization bypasses per-property @JsonIgnoreProperties | introduced 3.1.0, fixed 3.1.4 | 3.1.4 | 2026-06-23 |
| [GHSA-hgj6-7826-r7m5](https://github.com/advisories/GHSA-hgj6-7826-r7m5) (CVE-2026-54514) | MODERATE | jackson-databind: InetSocketAddress deserialization triggers eager DNS resolution (SSRF) | introduced 3.0.0, fixed 3.1.4 | 3.1.4 | 2026-06-23 |
| [GHSA-rmj7-2vxq-3g9f](https://github.com/advisories/GHSA-rmj7-2vxq-3g9f) (CVE-2026-54513) | HIGH | jackson-databind has an array subtype allowlist bypass in BasicPolymorphicTypeValidator (allowIfSubTypeIsArray) | introduced 3.0.0, fixed 3.1.4 | 3.1.4 | 2026-06-23 |
| [GHSA-j3rv-43j4-c7qm](https://github.com/advisories/GHSA-j3rv-43j4-c7qm) (CVE-2026-54512) | HIGH | jackson-databind has a PolymorphicTypeValidator bypass via generic type parameters that allows arbitrary class instantiation | introduced 3.0.0, fixed 3.1.4 | 3.1.4 | 2026-06-23 |
| [GHSA-rcqc-6cw3-h962](https://github.com/advisories/GHSA-rcqc-6cw3-h962) (CVE-2026-54518) | MODERATE | jackson-databind has a @JsonView bypass for unwrapped creator parameters | introduced 3.0.0, fixed 3.1.4 | 3.1.4 | 2026-06-23 |
