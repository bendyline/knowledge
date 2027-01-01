---
id: "ghsa-package-go-github.com-argoproj-argo-cd-v2"
title: "github.com/argoproj/argo-cd/v2"
aliases:
  - "Go/github.com/argoproj/argo-cd/v2"
  - "github.com/argoproj/argo-cd/v2 (Go)"
  - "pkg:golang/github.com/argoproj/argo-cd/v2"
  - "argo-cd"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/argoproj/argo-cd/v2"
  advisories: 104
  critical: 25
  high: 30
  moderate: 49
  latest: "2026-10-15"
---

# github.com/argoproj/argo-cd/v2

Security advisories reviewed by GitHub for the Go package github.com/argoproj/argo-cd/v2: 104 advisories (25 critical, 30 high, 49 moderate), most recently published 2026-10-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fargoproj%2Fargo-cd%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fmxq-cgp8-87wp](../../2026/10/GHSA-fmxq-cgp8-87wp.md) (CVE-2026-77459) | CRITICAL | Argo CD: AppProject destination-namespace and resource restrictions bypassed by PreDelete/PostDelete resource hooks | introduced 2.10.0, last_affected 2.14.21 |  | 2026-10-15 |
| [GHSA-j6cw-g6p4-7hch](../../2026/10/GHSA-j6cw-g6p4-7hch.md) (CVE-2026-55797) | HIGH | Argo CD repo-server command injection via crafted SSH repository SOCKS5 proxy URL | introduced 2.11.0, last_affected 2.14.21 |  | 2026-10-09 |
| [GHSA-h98r-wv3h-fr38](https://github.com/advisories/GHSA-h98r-wv3h-fr38) (CVE-2026-45738) | HIGH | Argo CD: Stored XSS in application link annotations enables developer-to-admin privilege escalation | introduced 0, last_affected 2.14.21 |  | 2026-05-19 |
| [GHSA-gpx4-37g2-c8pv](https://github.com/advisories/GHSA-gpx4-37g2-c8pv) (CVE-2025-59538) | HIGH | Argo CD Unauthenticated Remote DoS via malformed Azure DevOps git.push webhook | introduced 2.9.0-rc1, fixed 2.14.20 | 2.14.20 | 2025-09-30 |
| [GHSA-wp4p-9pxh-cgx2](https://github.com/advisories/GHSA-wp4p-9pxh-cgx2) (CVE-2025-59537) | HIGH | argo-cd vulnerable unauthenticated DoS via malformed Gogs webhook payload | introduced 2.0.0-rc1, fixed 2.14.20 | 2.14.20 | 2025-09-30 |
| [GHSA-f9gq-prrc-hrhc](https://github.com/advisories/GHSA-f9gq-prrc-hrhc) (CVE-2025-59531) | HIGH | Unauthenticated argocd-server panic via a malicious Bitbucket-Server webhook payload | introduced 2.0.0-rc1, fixed 2.14.20 | 2.14.20 | 2025-09-30 |
| [GHSA-g88p-r42r-ppp9](https://github.com/advisories/GHSA-g88p-r42r-ppp9) (CVE-2025-55191) | MODERATE | Repository Credentials Race Condition Crashes Argo CD Server | introduced 2.1.0, fixed 2.14.20 | 2.14.20 | 2025-09-30 |
| [GHSA-786q-9hcg-v9ff](https://github.com/advisories/GHSA-786q-9hcg-v9ff) (CVE-2025-55190) | CRITICAL | Argo CD's Project API Token Exposes Repository Credentials | introduced 2.13.0, fixed 2.13.9 | 2.13.9 | 2025-09-04 |
| [GHSA-786q-9hcg-v9ff](https://github.com/advisories/GHSA-786q-9hcg-v9ff) (CVE-2025-55190) | CRITICAL | Argo CD's Project API Token Exposes Repository Credentials | introduced 2.14.0, fixed 2.14.16 | 2.14.16 | 2025-09-04 |
| [GHSA-2hj5-g64g-fp6p](https://github.com/advisories/GHSA-2hj5-g64g-fp6p) (CVE-2025-47933) | CRITICAL | Argo CD allows cross-site scripting on repositories page | introduced 2.0.0-rc3, fixed 2.13.8 | 2.13.8 | 2025-05-28 |
| [GHSA-2hj5-g64g-fp6p](https://github.com/advisories/GHSA-2hj5-g64g-fp6p) (CVE-2025-47933) | CRITICAL | Argo CD allows cross-site scripting on repositories page | introduced 2.14.0-rc1, fixed 2.14.13 | 2.14.13 | 2025-05-28 |
| [GHSA-47g2-qmh2-749v](https://github.com/advisories/GHSA-47g2-qmh2-749v) (CVE-2025-23216) | MODERATE | Argo CD does not scrub secret values from patch errors | introduced 2.13.0, fixed 2.13.4 | 2.13.4 | 2025-01-30 |
| [GHSA-47g2-qmh2-749v](https://github.com/advisories/GHSA-47g2-qmh2-749v) (CVE-2025-23216) | MODERATE | Argo CD does not scrub secret values from patch errors | introduced 2.12.0, fixed 2.12.10 | 2.12.10 | 2025-01-30 |
| [GHSA-47g2-qmh2-749v](https://github.com/advisories/GHSA-47g2-qmh2-749v) (CVE-2025-23216) | MODERATE | Argo CD does not scrub secret values from patch errors | introduced 0, fixed 2.11.13 | 2.11.13 | 2025-01-30 |
| [GHSA-v8wx-v5jq-qhhw](https://github.com/advisories/GHSA-v8wx-v5jq-qhhw) (CVE-2024-41666) | MODERATE | The Argo CD web terminal session does not handle the revocation of user permissions properly | introduced 2.6.0, fixed 2.9.21 | 2.9.21 | 2024-07-24 |
| [GHSA-v8wx-v5jq-qhhw](https://github.com/advisories/GHSA-v8wx-v5jq-qhhw) (CVE-2024-41666) | MODERATE | The Argo CD web terminal session does not handle the revocation of user permissions properly | introduced 2.10.0, fixed 2.10.16 | 2.10.16 | 2024-07-24 |
| [GHSA-v8wx-v5jq-qhhw](https://github.com/advisories/GHSA-v8wx-v5jq-qhhw) (CVE-2024-41666) | MODERATE | The Argo CD web terminal session does not handle the revocation of user permissions properly | introduced 2.11.0, fixed 2.11.7 | 2.11.7 | 2024-07-24 |
| [GHSA-jmvp-698c-4x3w](https://github.com/advisories/GHSA-jmvp-698c-4x3w) (CVE-2024-40634) | HIGH | Argo CD Unauthenticated Denial of Service (DoS) Vulnerability via /api/webhook Endpoint | introduced 0, fixed 2.9.20 | 2.9.20 | 2024-07-22 |
| [GHSA-jmvp-698c-4x3w](https://github.com/advisories/GHSA-jmvp-698c-4x3w) (CVE-2024-40634) | HIGH | Argo CD Unauthenticated Denial of Service (DoS) Vulnerability via /api/webhook Endpoint | introduced 2.10.0, fixed 2.10.15 | 2.10.15 | 2024-07-22 |
| [GHSA-jmvp-698c-4x3w](https://github.com/advisories/GHSA-jmvp-698c-4x3w) (CVE-2024-40634) | HIGH | Argo CD Unauthenticated Denial of Service (DoS) Vulnerability via /api/webhook Endpoint | introduced 2.11.0, fixed 2.11.6 | 2.11.6 | 2024-07-22 |
| [GHSA-87p9-x75h-p4j2](https://github.com/advisories/GHSA-87p9-x75h-p4j2) (CVE-2024-37152) (known exploited: [CVE-2024-37152](../../../kev/2026/CVE-2024-37152.md)) | MODERATE | Unauthenticated Access to sensitive settings in Argo CD | introduced 2.9.3, fixed 2.9.17 | 2.9.17 | 2024-06-06 |
| [GHSA-87p9-x75h-p4j2](https://github.com/advisories/GHSA-87p9-x75h-p4j2) (CVE-2024-37152) (known exploited: [CVE-2024-37152](../../../kev/2026/CVE-2024-37152.md)) | MODERATE | Unauthenticated Access to sensitive settings in Argo CD | introduced 2.10.0, fixed 2.10.12 | 2.10.12 | 2024-06-06 |
| [GHSA-87p9-x75h-p4j2](https://github.com/advisories/GHSA-87p9-x75h-p4j2) (CVE-2024-37152) (known exploited: [CVE-2024-37152](../../../kev/2026/CVE-2024-37152.md)) | MODERATE | Unauthenticated Access to sensitive settings in Argo CD | introduced 2.11.0, fixed 2.11.3 | 2.11.3 | 2024-06-06 |
| [GHSA-9766-5277-j5hr](https://github.com/advisories/GHSA-9766-5277-j5hr) (CVE-2024-31989) | CRITICAL | ArgoCD Vulnerable to Use of Risky or Missing Cryptographic Algorithms in Redis Cache | introduced 0, fixed 2.8.19 | 2.8.19 | 2024-05-21 |
| [GHSA-9766-5277-j5hr](https://github.com/advisories/GHSA-9766-5277-j5hr) (CVE-2024-31989) | CRITICAL | ArgoCD Vulnerable to Use of Risky or Missing Cryptographic Algorithms in Redis Cache | introduced 2.9.0-rc1, fixed 2.9.15 | 2.9.15 | 2024-05-21 |
| [GHSA-9766-5277-j5hr](https://github.com/advisories/GHSA-9766-5277-j5hr) (CVE-2024-31989) | CRITICAL | ArgoCD Vulnerable to Use of Risky or Missing Cryptographic Algorithms in Redis Cache | introduced 2.10.0-rc1, fixed 2.10.10 | 2.10.10 | 2024-05-21 |
| [GHSA-9766-5277-j5hr](https://github.com/advisories/GHSA-9766-5277-j5hr) (CVE-2024-31989) | CRITICAL | ArgoCD Vulnerable to Use of Risky or Missing Cryptographic Algorithms in Redis Cache | introduced 2.11.0-rc1, fixed 2.11.1 | 2.11.1 | 2024-05-21 |
| [GHSA-9m6p-x4h2-6frq](https://github.com/advisories/GHSA-9m6p-x4h2-6frq) (CVE-2024-32476) | MODERATE | Argo CD vulnerable to a Denial of Service via malicious jqPathExpressions in ignoreDifferences | introduced 2.10.0, fixed 2.10.8 | 2.10.8 | 2024-04-26 |
| [GHSA-9m6p-x4h2-6frq](https://github.com/advisories/GHSA-9m6p-x4h2-6frq) (CVE-2024-32476) | MODERATE | Argo CD vulnerable to a Denial of Service via malicious jqPathExpressions in ignoreDifferences | introduced 2.9.0, fixed 2.9.13 | 2.9.13 | 2024-04-26 |
| [GHSA-9m6p-x4h2-6frq](https://github.com/advisories/GHSA-9m6p-x4h2-6frq) (CVE-2024-32476) | MODERATE | Argo CD vulnerable to a Denial of Service via malicious jqPathExpressions in ignoreDifferences | introduced 0, fixed 2.8.17 | 2.8.17 | 2024-04-26 |
| [GHSA-2gvw-w6fj-7m3c](https://github.com/advisories/GHSA-2gvw-w6fj-7m3c) (CVE-2024-31990) | MODERATE | Argo CD's API server does not enforce project sourceNamespaces | introduced 2.4.0, fixed 2.8.16 | 2.8.16 | 2024-04-15 |
| [GHSA-2gvw-w6fj-7m3c](https://github.com/advisories/GHSA-2gvw-w6fj-7m3c) (CVE-2024-31990) | MODERATE | Argo CD's API server does not enforce project sourceNamespaces | introduced 2.9.0, fixed 2.9.12 | 2.9.12 | 2024-04-15 |
| [GHSA-2gvw-w6fj-7m3c](https://github.com/advisories/GHSA-2gvw-w6fj-7m3c) (CVE-2024-31990) | MODERATE | Argo CD's API server does not enforce project sourceNamespaces | introduced 2.10.0, fixed 2.10.7 | 2.10.7 | 2024-04-15 |
| [GHSA-jhwx-mhww-rgc3](https://github.com/advisories/GHSA-jhwx-mhww-rgc3) (CVE-2024-29893) | MODERATE | ArgoCD's repo server has Uncontrolled Resource Consumption vulnerability | introduced 2.4.0, fixed 2.8.14 | 2.8.14 | 2024-03-29 |
| [GHSA-jhwx-mhww-rgc3](https://github.com/advisories/GHSA-jhwx-mhww-rgc3) (CVE-2024-29893) | MODERATE | ArgoCD's repo server has Uncontrolled Resource Consumption vulnerability | introduced 2.9.0, fixed 2.9.10 | 2.9.10 | 2024-03-29 |
| [GHSA-jhwx-mhww-rgc3](https://github.com/advisories/GHSA-jhwx-mhww-rgc3) (CVE-2024-29893) | MODERATE | ArgoCD's repo server has Uncontrolled Resource Consumption vulnerability | introduced 2.10.0, fixed 2.10.5 | 2.10.5 | 2024-03-29 |
| [GHSA-2vgg-9h6w-m454](https://github.com/advisories/GHSA-2vgg-9h6w-m454) (CVE-2024-21662) | MODERATE | Bypassing Rate Limit and Brute Force Protection Using Cache Overflow | introduced 0, fixed 2.8.13 | 2.8.13 | 2024-03-18 |
| [GHSA-2vgg-9h6w-m454](https://github.com/advisories/GHSA-2vgg-9h6w-m454) (CVE-2024-21662) | MODERATE | Bypassing Rate Limit and Brute Force Protection Using Cache Overflow | introduced 2.9.0, fixed 2.9.9 | 2.9.9 | 2024-03-18 |
| [GHSA-2vgg-9h6w-m454](https://github.com/advisories/GHSA-2vgg-9h6w-m454) (CVE-2024-21662) | MODERATE | Bypassing Rate Limit and Brute Force Protection Using Cache Overflow | introduced 2.10.0, fixed 2.10.4 | 2.10.4 | 2024-03-18 |
| [GHSA-6v85-wr92-q4p7](https://github.com/advisories/GHSA-6v85-wr92-q4p7) (CVE-2024-21661) | HIGH | Denial of Service (DoS) Vulnerability Due to Unsafe Array Modification in Multi-threaded Environment | introduced 0, fixed 2.8.13 | 2.8.13 | 2024-03-18 |
| [GHSA-6v85-wr92-q4p7](https://github.com/advisories/GHSA-6v85-wr92-q4p7) (CVE-2024-21661) | HIGH | Denial of Service (DoS) Vulnerability Due to Unsafe Array Modification in Multi-threaded Environment | introduced 2.9.0, fixed 2.9.9 | 2.9.9 | 2024-03-18 |
| [GHSA-6v85-wr92-q4p7](https://github.com/advisories/GHSA-6v85-wr92-q4p7) (CVE-2024-21661) | HIGH | Denial of Service (DoS) Vulnerability Due to Unsafe Array Modification in Multi-threaded Environment | introduced 2.10.0, fixed 2.10.4 | 2.10.4 | 2024-03-18 |
| [GHSA-x32m-mvfj-52xv](https://github.com/advisories/GHSA-x32m-mvfj-52xv) (CVE-2024-21652) | CRITICAL | Bypassing Brute Force Protection via Application Crash and In-Memory Data Loss | introduced 0, fixed 2.8.13 | 2.8.13 | 2024-03-18 |
| [GHSA-x32m-mvfj-52xv](https://github.com/advisories/GHSA-x32m-mvfj-52xv) (CVE-2024-21652) | CRITICAL | Bypassing Brute Force Protection via Application Crash and In-Memory Data Loss | introduced 2.9.0, fixed 2.9.9 | 2.9.9 | 2024-03-18 |
| [GHSA-x32m-mvfj-52xv](https://github.com/advisories/GHSA-x32m-mvfj-52xv) (CVE-2024-21652) | CRITICAL | Bypassing Brute Force Protection via Application Crash and In-Memory Data Loss | introduced 2.10.0, fixed 2.10.4 | 2.10.4 | 2024-03-18 |
| [GHSA-jwv5-8mqv-g387](https://github.com/advisories/GHSA-jwv5-8mqv-g387) (CVE-2024-28175) | CRITICAL | Cross-site scripting on application summary component | introduced 2.9.0, fixed 2.9.8 | 2.9.8 | 2024-03-15 |
| [GHSA-jwv5-8mqv-g387](https://github.com/advisories/GHSA-jwv5-8mqv-g387) (CVE-2024-28175) | CRITICAL | Cross-site scripting on application summary component | introduced 2.10.0, fixed 2.10.3 | 2.10.3 | 2024-03-15 |
| [GHSA-jwv5-8mqv-g387](https://github.com/advisories/GHSA-jwv5-8mqv-g387) (CVE-2024-28175) | CRITICAL | Cross-site scripting on application summary component | introduced 2.0.0, fixed 2.8.12 | 2.8.12 | 2024-03-15 |
| [GHSA-g623-jcgg-mhmm](https://github.com/advisories/GHSA-g623-jcgg-mhmm) (CVE-2023-50726) | MODERATE | Users with \`create\` but not \`override\` privileges can perform local sync | introduced 2.9.0, fixed 2.9.8 | 2.9.8 | 2024-03-15 |
| [GHSA-g623-jcgg-mhmm](https://github.com/advisories/GHSA-g623-jcgg-mhmm) (CVE-2023-50726) | MODERATE | Users with \`create\` but not \`override\` privileges can perform local sync | introduced 2.10.0, fixed 2.10.3 | 2.10.3 | 2024-03-15 |
| [GHSA-g623-jcgg-mhmm](https://github.com/advisories/GHSA-g623-jcgg-mhmm) (CVE-2023-50726) | MODERATE | Users with \`create\` but not \`override\` privileges can perform local sync | introduced 2.0.0-rc3, fixed 2.8.12 | 2.8.12 | 2024-03-15 |
| [GHSA-92mw-q256-5vwg](https://github.com/advisories/GHSA-92mw-q256-5vwg) (CVE-2024-22424) | HIGH | github.com/argoproj/argo-cd Cross-Site Request Forgery vulnerability | introduced 0, fixed 2.7.16 | 2.7.16 | 2024-01-19 |
| [GHSA-92mw-q256-5vwg](https://github.com/advisories/GHSA-92mw-q256-5vwg) (CVE-2024-22424) | HIGH | github.com/argoproj/argo-cd Cross-Site Request Forgery vulnerability | introduced 2.8.0-rc1, fixed 2.8.8 | 2.8.8 | 2024-01-19 |
| [GHSA-92mw-q256-5vwg](https://github.com/advisories/GHSA-92mw-q256-5vwg) (CVE-2024-22424) | HIGH | github.com/argoproj/argo-cd Cross-Site Request Forgery vulnerability | introduced 2.9.0-rc1, fixed 2.9.4 | 2.9.4 | 2024-01-19 |
| [GHSA-92mw-q256-5vwg](https://github.com/advisories/GHSA-92mw-q256-5vwg) (CVE-2024-22424) | HIGH | github.com/argoproj/argo-cd Cross-Site Request Forgery vulnerability | introduced 2.10.0-rc1, fixed 2.10-rc2; versions 2.10.0-rc1 | 2.10-rc2 | 2024-01-19 |
| [GHSA-6jqw-jwf5-rp8h](https://github.com/advisories/GHSA-6jqw-jwf5-rp8h) (CVE-2023-40026) | MODERATE | Path traversal allows leaking out-of-bound Helm charts from Argo CD repo-server | introduced 0, fixed 2.3.0 | 2.3.0 | 2023-09-27 |
| [GHSA-g687-f2gx-6wm8](https://github.com/advisories/GHSA-g687-f2gx-6wm8) (CVE-2023-40584) | MODERATE | Argo CD repo-server Denial of Service vulnerability | introduced 2.4.0, fixed 2.6.15 | 2.6.15 | 2023-09-11 |
| [GHSA-g687-f2gx-6wm8](https://github.com/advisories/GHSA-g687-f2gx-6wm8) (CVE-2023-40584) | MODERATE | Argo CD repo-server Denial of Service vulnerability | introduced 2.7.0, fixed 2.7.14 | 2.7.14 | 2023-09-11 |
| [GHSA-g687-f2gx-6wm8](https://github.com/advisories/GHSA-g687-f2gx-6wm8) (CVE-2023-40584) | MODERATE | Argo CD repo-server Denial of Service vulnerability | introduced 2.8.0, fixed 2.8.3 | 2.8.3 | 2023-09-11 |
| [GHSA-fwr2-64vr-xv9m](https://github.com/advisories/GHSA-fwr2-64vr-xv9m) (CVE-2023-40029) | CRITICAL | Argo CD cluster secret might leak in cluster details page | introduced 2.2.0, fixed 2.6.15 | 2.6.15 | 2023-09-11 |
| [GHSA-fwr2-64vr-xv9m](https://github.com/advisories/GHSA-fwr2-64vr-xv9m) (CVE-2023-40029) | CRITICAL | Argo CD cluster secret might leak in cluster details page | introduced 2.7.0, fixed 2.7.14 | 2.7.14 | 2023-09-11 |
| [GHSA-fwr2-64vr-xv9m](https://github.com/advisories/GHSA-fwr2-64vr-xv9m) (CVE-2023-40029) | CRITICAL | Argo CD cluster secret might leak in cluster details page | introduced 2.8.0, fixed 2.8.3 | 2.8.3 | 2023-09-11 |
| [GHSA-c8xw-vjgf-94hr](https://github.com/advisories/GHSA-c8xw-vjgf-94hr) (CVE-2023-40025) | HIGH | Argo CD web terminal session doesn't expire | introduced 2.6.0, fixed 2.6.14 | 2.6.14 | 2023-08-23 |
| [GHSA-c8xw-vjgf-94hr](https://github.com/advisories/GHSA-c8xw-vjgf-94hr) (CVE-2023-40025) | HIGH | Argo CD web terminal session doesn't expire | introduced 2.7.0, fixed 2.7.12 | 2.7.12 | 2023-08-23 |
| [GHSA-c8xw-vjgf-94hr](https://github.com/advisories/GHSA-c8xw-vjgf-94hr) (CVE-2023-40025) | HIGH | Argo CD web terminal session doesn't expire | introduced 2.8.0, fixed 2.8.1; versions 2.8.0 | 2.8.1 | 2023-08-23 |
| [GHSA-c8xw-vjgf-94hr](https://github.com/advisories/GHSA-c8xw-vjgf-94hr) (CVE-2023-40025) | HIGH | Argo CD web terminal session doesn't expire | introduced 2.0.0-20230718200744-12a5a7a70d6e, fixed 2.0.0-20230821201509-e047efa8f951 | 2.0.0-20230821201509-e047efa8f951 | 2023-08-23 |
| [GHSA-2q5c-qw9c-fmvq](https://github.com/advisories/GHSA-2q5c-qw9c-fmvq) (CVE-2022-41354) | MODERATE | Argo CD authenticated but unauthorized users may enumerate Application names via the API | introduced 2.5.0, fixed 2.5.16 | 2.5.16 | 2023-03-23 |
| [GHSA-2q5c-qw9c-fmvq](https://github.com/advisories/GHSA-2q5c-qw9c-fmvq) (CVE-2022-41354) | MODERATE | Argo CD authenticated but unauthorized users may enumerate Application names via the API | introduced 2.6.0, fixed 2.6.7 | 2.6.7 | 2023-03-23 |
| [GHSA-2q5c-qw9c-fmvq](https://github.com/advisories/GHSA-2q5c-qw9c-fmvq) (CVE-2022-41354) | MODERATE | Argo CD authenticated but unauthorized users may enumerate Application names via the API | introduced 0, fixed 2.4.28 | 2.4.28 | 2023-03-23 |
| [GHSA-mv6w-j4xc-qpfw](https://github.com/advisories/GHSA-mv6w-j4xc-qpfw) (CVE-2023-25163) | MODERATE | Argo CD leaks repository credentials in user-facing error messages and in logs | introduced 2.6.0-rc1, fixed 2.6.1 | 2.6.1 | 2023-02-08 |
| [GHSA-6p4m-hw2h-6gmw](https://github.com/advisories/GHSA-6p4m-hw2h-6gmw) (CVE-2023-22736) | HIGH | Controller reconciles apps outside configured namespaces when sharding is enabled | introduced 2.5.0-rc1, fixed 2.5.8 | 2.5.8 | 2023-01-25 |
| [GHSA-6p4m-hw2h-6gmw](https://github.com/advisories/GHSA-6p4m-hw2h-6gmw) (CVE-2023-22736) | HIGH | Controller reconciles apps outside configured namespaces when sharding is enabled | introduced 2.6.0-rc4, fixed 2.6.0-rc5; versions 2.6.0-rc4 | 2.6.0-rc5 | 2023-01-25 |
| [GHSA-96jv-vj39-x4j6](https://github.com/advisories/GHSA-96jv-vj39-x4j6) (CVE-2022-1025) | HIGH | Argo CD improper access control bug can allow malicious user to escalate privileges to admin level | introduced 0, fixed 2.1.14 | 2.1.14 | 2022-07-13 |
| [GHSA-96jv-vj39-x4j6](https://github.com/advisories/GHSA-96jv-vj39-x4j6) (CVE-2022-1025) | HIGH | Argo CD improper access control bug can allow malicious user to escalate privileges to admin level | introduced 2.2.0, fixed 2.2.8 | 2.2.8 | 2022-07-13 |
| [GHSA-96jv-vj39-x4j6](https://github.com/advisories/GHSA-96jv-vj39-x4j6) (CVE-2022-1025) | HIGH | Argo CD improper access control bug can allow malicious user to escalate privileges to admin level | introduced 2.3.0, fixed 2.3.2 | 2.3.2 | 2022-07-13 |
| [GHSA-jhqp-vf4w-rpwq](https://github.com/advisories/GHSA-jhqp-vf4w-rpwq) (CVE-2022-31016) | MODERATE | DoS through large manifest files in Argo CD | introduced 0, fixed 2.1.16 | 2.1.16 | 2022-06-21 |
| [GHSA-jhqp-vf4w-rpwq](https://github.com/advisories/GHSA-jhqp-vf4w-rpwq) (CVE-2022-31016) | MODERATE | DoS through large manifest files in Argo CD | introduced 2.2.0, fixed 2.2.10 | 2.2.10 | 2022-06-21 |
| [GHSA-jhqp-vf4w-rpwq](https://github.com/advisories/GHSA-jhqp-vf4w-rpwq) (CVE-2022-31016) | MODERATE | DoS through large manifest files in Argo CD | introduced 2.3.0, fixed 2.3.5 | 2.3.5 | 2022-06-21 |
| [GHSA-jhqp-vf4w-rpwq](https://github.com/advisories/GHSA-jhqp-vf4w-rpwq) (CVE-2022-31016) | MODERATE | DoS through large manifest files in Argo CD | introduced 2.4.0, fixed 2.4.1; versions 2.4.0 | 2.4.1 | 2022-06-21 |
| [GHSA-q4w5-4gq2-98vm](https://github.com/advisories/GHSA-q4w5-4gq2-98vm) (CVE-2022-31036) | MODERATE | Symlink following allows leaking out-of-bounds YAML files from Argo CD repo-server | introduced 0, fixed 2.1.16 | 2.1.16 | 2022-06-21 |
| [GHSA-q4w5-4gq2-98vm](https://github.com/advisories/GHSA-q4w5-4gq2-98vm) (CVE-2022-31036) | MODERATE | Symlink following allows leaking out-of-bounds YAML files from Argo CD repo-server | introduced 2.2.0, fixed 2.2.10 | 2.2.10 | 2022-06-21 |
| [GHSA-q4w5-4gq2-98vm](https://github.com/advisories/GHSA-q4w5-4gq2-98vm) (CVE-2022-31036) | MODERATE | Symlink following allows leaking out-of-bounds YAML files from Argo CD repo-server | introduced 2.3.0, fixed 2.3.5 | 2.3.5 | 2022-06-21 |
| [GHSA-q4w5-4gq2-98vm](https://github.com/advisories/GHSA-q4w5-4gq2-98vm) (CVE-2022-31036) | MODERATE | Symlink following allows leaking out-of-bounds YAML files from Argo CD repo-server | introduced 2.4.0, fixed 2.4.1; versions 2.4.0 | 2.4.1 | 2022-06-21 |
| [GHSA-h4w9-6x78-8vrj](https://github.com/advisories/GHSA-h4w9-6x78-8vrj) (CVE-2022-31035) | CRITICAL | Argo CD's external URLs for Deployments can include JavaScript | introduced 0, fixed 2.1.16 | 2.1.16 | 2022-06-21 |
| [GHSA-h4w9-6x78-8vrj](https://github.com/advisories/GHSA-h4w9-6x78-8vrj) (CVE-2022-31035) | CRITICAL | Argo CD's external URLs for Deployments can include JavaScript | introduced 2.2.0, fixed 2.2.10 | 2.2.10 | 2022-06-21 |
| [GHSA-h4w9-6x78-8vrj](https://github.com/advisories/GHSA-h4w9-6x78-8vrj) (CVE-2022-31035) | CRITICAL | Argo CD's external URLs for Deployments can include JavaScript | introduced 2.3.0, fixed 2.3.5 | 2.3.5 | 2022-06-21 |
| [GHSA-h4w9-6x78-8vrj](https://github.com/advisories/GHSA-h4w9-6x78-8vrj) (CVE-2022-31035) | CRITICAL | Argo CD's external URLs for Deployments can include JavaScript | introduced 2.4.0, fixed 2.4.1; versions 2.4.0 | 2.4.1 | 2022-06-21 |
| [GHSA-2m7h-86qq-fp4v](https://github.com/advisories/GHSA-2m7h-86qq-fp4v) (CVE-2022-31034) | HIGH | Insecure entropy in Argo CD's PKCE/Oauth2/OIDC params | introduced 0, fixed 2.1.16 | 2.1.16 | 2022-06-21 |
| [GHSA-2m7h-86qq-fp4v](https://github.com/advisories/GHSA-2m7h-86qq-fp4v) (CVE-2022-31034) | HIGH | Insecure entropy in Argo CD's PKCE/Oauth2/OIDC params | introduced 2.2.0, fixed 2.2.10 | 2.2.10 | 2022-06-21 |
| [GHSA-2m7h-86qq-fp4v](https://github.com/advisories/GHSA-2m7h-86qq-fp4v) (CVE-2022-31034) | HIGH | Insecure entropy in Argo CD's PKCE/Oauth2/OIDC params | introduced 2.3.0, fixed 2.3.5 | 2.3.5 | 2022-06-21 |
| [GHSA-2m7h-86qq-fp4v](https://github.com/advisories/GHSA-2m7h-86qq-fp4v) (CVE-2022-31034) | HIGH | Insecure entropy in Argo CD's PKCE/Oauth2/OIDC params | introduced 2.4.0, fixed 2.4.1; versions 2.4.0 | 2.4.1 | 2022-06-21 |
| [GHSA-r642-gv9p-2wjj](https://github.com/advisories/GHSA-r642-gv9p-2wjj) (CVE-2022-29165) | CRITICAL | Argo CD will blindly trust JWT claims if anonymous access is enabled | introduced 2.3.0, fixed 2.3.4 | 2.3.4 | 2022-05-24 |
| [GHSA-r642-gv9p-2wjj](https://github.com/advisories/GHSA-r642-gv9p-2wjj) (CVE-2022-29165) | CRITICAL | Argo CD will blindly trust JWT claims if anonymous access is enabled | introduced 2.2.0, fixed 2.2.9 | 2.2.9 | 2022-05-24 |
| [GHSA-r642-gv9p-2wjj](https://github.com/advisories/GHSA-r642-gv9p-2wjj) (CVE-2022-29165) | CRITICAL | Argo CD will blindly trust JWT claims if anonymous access is enabled | introduced 0, fixed 2.1.15 | 2.1.15 | 2022-05-24 |
| [GHSA-xmg8-99r8-jc2j](https://github.com/advisories/GHSA-xmg8-99r8-jc2j) (CVE-2022-24905) | MODERATE | Argo CD: Login screen allows message spoofing if SSO is enabled | introduced 2.3.0, fixed 2.3.4 | 2.3.4 | 2022-05-24 |
| [GHSA-xmg8-99r8-jc2j](https://github.com/advisories/GHSA-xmg8-99r8-jc2j) (CVE-2022-24905) | MODERATE | Argo CD: Login screen allows message spoofing if SSO is enabled | introduced 2.2.0, fixed 2.2.9 | 2.2.9 | 2022-05-24 |
| [GHSA-xmg8-99r8-jc2j](https://github.com/advisories/GHSA-xmg8-99r8-jc2j) (CVE-2022-24905) | MODERATE | Argo CD: Login screen allows message spoofing if SSO is enabled | introduced 2.0.0, fixed 2.1.15 | 2.1.15 | 2022-05-24 |
| [GHSA-6gcg-hp2x-q54h](https://github.com/advisories/GHSA-6gcg-hp2x-q54h) (CVE-2022-24904) | MODERATE | Symlink following allows leaking out-of-bound manifests and JSON files from Argo CD repo-server | introduced 0, fixed 2.1.15 | 2.1.15 | 2022-05-23 |
| [GHSA-6gcg-hp2x-q54h](https://github.com/advisories/GHSA-6gcg-hp2x-q54h) (CVE-2022-24904) | MODERATE | Symlink following allows leaking out-of-bound manifests and JSON files from Argo CD repo-server | introduced 2.2.0, fixed 2.2.9 | 2.2.9 | 2022-05-23 |
| [GHSA-6gcg-hp2x-q54h](https://github.com/advisories/GHSA-6gcg-hp2x-q54h) (CVE-2022-24904) | MODERATE | Symlink following allows leaking out-of-bound manifests and JSON files from Argo CD repo-server | introduced 2.3.0, fixed 2.3.4 | 2.3.4 | 2022-05-23 |
| [GHSA-63qx-x74g-jcr7](https://github.com/advisories/GHSA-63qx-x74g-jcr7) (CVE-2022-24348) | HIGH | Path traversal and dereference of symlinks in Argo CD | introduced 0, fixed 2.1.9 | 2.1.9 | 2022-02-07 |
| [GHSA-63qx-x74g-jcr7](https://github.com/advisories/GHSA-63qx-x74g-jcr7) (CVE-2022-24348) | HIGH | Path traversal and dereference of symlinks in Argo CD | introduced 2.2.0, fixed 2.2.4 | 2.2.4 | 2022-02-07 |
| [GHSA-qq5v-f4c3-395c](https://github.com/advisories/GHSA-qq5v-f4c3-395c) (CVE-2021-23347) | MODERATE | Possible XSS when using SSO with the CLI in github.com/argoproj/argo-cd/v2 | introduced 0, fixed 1.7.13 | 1.7.13 | 2021-05-21 |
| [GHSA-qq5v-f4c3-395c](https://github.com/advisories/GHSA-qq5v-f4c3-395c) (CVE-2021-23347) | MODERATE | Possible XSS when using SSO with the CLI in github.com/argoproj/argo-cd/v2 | introduced 1.8.0, fixed 1.8.6 | 1.8.6 | 2021-05-21 |
