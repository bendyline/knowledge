---
id: "ghsa-package-npm-fuxa-server"
title: "fuxa-server"
aliases:
  - "npm/fuxa-server"
  - "fuxa-server (npm)"
  - "pkg:npm/fuxa-server"
ghsaPackage:
  ecosystem: "npm"
  name: "fuxa-server"
  advisories: 22
  moderate: 3
  high: 11
  critical: 8
  latest: "2026-06-08"
---

# fuxa-server

Security advisories reviewed by GitHub for the npm package fuxa-server: 22 advisories (8 critical, 11 high, 3 moderate), most recently published 2026-06-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=fuxa-server>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8ghr-w65f-j3qr](https://github.com/advisories/GHSA-8ghr-w65f-j3qr) (CVE-2026-47721) | MODERATE | FUXA's scheduler API missing admin check enables operator-to-admin escalation via scheduled device actions | introduced 0, last_affected 1.1.14-1243 |  | 2026-06-08 |
| [GHSA-h9fj-c2qr-76g2](https://github.com/advisories/GHSA-h9fj-c2qr-76g2) (CVE-2026-47720) | MODERATE | FUXA has SQL Injection in its TDengine DAQ connector via backslash bypass of escapeTdString | introduced 0, last_affected 1.1.14-1243 |  | 2026-06-08 |
| [GHSA-w86f-rf9w-h3x6](https://github.com/advisories/GHSA-w86f-rf9w-h3x6) (CVE-2026-47719) | HIGH | FUXA: Unauthenticated SSRF via Socket.IO DEVICE_WEBAPI_REQUEST and DEVICE_PROPERTY with response reading | introduced 0, last_affected 1.1.14-1243 |  | 2026-06-08 |
| [GHSA-r9g5-7q8j-958c](https://github.com/advisories/GHSA-r9g5-7q8j-958c) (CVE-2026-47718) | MODERATE | FUXA provides guest and invalid-token access to protected read APIs in secure mode | introduced 1.3.0-2773, fixed 1.3.1; versions 1.3.0-2773 | 1.3.1 | 2026-05-28 |
| [GHSA-q3w6-q3hc-c5x6](https://github.com/advisories/GHSA-q3w6-q3hc-c5x6) (CVE-2026-47717) | HIGH | FUXA's Unauthenticated Project Data Disclosure Exposes Server-Side Scripts and Device Configurations | introduced 1.3.0, fixed 1.3.1; versions 1.3.0 | 1.3.1 | 2026-05-27 |
| [GHSA-rg3m-cfq7-g6h6](https://github.com/advisories/GHSA-rg3m-cfq7-g6h6) (CVE-2026-43947) | HIGH | FUXA Vulnerable to Unauthenticated Remote Code Execution via Script Test Mode Authorization Bypass | introduced 1.3.0, fixed 1.3.1; versions 1.3.0 | 1.3.1 | 2026-05-26 |
| [GHSA-fwcm-rqvw-j3p7](https://github.com/advisories/GHSA-fwcm-rqvw-j3p7) (CVE-2026-43946) | HIGH | FUXA has an unauthenticated arbitrary tag value disclosure via /api/getTagValue | introduced 1.3.0, fixed 1.3.1; versions 1.3.0 | 1.3.1 | 2026-05-26 |
| [GHSA-68m5-5w2h-h837](https://github.com/advisories/GHSA-68m5-5w2h-h837) (CVE-2026-25951) | HIGH | FUXA Affected by a Path Traversal Sanitization Bypass | introduced 0, fixed 1.2.11 | 1.2.11 | 2026-02-10 |
| [GHSA-c869-jx4c-q5fc](https://github.com/advisories/GHSA-c869-jx4c-q5fc) (CVE-2026-25939) | CRITICAL | FUXA Unauthenticated Remote Arbitrary Scheduler Write | introduced 1.2.8, fixed 1.2.11 | 1.2.11 | 2026-02-10 |
| [GHSA-v4p5-w6r3-2x4f](https://github.com/advisories/GHSA-v4p5-w6r3-2x4f) (CVE-2026-25938) | CRITICAL | FUXA Unauthenticated Remote Code Execution in Node-RED Integration | introduced 1.2.8, fixed 1.2.11 | 1.2.11 | 2026-02-10 |
| [GHSA-ggxw-g3cp-mgf8](https://github.com/advisories/GHSA-ggxw-g3cp-mgf8) (CVE-2026-25752) | CRITICAL | FUXA Unauthenticated Remote Arbitrary Device Tag Write | introduced 0, fixed 1.2.10 | 1.2.10 | 2026-02-05 |
| [GHSA-88qh-cphv-996c](https://github.com/advisories/GHSA-88qh-cphv-996c) (CVE-2026-25895) | CRITICAL | FUXA Unauthenticated Remote Code Execution via Arbitrary File Write in Upload API | introduced 0, fixed 1.2.10 | 1.2.10 | 2026-02-05 |
| [GHSA-32cc-x95p-fxcg](https://github.com/advisories/GHSA-32cc-x95p-fxcg) (CVE-2026-25894) | CRITICAL | FUXA Unauthenticated Remote Code Execution via Hardcoded JWT Secret in Default Configuration | introduced 0, fixed 1.2.10 | 1.2.10 | 2026-02-05 |
| [GHSA-c5gq-4h56-4mmx](https://github.com/advisories/GHSA-c5gq-4h56-4mmx) (CVE-2026-25751) | CRITICAL | FUXA Unauthenticated Exposure of Plaintext Database Credentials | introduced 0, fixed 1.2.10 | 1.2.10 | 2026-02-05 |
| [GHSA-vwcg-c828-9822](https://github.com/advisories/GHSA-vwcg-c828-9822) (CVE-2026-25893) | CRITICAL | FUXA Unauthenticated Remote Code Execution via Admin JWT Minting | introduced 0, fixed 1.2.10 | 1.2.10 | 2026-02-05 |
| [GHSA-2r8f-cf6w-x5vq](https://github.com/advisories/GHSA-2r8f-cf6w-x5vq) (withdrawn) | HIGH | Duplicate Advisory: FUXA contains a hard-coded credential vulnerability | introduced 0, last_affected 1.2.7 |  | 2026-02-03 |
| [GHSA-5r63-q8hg-p8qx](https://github.com/advisories/GHSA-5r63-q8hg-p8qx) (CVE-2025-69983) | HIGH | FUXA allows Remote Code Execution (RCE) via the project import functionality. | introduced 0, last_affected 1.2.7 |  | 2026-02-03 |
| [GHSA-7g56-fwxj-cm23](https://github.com/advisories/GHSA-7g56-fwxj-cm23) (CVE-2025-69981) | HIGH | FUXA contains an Unrestricted File Upload vulnerability | introduced 0, last_affected 1.2.7 |  | 2026-02-03 |
| [GHSA-r5m2-fqcf-qrf7](https://github.com/advisories/GHSA-r5m2-fqcf-qrf7) (CVE-2025-69970) | HIGH | FUXA contains an insecure default configuration vulnerability | introduced 0, last_affected 1.2.7 |  | 2026-02-03 |
| [GHSA-p46g-8c3q-89p2](https://github.com/advisories/GHSA-p46g-8c3q-89p2) (CVE-2023-31719) | CRITICAL | FUXA SQL Injection vulnerability | introduced 0, last_affected 1.1.12 |  | 2023-09-22 |
| [GHSA-v9q5-9crp-92f9](https://github.com/advisories/GHSA-v9q5-9crp-92f9) (CVE-2023-31717) | HIGH | FUXA SQL Injection vulnerability | introduced 0, last_affected 1.1.12 |  | 2023-09-22 |
| [GHSA-wwfj-h843-3hrq](https://github.com/advisories/GHSA-wwfj-h843-3hrq) (CVE-2023-31718) | HIGH | FUXA local file inclusion vulnerability | introduced 0, last_affected 1.1.12 |  | 2023-09-22 |
