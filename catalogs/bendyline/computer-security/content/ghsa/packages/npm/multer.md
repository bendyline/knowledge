---
id: "ghsa-package-npm-multer"
title: "multer"
aliases:
  - "npm/multer"
  - "multer (npm)"
  - "pkg:npm/multer"
ghsaPackage:
  ecosystem: "npm"
  name: "multer"
  advisories: 17
  high: 13
  moderate: 3
  low: 1
  latest: "2026-10-23"
---

# multer

Security advisories reviewed by GitHub for the npm package multer: 17 advisories (13 high, 3 moderate, 1 low), most recently published 2026-10-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=multer>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q7qp-rjg7-q26m](../../2026/10/GHSA-q7qp-rjg7-q26m.md) (CVE-2026-113872) | HIGH | multer vulnerable to Denial of Service via a pending asynchronous fileFilter after request teardown | introduced 2.0.0, fixed 2.5.0 | 2.5.0 | 2026-10-23 |
| [GHSA-3pph-fpjx-jg34](https://github.com/advisories/GHSA-3pph-fpjx-jg34) (CVE-2026-88932) | MODERATE | multer vulnerable to Denial of Service via orphaned disk writes on aborted uploads | introduced 2.2.0, fixed 2.4.0 | 2.4.0 | 2026-09-28 |
| [GHSA-wc9g-mqfw-jrwm](https://github.com/advisories/GHSA-wc9g-mqfw-jrwm) (CVE-2026-77078) | HIGH | multer vulnerable to Denial of Service via crafted multipart field names | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-09-08 |
| [GHSA-qfvm-cv95-jqjf](https://github.com/advisories/GHSA-qfvm-cv95-jqjf) (CVE-2026-77037) | HIGH | multer vulnerable to Denial of Service via file descriptor leak on aborted uploads | introduced 2.2.0, fixed 2.3.0; versions 2.2.0 | 2.3.0 | 2026-09-08 |
| [GHSA-qvfw-j98x-7q72](https://github.com/advisories/GHSA-qvfw-j98x-7q72) (CVE-2026-77063) | LOW | multer vulnerable to file size limit bypass via async fileFilter race condition | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-09-08 |
| [GHSA-535w-7cp7-47q4](https://github.com/advisories/GHSA-535w-7cp7-47q4) (CVE-2026-82333) | HIGH | multer vulnerable to Denial of Service via oversized array index in field names | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-09-08 |
| [GHSA-72gw-mp4g-v24j](https://github.com/advisories/GHSA-72gw-mp4g-v24j) (CVE-2026-5079) | HIGH | Multer vulnerable to Denial of Service via deeply nested field names | introduced 1.0.0, fixed 2.2.0 | 2.2.0 | 2026-06-17 |
| [GHSA-72gw-mp4g-v24j](https://github.com/advisories/GHSA-72gw-mp4g-v24j) (CVE-2026-5079) | HIGH | Multer vulnerable to Denial of Service via deeply nested field names | introduced 3.0.0-alpha.1, fixed 3.0.0-alpha.2 | 3.0.0-alpha.2 | 2026-06-17 |
| [GHSA-3p4h-7m6x-2hcm](https://github.com/advisories/GHSA-3p4h-7m6x-2hcm) (CVE-2026-5038) | MODERATE | Multer vulnerable to Denial of Service via incomplete cleanup of aborted uploads | introduced 2.0.0-alpha.1, fixed 2.2.0 | 2.2.0 | 2026-06-17 |
| [GHSA-3p4h-7m6x-2hcm](https://github.com/advisories/GHSA-3p4h-7m6x-2hcm) (CVE-2026-5038) | MODERATE | Multer vulnerable to Denial of Service via incomplete cleanup of aborted uploads | introduced 3.0.0-alpha.1, fixed 3.0.0-alpha.2 | 3.0.0-alpha.2 | 2026-06-17 |
| [GHSA-5528-5vmv-3xc2](https://github.com/advisories/GHSA-5528-5vmv-3xc2) (CVE-2026-3520) | HIGH | Multer Vulnerable to Denial of Service via Uncontrolled Recursion | introduced 0, fixed 2.1.1 | 2.1.1 | 2026-03-05 |
| [GHSA-xf7r-hgr6-v32p](https://github.com/advisories/GHSA-xf7r-hgr6-v32p) (CVE-2026-3304) | HIGH | Multer vulnerable to Denial of Service via incomplete cleanup | introduced 0, fixed 2.1.0 | 2.1.0 | 2026-03-01 |
| [GHSA-v52c-386h-88mc](https://github.com/advisories/GHSA-v52c-386h-88mc) (CVE-2026-2359) | HIGH | Multer vulnerable to Denial of Service via resource exhaustion | introduced 0, fixed 2.1.0 | 2.1.0 | 2026-03-01 |
| [GHSA-fjgf-rc76-4x9p](https://github.com/advisories/GHSA-fjgf-rc76-4x9p) (CVE-2025-7338) | HIGH | Multer vulnerable to Denial of Service via unhandled exception from malformed request | introduced 1.4.4-lts.1, fixed 2.0.2 | 2.0.2 | 2025-07-17 |
| [GHSA-g5hg-p3ph-g8qg](https://github.com/advisories/GHSA-g5hg-p3ph-g8qg) (CVE-2025-48997) | HIGH | Multer vulnerable to Denial of Service via unhandled exception | introduced 1.4.4-lts.1, fixed 2.0.1 | 2.0.1 | 2025-06-05 |
| [GHSA-4pg4-qvpc-4q3h](https://github.com/advisories/GHSA-4pg4-qvpc-4q3h) (CVE-2025-47944) | HIGH | Multer vulnerable to Denial of Service from maliciously crafted requests | introduced 1.4.4-lts.1, fixed 2.0.0 | 2.0.0 | 2025-05-19 |
| [GHSA-44fp-w29j-9vj5](https://github.com/advisories/GHSA-44fp-w29j-9vj5) (CVE-2025-47935) | HIGH | Multer vulnerable to Denial of Service via memory leaks from unclosed streams | introduced 0, fixed 2.0.0 | 2.0.0 | 2025-05-19 |
