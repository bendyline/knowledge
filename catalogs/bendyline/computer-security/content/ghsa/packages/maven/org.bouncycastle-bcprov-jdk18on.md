---
id: "ghsa-package-maven-org.bouncycastle-bcprov-jdk18on"
title: "org.bouncycastle:bcprov-jdk18on"
aliases:
  - "Maven/org.bouncycastle:bcprov-jdk18on"
  - "org.bouncycastle:bcprov-jdk18on (Maven)"
  - "pkg:maven/org.bouncycastle/bcprov-jdk18on"
  - "bcprov-jdk18on"
ghsaPackage:
  ecosystem: "Maven"
  name: "org.bouncycastle:bcprov-jdk18on"
  advisories: 19
  high: 5
  critical: 4
  moderate: 10
  latest: "2026-08-03"
---

# org.bouncycastle\:bcprov-jdk18on

Security advisories reviewed by GitHub for the Maven package org.bouncycastle\:bcprov-jdk18on: 19 advisories (4 critical, 5 high, 10 moderate), most recently published 2026-08-03. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=org.bouncycastle%3Abcprov-jdk18on>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-cggx-vw4r-j93f](https://github.com/advisories/GHSA-cggx-vw4r-j93f) (CVE-2026-12860) | HIGH | Bouncy Castle Java RSA PKCS#1 verification skips final hash bytes for NULL-omitted DigestInfo | introduced 0, fixed 1.85 | 1.85 | 2026-08-03 |
| [GHSA-qp49-qgx5-5m26](https://github.com/advisories/GHSA-qp49-qgx5-5m26) (CVE-2026-13506) | HIGH | Bouncy Castle: Lazy ASN.1 sequence forcing resets nesting-depth guard | introduced 0, fixed 1.85 | 1.85 | 2026-08-03 |
| [GHSA-9pwp-9qqc-pr26](https://github.com/advisories/GHSA-9pwp-9qqc-pr26) (CVE-2026-8763) | CRITICAL | Bouncy Castle: Name Constraints bypass via trailing dot in rfc822Name and URI | introduced 0, fixed 1.85 | 1.85 | 2026-08-03 |
| [GHSA-574f-3g2m-x479](https://github.com/advisories/GHSA-574f-3g2m-x479) (CVE-2025-14813) | CRITICAL | Bouncy Castle for Java GOST 28147 CTR mode reuses keystream after 255 blocks | introduced 1.59, fixed 1.80.2 | 1.80.2 | 2026-04-17 |
| [GHSA-574f-3g2m-x479](https://github.com/advisories/GHSA-574f-3g2m-x479) (CVE-2025-14813) | CRITICAL | Bouncy Castle for Java GOST 28147 CTR mode reuses keystream after 255 blocks | introduced 1.81.0, fixed 1.81.1; versions 1.81.0 | 1.81.1 | 2026-04-17 |
| [GHSA-574f-3g2m-x479](https://github.com/advisories/GHSA-574f-3g2m-x479) (CVE-2025-14813) | CRITICAL | Bouncy Castle for Java GOST 28147 CTR mode reuses keystream after 255 blocks | introduced 1.82, fixed 1.84 | 1.84 | 2026-04-17 |
| [GHSA-c3fc-8qff-9hwx](https://github.com/advisories/GHSA-c3fc-8qff-9hwx) (CVE-2026-0636) | MODERATE | Bouncy Castle has an LDAP injection | introduced 1.74, fixed 1.80.2 | 1.80.2 | 2026-04-17 |
| [GHSA-c3fc-8qff-9hwx](https://github.com/advisories/GHSA-c3fc-8qff-9hwx) (CVE-2026-0636) | MODERATE | Bouncy Castle has an LDAP injection | introduced 1.81, fixed 1.81.1 | 1.81.1 | 2026-04-17 |
| [GHSA-c3fc-8qff-9hwx](https://github.com/advisories/GHSA-c3fc-8qff-9hwx) (CVE-2026-0636) | MODERATE | Bouncy Castle has an LDAP injection | introduced 1.82, fixed 1.84 | 1.84 | 2026-04-17 |
| [GHSA-p93r-85wp-75v3](https://github.com/advisories/GHSA-p93r-85wp-75v3) (CVE-2026-5598) | HIGH | Bouncy Castle Has Covert Timing Channel Vulnerability | introduced 1.82, fixed 1.84 | 1.84 | 2026-04-17 |
| [GHSA-p93r-85wp-75v3](https://github.com/advisories/GHSA-p93r-85wp-75v3) (CVE-2026-5598) | HIGH | Bouncy Castle Has Covert Timing Channel Vulnerability | introduced 1.81, fixed 1.84 | 1.84 | 2026-04-17 |
| [GHSA-p93r-85wp-75v3](https://github.com/advisories/GHSA-p93r-85wp-75v3) (CVE-2026-5598) | HIGH | Bouncy Castle Has Covert Timing Channel Vulnerability | introduced 1.71, fixed 1.80.2 | 1.80.2 | 2026-04-17 |
| [GHSA-67mf-3cr5-8w23](https://github.com/advisories/GHSA-67mf-3cr5-8w23) (CVE-2025-8885) | MODERATE | Bouncy Castle for Java on All (API modules) allows Excessive Allocation | introduced 1.0, fixed 1.78 | 1.78 | 2025-08-12 |
| [GHSA-8xfc-gm6g-vgpv](https://github.com/advisories/GHSA-8xfc-gm6g-vgpv) (CVE-2024-29857) | MODERATE | Bouncy Castle certificate parsing issues cause high CPU usage during parameter evaluation. | introduced 0, fixed 1.78 | 1.78 | 2024-05-14 |
| [GHSA-m44j-cfrm-g8qc](https://github.com/advisories/GHSA-m44j-cfrm-g8qc) (CVE-2024-30172) | MODERATE | Bouncy Castle crafted signature and public key can be used to trigger an infinite loop | introduced 1.73, fixed 1.78 | 1.78 | 2024-05-14 |
| [GHSA-v435-xc8x-wvr9](https://github.com/advisories/GHSA-v435-xc8x-wvr9) (CVE-2024-30171) | MODERATE | Bouncy Castle affected by timing side-channel for RSA key exchange ("The Marvin Attack") | introduced 0, fixed 1.78 | 1.78 | 2024-05-14 |
| [GHSA-4h8f-2wvx-gg5w](https://github.com/advisories/GHSA-4h8f-2wvx-gg5w) (CVE-2024-34447) | MODERATE | Bouncy Castle Java Cryptography API vulnerable to DNS poisoning | introduced 1.61, fixed 1.78 | 1.78 | 2024-05-03 |
| [GHSA-wjxj-5m7g-mg7q](https://github.com/advisories/GHSA-wjxj-5m7g-mg7q) (CVE-2023-33202) | MODERATE | Bouncy Castle Denial of Service (DoS) | introduced 0, fixed 1.73 | 1.73 | 2023-11-23 |
| [GHSA-hr8g-6v94-x4m9](https://github.com/advisories/GHSA-hr8g-6v94-x4m9) (CVE-2023-33201) | MODERATE | Bouncy Castle For Java LDAP injection vulnerability | introduced 0, fixed 1.74 | 1.74 | 2023-07-05 |
