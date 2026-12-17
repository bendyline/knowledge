---
id: "ghsa-package-go-github.com-1panel-dev-1panel"
title: "github.com/1Panel-dev/1Panel"
aliases:
  - "Go/github.com/1Panel-dev/1Panel"
  - "github.com/1Panel-dev/1Panel (Go)"
  - "pkg:golang/github.com/1Panel-dev/1Panel"
  - "1Panel"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/1Panel-dev/1Panel"
  advisories: 17
  moderate: 8
  high: 6
  critical: 1
  low: 2
  latest: "2025-12-10"
---

# github.com/1Panel-dev/1Panel

Security advisories reviewed by GitHub for the Go package github.com/1Panel-dev/1Panel: 17 advisories (1 critical, 6 high, 8 moderate, 2 low), most recently published 2025-12-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2F1Panel-dev%2F1Panel>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5xpq-2vmc-5cqp](https://github.com/advisories/GHSA-5xpq-2vmc-5cqp) (CVE-2025-34430) | MODERATE | 1Panel contains a cross-site request forgery (CSRF) vulnerability in the panel name management functionality | introduced 1.10.33, last_affected 2.0.15 |  | 2025-12-10 |
| [GHSA-wrvc-x3wf-j5f5](https://github.com/advisories/GHSA-wrvc-x3wf-j5f5) (CVE-2025-34429) | HIGH | 1Panel contains a cross-site request forgery (CSRF) vulnerability in the web port configuration functionality | introduced 1.10.33, last_affected 2.0.15 |  | 2025-12-10 |
| [GHSA-rpr2-4hqj-hc4q](https://github.com/advisories/GHSA-rpr2-4hqj-hc4q) (CVE-2025-34410) | HIGH | 1Panel contains a cross-site request forgery (CSRF) vulnerability in the Change Username functionality | introduced 1.10.33, last_affected 2.0.15 |  | 2025-12-10 |
| [GHSA-7cqv-qcq2-r765](https://github.com/advisories/GHSA-7cqv-qcq2-r765) (CVE-2025-66508) | MODERATE | 1Panel IP Access Control Bypass via Untrusted X-Forwarded-For Headers | introduced 0, fixed 2.0.14 | 2.0.14 | 2025-12-08 |
| [GHSA-qmg5-v42x-qqhq](https://github.com/advisories/GHSA-qmg5-v42x-qqhq) (CVE-2025-66507) | HIGH | 1Panel – CAPTCHA Bypass via Client-Controlled Flag | introduced 0, fixed 2.0.14 | 2.0.14 | 2025-12-08 |
| [GHSA-5grx-v727-qmq6](https://github.com/advisories/GHSA-5grx-v727-qmq6) (CVE-2024-39907) | CRITICAL | 1Panel has an SQL injection issue related to the orderBy clause | introduced 0, fixed 1.10.12-tls | 1.10.12-tls | 2024-07-18 |
| [GHSA-f8ch-w75v-c847](https://github.com/advisories/GHSA-f8ch-w75v-c847) (CVE-2024-34352) | MODERATE | 1Panel arbitrary file write vulnerability | introduced 0, fixed 1.10.3-lts | 1.10.3-lts | 2024-05-09 |
| [GHSA-6m9h-2pr2-9j8f](https://github.com/advisories/GHSA-6m9h-2pr2-9j8f) (CVE-2024-30257) | LOW | 1Panel's password verification is suspected to have a timing attack vulnerability | introduced 0, fixed 1.10.3 | 1.10.3 | 2024-04-18 |
| [GHSA-x2vg-5wrf-vj6v](https://github.com/advisories/GHSA-x2vg-5wrf-vj6v) (CVE-2024-2352) | MODERATE | 1Panel is vulnerable to command injection | introduced 0, fixed 1.10.1-lts | 1.10.1-lts | 2024-03-10 |
| [GHSA-26w3-q4j8-4xjp](https://github.com/advisories/GHSA-26w3-q4j8-4xjp) (CVE-2024-27288) | MODERATE | 1Panel open source panel project has an unauthorized vulnerability. | introduced 0, fixed 1.10.1-lts | 1.10.1-lts | 2024-03-06 |
| [GHSA-9xfw-jjq2-7v8h](https://github.com/advisories/GHSA-9xfw-jjq2-7v8h) (CVE-2024-24768) | LOW | 1Panel set-cookie is missing the Secure keyword | introduced 0, fixed 1.9.6 | 1.9.6 | 2024-02-05 |
| [GHSA-hf7j-xj3w-87g4](https://github.com/advisories/GHSA-hf7j-xj3w-87g4) (CVE-2023-39966) | HIGH | 1Panel arbitrary file write vulnerability | introduced 1.4.3, fixed 1.5.0; versions 1.4.3 | 1.5.0 | 2023-08-10 |
| [GHSA-85cf-gj29-f555](https://github.com/advisories/GHSA-85cf-gj29-f555) (CVE-2023-39965) | MODERATE | 1Panel Arbitrary File Download vulnerability | introduced 1.4.3, fixed 1.5.0; versions 1.4.3 | 1.5.0 | 2023-08-10 |
| [GHSA-pv7q-v9mv-9mh5](https://github.com/advisories/GHSA-pv7q-v9mv-9mh5) (CVE-2023-39964) | HIGH | 1Panel O&M management panel has a background arbitrary file reading vulnerability | introduced 1.4.3, fixed 1.5.0; versions 1.4.3 | 1.5.0 | 2023-08-10 |
| [GHSA-p9xf-74xh-mhw5](https://github.com/advisories/GHSA-p9xf-74xh-mhw5) (CVE-2023-37477) | HIGH | 1Panel command injection vulnerability in Firewall ip functionality | introduced 0, fixed 1.4.3 | 1.4.3 | 2023-07-18 |
| [GHSA-7x2c-fgx6-xf9h](https://github.com/advisories/GHSA-7x2c-fgx6-xf9h) (CVE-2023-36458) | MODERATE | 1Panel vulnerable to command injection when entering the container terminal | introduced 0, fixed 1.3.6 | 1.3.6 | 2023-07-05 |
| [GHSA-q2mx-gpjf-3h8x](https://github.com/advisories/GHSA-q2mx-gpjf-3h8x) (CVE-2023-36457) | MODERATE | 1Panel vulnerable to command injection when adding container repositories | introduced 0, fixed 1.3.6 | 1.3.6 | 2023-07-05 |
