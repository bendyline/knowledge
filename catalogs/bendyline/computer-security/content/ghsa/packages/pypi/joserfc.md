---
id: "ghsa-package-pypi-joserfc"
title: "joserfc"
aliases:
  - "PyPI/joserfc"
  - "joserfc (PyPI)"
  - "pkg:pypi/joserfc"
ghsaPackage:
  ecosystem: "PyPI"
  name: "joserfc"
  advisories: 7
  moderate: 2
  high: 3
  critical: 2
  latest: "2026-10-30"
---

# joserfc

Security advisories reviewed by GitHub for the PyPI package joserfc: 7 advisories (2 critical, 3 high, 2 moderate), most recently published 2026-10-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=joserfc>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-9pg5-8c7x-5hfx](https://github.com/advisories/GHSA-9pg5-8c7x-5hfx) (CVE-2026-119284) | MODERATE | joserfc: Compact JWS size guard allocates attacker-controlled segments before rejection | introduced 0, fixed 1.7.6 | 1.7.6 | 2026-10-30 |
| [GHSA-jpxq-7h8p-2q76](../../2026/10/GHSA-jpxq-7h8p-2q76.md) (CVE-2026-119283) | HIGH | joserfc: Unbounded JWE General JSON \`recipients\` Array Leads to CPU Exhaustion (DoS) via Repeated RSA Private-Key Decryption | introduced 0, fixed 1.7.5 | 1.7.5 | 2026-10-30 |
| [GHSA-gg9x-qcx2-xmrh](https://github.com/advisories/GHSA-gg9x-qcx2-xmrh) (CVE-2026-49852) | HIGH | joserfc: HS256/HS384/HS512 verify accepts empty/nil HMAC key (cross-language sibling of CVE-2026-45363) | introduced 0, fixed 1.6.8 | 1.6.8 | 2026-07-02 |
| [GHSA-wphv-vfrh-23q5](https://github.com/advisories/GHSA-wphv-vfrh-23q5) (CVE-2026-48990) | MODERATE | joserfc: b64=false RFC7797 JWS payloads bypass JWSRegistry payload-size limits during deserialization | introduced 1.3.4, fixed 1.6.7 | 1.6.7 | 2026-06-26 |
| [GHSA-w5r5-m38g-f9f9](https://github.com/advisories/GHSA-w5r5-m38g-f9f9) (CVE-2026-27932) | HIGH | joserfc's PBES2 p2c Unbounded Iteration Count enables Denial of Service (DoS) | introduced 0, fixed 1.6.3 | 1.6.3 | 2026-03-02 |
| [GHSA-frfh-8v73-gjg4](https://github.com/advisories/GHSA-frfh-8v73-gjg4) (CVE-2025-65015) | CRITICAL | joserfc has Possible Uncontrolled Resource Consumption Vulnerability Triggered by Logging Arbitrarily Large JWT Token Payloads | introduced 1.3.3, fixed 1.3.5 | 1.3.5 | 2025-11-18 |
| [GHSA-frfh-8v73-gjg4](https://github.com/advisories/GHSA-frfh-8v73-gjg4) (CVE-2025-65015) | CRITICAL | joserfc has Possible Uncontrolled Resource Consumption Vulnerability Triggered by Logging Arbitrarily Large JWT Token Payloads | introduced 1.4.0, fixed 1.4.2 | 1.4.2 | 2025-11-18 |
