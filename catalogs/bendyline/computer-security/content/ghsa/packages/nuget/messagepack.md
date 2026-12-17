---
id: "ghsa-package-nuget-messagepack"
title: "MessagePack"
aliases:
  - "NuGet/MessagePack"
  - "MessagePack (NuGet)"
  - "pkg:nuget/MessagePack"
ghsaPackage:
  ecosystem: "NuGet"
  name: "MessagePack"
  advisories: 29
  moderate: 24
  high: 5
  latest: "2026-10-15"
---

# MessagePack

Security advisories reviewed by GitHub for the NuGet package MessagePack: 29 advisories (5 high, 24 moderate), most recently published 2026-10-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=NuGet&q=MessagePack>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qhrr-8q5h-9q3h](https://github.com/advisories/GHSA-qhrr-8q5h-9q3h) (CVE-2026-92707) | MODERATE | MessagePack: Nested arrays can blow past buffer length limits | introduced 0, fixed 2.5.303 | 2.5.303 | 2026-10-15 |
| [GHSA-qhrr-8q5h-9q3h](https://github.com/advisories/GHSA-qhrr-8q5h-9q3h) (CVE-2026-92707) | MODERATE | MessagePack: Nested arrays can blow past buffer length limits | introduced 3.0.0, fixed 3.1.9 | 3.1.9 | 2026-10-15 |
| [GHSA-qhmf-xw27-6rqr](https://github.com/advisories/GHSA-qhmf-xw27-6rqr) (CVE-2026-48517) | MODERATE | MessagePack-CSharp: Typeless deserialization type restrictions do not recurse into arrays or generic arguments | introduced 0, fixed 2.5.301 | 2.5.301 | 2026-06-25 |
| [GHSA-qhmf-xw27-6rqr](https://github.com/advisories/GHSA-qhmf-xw27-6rqr) (CVE-2026-48517) | MODERATE | MessagePack-CSharp: Typeless deserialization type restrictions do not recurse into arrays or generic arguments | introduced 3.0, fixed 3.1.7 | 3.1.7 | 2026-06-25 |
| [GHSA-q2h6-ghwm-5qm8](https://github.com/advisories/GHSA-q2h6-ghwm-5qm8) (CVE-2026-48516) | MODERATE | MessagePack-CSharp: InterfaceLookupFormatter bypasses collision-resistant comparer settings | introduced 0, fixed 2.5.301 | 2.5.301 | 2026-06-25 |
| [GHSA-q2h6-ghwm-5qm8](https://github.com/advisories/GHSA-q2h6-ghwm-5qm8) (CVE-2026-48516) | MODERATE | MessagePack-CSharp: InterfaceLookupFormatter bypasses collision-resistant comparer settings | introduced 3.0, fixed 3.1.7 | 3.1.7 | 2026-06-25 |
| [GHSA-cxmj-83gh-fp49](https://github.com/advisories/GHSA-cxmj-83gh-fp49) (CVE-2026-48515) | MODERATE | MessagePack-CSharp: Multi-dimensional array formatters allocate from unchecked dimensions | introduced 0, fixed 2.5.301 | 2.5.301 | 2026-06-25 |
| [GHSA-cxmj-83gh-fp49](https://github.com/advisories/GHSA-cxmj-83gh-fp49) (CVE-2026-48515) | MODERATE | MessagePack-CSharp: Multi-dimensional array formatters allocate from unchecked dimensions | introduced 3.0, fixed 3.1.7 | 3.1.7 | 2026-06-25 |
| [GHSA-w567-gjr2-hm5j](https://github.com/advisories/GHSA-w567-gjr2-hm5j) (CVE-2026-48514) | MODERATE | MessagePack-CSharp: Unity unsafe blit formatter allocates from unbounded byte length | introduced 0, fixed 2.5.301 | 2.5.301 | 2026-06-25 |
| [GHSA-w567-gjr2-hm5j](https://github.com/advisories/GHSA-w567-gjr2-hm5j) (CVE-2026-48514) | MODERATE | MessagePack-CSharp: Unity unsafe blit formatter allocates from unbounded byte length | introduced 3.0, fixed 3.1.7 | 3.1.7 | 2026-06-25 |
| [GHSA-wfr3-xj75-pfwh](https://github.com/advisories/GHSA-wfr3-xj75-pfwh) (CVE-2026-48513) | MODERATE | MessagePack-CSharp: DynamicUnionResolver-generated deserializers miss depth enforcement | introduced 0, fixed 2.5.301 | 2.5.301 | 2026-06-25 |
| [GHSA-wfr3-xj75-pfwh](https://github.com/advisories/GHSA-wfr3-xj75-pfwh) (CVE-2026-48513) | MODERATE | MessagePack-CSharp: DynamicUnionResolver-generated deserializers miss depth enforcement | introduced 3.0, fixed 3.1.7 | 3.1.7 | 2026-06-25 |
| [GHSA-cj9g-3mj2-g8vv](https://github.com/advisories/GHSA-cj9g-3mj2-g8vv) (CVE-2026-48512) | MODERATE | MessagePack-CSharp: JSON conversion APIs can recurse without consistent depth enforcement | introduced 0, fixed 2.5.301 | 2.5.301 | 2026-06-25 |
| [GHSA-cj9g-3mj2-g8vv](https://github.com/advisories/GHSA-cj9g-3mj2-g8vv) (CVE-2026-48512) | MODERATE | MessagePack-CSharp: JSON conversion APIs can recurse without consistent depth enforcement | introduced 3.0, fixed 3.1.7 | 3.1.7 | 2026-06-25 |
| [GHSA-2x83-8g95-xh59](https://github.com/advisories/GHSA-2x83-8g95-xh59) (CVE-2026-48511) | MODERATE | MessagePack-CSharp: ExpandoObject formatter can perform quadratic insertion work on untrusted maps | introduced 0, fixed 2.5.301 | 2.5.301 | 2026-06-25 |
| [GHSA-2x83-8g95-xh59](https://github.com/advisories/GHSA-2x83-8g95-xh59) (CVE-2026-48511) | MODERATE | MessagePack-CSharp: ExpandoObject formatter can perform quadratic insertion work on untrusted maps | introduced 3.0, fixed 3.1.7 | 3.1.7 | 2026-06-25 |
| [GHSA-v72x-2h86-7f8m](https://github.com/advisories/GHSA-v72x-2h86-7f8m) (CVE-2026-48510) | MODERATE | MessagePack-CSharp: LZ4 decompression allocates from unbounded declared output lengths | introduced 0, fixed 2.5.301 | 2.5.301 | 2026-06-25 |
| [GHSA-v72x-2h86-7f8m](https://github.com/advisories/GHSA-v72x-2h86-7f8m) (CVE-2026-48510) | MODERATE | MessagePack-CSharp: LZ4 decompression allocates from unbounded declared output lengths | introduced 3.0, fixed 3.1.7 | 3.1.7 | 2026-06-25 |
| [GHSA-2f33-pr97-265q](https://github.com/advisories/GHSA-2f33-pr97-265q) (CVE-2026-48509) | MODERATE | MessagePack-CSharp: ASP.NET Core MessagePackInputFormatter defaults to TrustedData for HTTP request bodies | introduced 0, fixed 2.5.301 | 2.5.301 | 2026-06-25 |
| [GHSA-2f33-pr97-265q](https://github.com/advisories/GHSA-2f33-pr97-265q) (CVE-2026-48509) | MODERATE | MessagePack-CSharp: ASP.NET Core MessagePackInputFormatter defaults to TrustedData for HTTP request bodies | introduced 3.0, fixed 3.1.7 | 3.1.7 | 2026-06-25 |
| [GHSA-vh6j-jc39-fggf](https://github.com/advisories/GHSA-vh6j-jc39-fggf) (CVE-2026-48506) | HIGH | MessagePack-CSharp: MessagePackReader.Skip can recurse without enforcing maximum object graph depth | introduced 0, fixed 2.5.301 | 2.5.301 | 2026-06-25 |
| [GHSA-vh6j-jc39-fggf](https://github.com/advisories/GHSA-vh6j-jc39-fggf) (CVE-2026-48506) | HIGH | MessagePack-CSharp: MessagePackReader.Skip can recurse without enforcing maximum object graph depth | introduced 3.0, fixed 3.1.7 | 3.1.7 | 2026-06-25 |
| [GHSA-382j-8mxh-c7x2](https://github.com/advisories/GHSA-382j-8mxh-c7x2) (CVE-2026-48502) | HIGH | MessagePack-CSharp: Denial of service vulnerabilities can swamp the CPU or crash the process with stack and heap overflows | introduced 3.0, fixed 3.1.7 | 3.1.7 | 2026-06-25 |
| [GHSA-hv8m-jj95-wg3x](https://github.com/advisories/GHSA-hv8m-jj95-wg3x) (CVE-2026-48109) | HIGH | MessagePack's LZ4 decompression may fail with AccessViolationException after dereferencing memory from bad input | introduced 0, fixed 2.5.301 | 2.5.301 | 2026-06-11 |
| [GHSA-hv8m-jj95-wg3x](https://github.com/advisories/GHSA-hv8m-jj95-wg3x) (CVE-2026-48109) | HIGH | MessagePack's LZ4 decompression may fail with AccessViolationException after dereferencing memory from bad input | introduced 3.0.214-rc.1, fixed 3.1.7 | 3.1.7 | 2026-06-11 |
| [GHSA-4qm4-8hg2-g2xm](https://github.com/advisories/GHSA-4qm4-8hg2-g2xm) (CVE-2024-48924) | MODERATE | MessagePack allows untrusted data to lead to DoS attack due to hash collisions and stack overflow | introduced 0, fixed 2.5.187 | 2.5.187 | 2024-10-17 |
| [GHSA-4qm4-8hg2-g2xm](https://github.com/advisories/GHSA-4qm4-8hg2-g2xm) (CVE-2024-48924) | MODERATE | MessagePack allows untrusted data to lead to DoS attack due to hash collisions and stack overflow | introduced 2.6.95-alpha, fixed 3.0.214-rc.1 | 3.0.214-rc.1 | 2024-10-17 |
| [GHSA-7q36-4xx7-xcxf](https://github.com/advisories/GHSA-7q36-4xx7-xcxf) (CVE-2020-5234) | MODERATE | Untrusted data can lead to DoS attack due to hash collisions and stack overflow in MessagePack | introduced 0, fixed 1.9.11 | 1.9.11 | 2020-01-31 |
| [GHSA-7q36-4xx7-xcxf](https://github.com/advisories/GHSA-7q36-4xx7-xcxf) (CVE-2020-5234) | MODERATE | Untrusted data can lead to DoS attack due to hash collisions and stack overflow in MessagePack | introduced 2.0.0, fixed 2.1.90 | 2.1.90 | 2020-01-31 |
