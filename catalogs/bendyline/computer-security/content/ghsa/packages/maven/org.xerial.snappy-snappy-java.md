---
id: "ghsa-package-maven-org.xerial.snappy-snappy-java"
title: "org.xerial.snappy:snappy-java"
aliases:
  - "Maven/org.xerial.snappy:snappy-java"
  - "org.xerial.snappy:snappy-java (Maven)"
  - "pkg:maven/org.xerial.snappy/snappy-java"
  - "snappy-java"
ghsaPackage:
  ecosystem: "Maven"
  name: "org.xerial.snappy:snappy-java"
  advisories: 10
  high: 6
  moderate: 4
  latest: "2026-10-27"
---

# org.xerial.snappy\:snappy-java

Security advisories reviewed by GitHub for the Maven package org.xerial.snappy\:snappy-java: 10 advisories (6 high, 4 moderate), most recently published 2026-10-27. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=org.xerial.snappy%3Asnappy-java>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gwq9-9ffj-mvrv](../../2026/10/GHSA-gwq9-9ffj-mvrv.md) (CVE-2026-93451) | HIGH | snappy-java: Heap buffer overflow in Snappy.uncompress\*Array typed-array methods | introduced 0, fixed 1.1.10.9 | 1.1.10.9 | 2026-10-27 |
| [GHSA-xqrx-qh46-34m7](https://github.com/advisories/GHSA-xqrx-qh46-34m7) (CVE-2026-116590) | MODERATE | snappy-java: JVM crash from unchecked ranges in Snappy.arrayCopy and SnappyOutputStream.rawWrite | introduced 0, fixed 1.1.10.9 | 1.1.10.9 | 2026-10-27 |
| [GHSA-q233-g92q-qxp6](../../2026/10/GHSA-q233-g92q-qxp6.md) (CVE-2026-108106) | HIGH | snappy-java: Unbounded memory allocation from attacker-declared uncompressed lengtha | introduced 0, fixed 1.1.10.9 | 1.1.10.9 | 2026-10-27 |
| [GHSA-94x4-5g3f-jjxp](../../2026/10/GHSA-94x4-5g3f-jjxp.md) (withdrawn) | HIGH | Duplicate Advisory: snappy-java: Unbounded memory allocation from attacker-declared uncompressed lengtha | introduced 0 |  | 2026-10-09 |
| [GHSA-pm27-vjq7-f5fv](https://github.com/advisories/GHSA-pm27-vjq7-f5fv) (CVE-2026-93452) | HIGH | snappy-java Snappy.compress can write beyond the destination buffer | introduced 0, fixed 1.1.10.9 | 1.1.10.9 | 2026-09-18 |
| [GHSA-wm36-87w8-wg22](https://github.com/advisories/GHSA-wm36-87w8-wg22) (withdrawn) | MODERATE | Duplicate Advisory: snappy-java: Heap buffer overflow in Snappy.uncompress\*Array typed-array methods | introduced 0, last_affected 1.1.10.8 |  | 2026-09-18 |
| [GHSA-55g7-9cwv-5qfv](https://github.com/advisories/GHSA-55g7-9cwv-5qfv) (CVE-2023-43642) | HIGH | snappy-java's missing upper bound check on chunk length can lead to Denial of Service (DoS) impact | introduced 0, fixed 1.1.10.4 | 1.1.10.4 | 2023-09-25 |
| [GHSA-qcwq-55hx-v3vh](https://github.com/advisories/GHSA-qcwq-55hx-v3vh) (CVE-2023-34455) | HIGH | snappy-java's unchecked chunk length leads to DoS | introduced 0, fixed 1.1.10.1 | 1.1.10.1 | 2023-06-15 |
| [GHSA-fjpj-2g6w-x25r](https://github.com/advisories/GHSA-fjpj-2g6w-x25r) (CVE-2023-34454) | MODERATE | snappy-java's Integer Overflow vulnerability in compress leads to DoS | introduced 0, fixed 1.1.10.1 | 1.1.10.1 | 2023-06-15 |
| [GHSA-pqr6-cmr2-h8hf](https://github.com/advisories/GHSA-pqr6-cmr2-h8hf) (CVE-2023-34453) | MODERATE | snappy-java's Integer Overflow vulnerability in shuffle leads to DoS | introduced 0, fixed 1.1.10.1 | 1.1.10.1 | 2023-06-15 |
