---
id: "ghsa-package-go-github.com-argoproj-argo-cd"
title: "github.com/argoproj/argo-cd"
aliases:
  - "Go/github.com/argoproj/argo-cd"
  - "github.com/argoproj/argo-cd (Go)"
  - "pkg:golang/github.com/argoproj/argo-cd"
  - "argo-cd"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/argoproj/argo-cd"
  advisories: 52
  high: 17
  critical: 16
  moderate: 17
  low: 2
  latest: "2026-05-19"
---

# github.com/argoproj/argo-cd

Security advisories reviewed by GitHub for the Go package github.com/argoproj/argo-cd: 52 advisories (16 critical, 17 high, 17 moderate, 2 low), most recently published 2026-05-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fargoproj%2Fargo-cd>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-h98r-wv3h-fr38](https://github.com/advisories/GHSA-h98r-wv3h-fr38) (CVE-2026-45738) | HIGH | Argo CD: Stored XSS in application link annotations enables developer-to-admin privilege escalation | introduced 0, last_affected 1.8.7 |  | 2026-05-19 |
| [GHSA-wp4p-9pxh-cgx2](https://github.com/advisories/GHSA-wp4p-9pxh-cgx2) (CVE-2025-59537) | HIGH | argo-cd vulnerable unauthenticated DoS via malformed Gogs webhook payload | introduced 1.2.0, last_affected 1.8.7 |  | 2025-09-30 |
| [GHSA-f9gq-prrc-hrhc](https://github.com/advisories/GHSA-f9gq-prrc-hrhc) (CVE-2025-59531) | HIGH | Unauthenticated argocd-server panic via a malicious Bitbucket-Server webhook payload | introduced 1.2.0, last_affected 1.8.7 |  | 2025-09-30 |
| [GHSA-2hj5-g64g-fp6p](https://github.com/advisories/GHSA-2hj5-g64g-fp6p) (CVE-2025-47933) | CRITICAL | Argo CD allows cross-site scripting on repositories page | introduced 1.2.0-rc1, last_affected 1.8.7 |  | 2025-05-28 |
| [GHSA-47g2-qmh2-749v](https://github.com/advisories/GHSA-47g2-qmh2-749v) (CVE-2025-23216) | MODERATE | Argo CD does not scrub secret values from patch errors | introduced 0, last_affected 1.8.7 |  | 2025-01-30 |
| [GHSA-jmvp-698c-4x3w](https://github.com/advisories/GHSA-jmvp-698c-4x3w) (CVE-2024-40634) | HIGH | Argo CD Unauthenticated Denial of Service (DoS) Vulnerability via /api/webhook Endpoint | introduced 1.0.0, last_affected 1.8.7 |  | 2024-07-22 |
| [GHSA-3cqf-953p-h5cp](https://github.com/advisories/GHSA-3cqf-953p-h5cp) (CVE-2024-36106) | MODERATE | Argo-cd authenticated users can enumerate clusters by name | introduced 0.11.0, fixed 2.9.17 | 2.9.17 | 2024-06-06 |
| [GHSA-3cqf-953p-h5cp](https://github.com/advisories/GHSA-3cqf-953p-h5cp) (CVE-2024-36106) | MODERATE | Argo-cd authenticated users can enumerate clusters by name | introduced 2.10.0, fixed 2.10.12 | 2.10.12 | 2024-06-06 |
| [GHSA-3cqf-953p-h5cp](https://github.com/advisories/GHSA-3cqf-953p-h5cp) (CVE-2024-36106) | MODERATE | Argo-cd authenticated users can enumerate clusters by name | introduced 2.11.0, fixed 2.11.3 | 2.11.3 | 2024-06-06 |
| [GHSA-9766-5277-j5hr](https://github.com/advisories/GHSA-9766-5277-j5hr) (CVE-2024-31989) | CRITICAL | ArgoCD Vulnerable to Use of Risky or Missing Cryptographic Algorithms in Redis Cache | introduced 0, last_affected 1.8.7 |  | 2024-05-21 |
| [GHSA-6v85-wr92-q4p7](https://github.com/advisories/GHSA-6v85-wr92-q4p7) (CVE-2024-21661) | HIGH | Denial of Service (DoS) Vulnerability Due to Unsafe Array Modification in Multi-threaded Environment | introduced 0, last_affected 1.8.7 |  | 2024-03-18 |
| [GHSA-jwv5-8mqv-g387](https://github.com/advisories/GHSA-jwv5-8mqv-g387) (CVE-2024-28175) | CRITICAL | Cross-site scripting on application summary component | introduced 1.0.0, last_affected 1.8.7 |  | 2024-03-15 |
| [GHSA-g623-jcgg-mhmm](https://github.com/advisories/GHSA-g623-jcgg-mhmm) (CVE-2023-50726) | MODERATE | Users with \`create\` but not \`override\` privileges can perform local sync | introduced 1.2.0-rc1, last_affected 1.8.7 |  | 2024-03-15 |
| [GHSA-92mw-q256-5vwg](https://github.com/advisories/GHSA-92mw-q256-5vwg) (CVE-2024-22424) | HIGH | github.com/argoproj/argo-cd Cross-Site Request Forgery vulnerability | introduced 0.1.0, last_affected 1.8.7 |  | 2024-01-19 |
| [GHSA-6jqw-jwf5-rp8h](https://github.com/advisories/GHSA-6jqw-jwf5-rp8h) (CVE-2023-40026) | MODERATE | Path traversal allows leaking out-of-bound Helm charts from Argo CD repo-server | introduced 0, last_affected 1.8.7 |  | 2023-09-27 |
| [GHSA-2q5c-qw9c-fmvq](https://github.com/advisories/GHSA-2q5c-qw9c-fmvq) (CVE-2022-41354) | MODERATE | Argo CD authenticated but unauthorized users may enumerate Application names via the API | introduced 0.5.0, last_affected 1.8.7 |  | 2023-03-23 |
| [GHSA-3jfq-742w-xg8j](https://github.com/advisories/GHSA-3jfq-742w-xg8j) (CVE-2023-23947) | CRITICAL | Users with any cluster secret update access may update out-of-bounds cluster secrets | introduced 2.3.0, fixed 2.3.17 | 2.3.17 | 2023-02-16 |
| [GHSA-3jfq-742w-xg8j](https://github.com/advisories/GHSA-3jfq-742w-xg8j) (CVE-2023-23947) | CRITICAL | Users with any cluster secret update access may update out-of-bounds cluster secrets | introduced 2.4.0, fixed 2.4.23 | 2.4.23 | 2023-02-16 |
| [GHSA-3jfq-742w-xg8j](https://github.com/advisories/GHSA-3jfq-742w-xg8j) (CVE-2023-23947) | CRITICAL | Users with any cluster secret update access may update out-of-bounds cluster secrets | introduced 2.5.0, fixed 2.5.11 | 2.5.11 | 2023-02-16 |
| [GHSA-3jfq-742w-xg8j](https://github.com/advisories/GHSA-3jfq-742w-xg8j) (CVE-2023-23947) | CRITICAL | Users with any cluster secret update access may update out-of-bounds cluster secrets | introduced 2.6.0, fixed 2.6.2 | 2.6.2 | 2023-02-16 |
| [GHSA-q9hr-j4rf-8fjc](https://github.com/advisories/GHSA-q9hr-j4rf-8fjc) (CVE-2023-22482) | CRITICAL | JWT audience claim is not verified | introduced 1.8.2, fixed 2.3.14 | 2.3.14 | 2023-01-25 |
| [GHSA-q9hr-j4rf-8fjc](https://github.com/advisories/GHSA-q9hr-j4rf-8fjc) (CVE-2023-22482) | CRITICAL | JWT audience claim is not verified | introduced 2.4.0, fixed 2.4.20 | 2.4.20 | 2023-01-25 |
| [GHSA-q9hr-j4rf-8fjc](https://github.com/advisories/GHSA-q9hr-j4rf-8fjc) (CVE-2023-22482) | CRITICAL | JWT audience claim is not verified | introduced 2.5.0, fixed 2.5.8 | 2.5.8 | 2023-01-25 |
| [GHSA-q9hr-j4rf-8fjc](https://github.com/advisories/GHSA-q9hr-j4rf-8fjc) (CVE-2023-22482) | CRITICAL | JWT audience claim is not verified | introduced 2.6.0-rc1, fixed 2.6.0-rc5 | 2.6.0-rc5 | 2023-01-25 |
| [GHSA-96jv-vj39-x4j6](https://github.com/advisories/GHSA-96jv-vj39-x4j6) (CVE-2022-1025) | HIGH | Argo CD improper access control bug can allow malicious user to escalate privileges to admin level | introduced 0.5.0, last_affected 1.8.7 |  | 2022-07-13 |
| [GHSA-pmjg-52h9-72qv](https://github.com/advisories/GHSA-pmjg-52h9-72qv) (CVE-2022-31102) | LOW | Argo CD SSO users vulnerable to Cross-site Scripting | introduced 2.3.0, fixed 2.3.6 | 2.3.6 | 2022-07-12 |
| [GHSA-pmjg-52h9-72qv](https://github.com/advisories/GHSA-pmjg-52h9-72qv) (CVE-2022-31102) | LOW | Argo CD SSO users vulnerable to Cross-site Scripting | introduced 2.4.0, fixed 2.4.5 | 2.4.5 | 2022-07-12 |
| [GHSA-7943-82jg-wmw5](https://github.com/advisories/GHSA-7943-82jg-wmw5) (CVE-2022-31105) | HIGH | Argo CD certificate verification is skipped for connections to OIDC providers | introduced 0.4.0, fixed 2.2.11 | 2.2.11 | 2022-07-12 |
| [GHSA-7943-82jg-wmw5](https://github.com/advisories/GHSA-7943-82jg-wmw5) (CVE-2022-31105) | HIGH | Argo CD certificate verification is skipped for connections to OIDC providers | introduced 2.3.0, fixed 2.3.6 | 2.3.6 | 2022-07-12 |
| [GHSA-7943-82jg-wmw5](https://github.com/advisories/GHSA-7943-82jg-wmw5) (CVE-2022-31105) | HIGH | Argo CD certificate verification is skipped for connections to OIDC providers | introduced 2.4.0, fixed 2.4.5 | 2.4.5 | 2022-07-12 |
| [GHSA-jhqp-vf4w-rpwq](https://github.com/advisories/GHSA-jhqp-vf4w-rpwq) (CVE-2022-31016) | MODERATE | DoS through large manifest files in Argo CD | introduced 0.7.0, fixed 2.1.16 | 2.1.16 | 2022-06-21 |
| [GHSA-q4w5-4gq2-98vm](https://github.com/advisories/GHSA-q4w5-4gq2-98vm) (CVE-2022-31036) | MODERATE | Symlink following allows leaking out-of-bounds YAML files from Argo CD repo-server | introduced 1.3.0, fixed 2.1.16 | 2.1.16 | 2022-06-21 |
| [GHSA-h4w9-6x78-8vrj](https://github.com/advisories/GHSA-h4w9-6x78-8vrj) (CVE-2022-31035) | CRITICAL | Argo CD's external URLs for Deployments can include JavaScript | introduced 1.0.0, fixed 2.1.16 | 2.1.16 | 2022-06-21 |
| [GHSA-2m7h-86qq-fp4v](https://github.com/advisories/GHSA-2m7h-86qq-fp4v) (CVE-2022-31034) | HIGH | Insecure entropy in Argo CD's PKCE/Oauth2/OIDC params | introduced 0.11.0, fixed 2.1.16 | 2.1.16 | 2022-06-21 |
| [GHSA-r642-gv9p-2wjj](https://github.com/advisories/GHSA-r642-gv9p-2wjj) (CVE-2022-29165) | CRITICAL | Argo CD will blindly trust JWT claims if anonymous access is enabled | introduced 0, fixed 2.1.15 | 2.1.15 | 2022-05-24 |
| [GHSA-xj7v-c82w-92q2](https://github.com/advisories/GHSA-xj7v-c82w-92q2) (CVE-2018-21034) | MODERATE | Argo Exposure of Sensitive Information | introduced 0, fixed 1.5.0-rc1 | 1.5.0-rc1 | 2022-05-24 |
| [GHSA-xmg8-99r8-jc2j](https://github.com/advisories/GHSA-xmg8-99r8-jc2j) (CVE-2022-24905) | MODERATE | Argo CD: Login screen allows message spoofing if SSO is enabled | introduced 0, fixed 2.1.15 | 2.1.15 | 2022-05-24 |
| [GHSA-2f5v-8r3f-8pww](https://github.com/advisories/GHSA-2f5v-8r3f-8pww) (CVE-2022-24768) | CRITICAL | Improper access control allows admin privilege escalation in Argo CD | introduced 0.5.0, fixed 2.1.14 | 2.1.14 | 2022-03-24 |
| [GHSA-2f5v-8r3f-8pww](https://github.com/advisories/GHSA-2f5v-8r3f-8pww) (CVE-2022-24768) | CRITICAL | Improper access control allows admin privilege escalation in Argo CD | introduced 2.2.0, fixed 2.2.8 | 2.2.8 | 2022-03-24 |
| [GHSA-2f5v-8r3f-8pww](https://github.com/advisories/GHSA-2f5v-8r3f-8pww) (CVE-2022-24768) | CRITICAL | Improper access control allows admin privilege escalation in Argo CD | introduced 2.3.0, fixed 2.3.2 | 2.3.2 | 2022-03-24 |
| [GHSA-h6h5-6fmq-rh28](https://github.com/advisories/GHSA-h6h5-6fmq-rh28) (CVE-2022-24731) | MODERATE | Path traversal allows leaking out-of-bound files from Argo CD repo-server | introduced 1.5.0, fixed 2.1.11 | 2.1.11 | 2022-03-24 |
| [GHSA-h6h5-6fmq-rh28](https://github.com/advisories/GHSA-h6h5-6fmq-rh28) (CVE-2022-24731) | MODERATE | Path traversal allows leaking out-of-bound files from Argo CD repo-server | introduced 2.2.0, fixed 2.2.6 | 2.2.6 | 2022-03-24 |
| [GHSA-h6h5-6fmq-rh28](https://github.com/advisories/GHSA-h6h5-6fmq-rh28) (CVE-2022-24731) | MODERATE | Path traversal allows leaking out-of-bound files from Argo CD repo-server | introduced 2.3.0-rc1, fixed 2.3.0 | 2.3.0 | 2022-03-24 |
| [GHSA-r9cr-hvjj-496v](https://github.com/advisories/GHSA-r9cr-hvjj-496v) (CVE-2022-24730) | HIGH | Path traversal and improper access control allows leaking out-of-bound files from Argo CD repo-server | introduced 1.3.0, fixed 2.1.11 | 2.1.11 | 2022-03-24 |
| [GHSA-r9cr-hvjj-496v](https://github.com/advisories/GHSA-r9cr-hvjj-496v) (CVE-2022-24730) | HIGH | Path traversal and improper access control allows leaking out-of-bound files from Argo CD repo-server | introduced 2.2.0, fixed 2.2.6 | 2.2.6 | 2022-03-24 |
| [GHSA-r9cr-hvjj-496v](https://github.com/advisories/GHSA-r9cr-hvjj-496v) (CVE-2022-24730) | HIGH | Path traversal and improper access control allows leaking out-of-bound files from Argo CD repo-server | introduced 2.3.0-rc1, fixed 2.3.0 | 2.3.0 | 2022-03-24 |
| [GHSA-63qx-x74g-jcr7](https://github.com/advisories/GHSA-63qx-x74g-jcr7) (CVE-2022-24348) | HIGH | Path traversal and dereference of symlinks in Argo CD | introduced 0, fixed 2.1.9 | 2.1.9 | 2022-02-07 |
| [GHSA-vj54-cjrx-x696](https://github.com/advisories/GHSA-vj54-cjrx-x696) (CVE-2020-11576) | MODERATE | Observable Discrepancy in Argo | introduced 1.5.0, fixed 1.5.1; versions 1.5.0 | 1.5.1 | 2021-12-09 |
| [GHSA-xcqr-9h24-vrgw](https://github.com/advisories/GHSA-xcqr-9h24-vrgw) (CVE-2020-8827) | HIGH | Improper Restriction of Excessive Authentication Attempts in Argo API | introduced 0, fixed 1.5.1 | 1.5.1 | 2021-07-26 |
| [GHSA-h8jc-jmrf-9h8f](https://github.com/advisories/GHSA-h8jc-jmrf-9h8f) (CVE-2020-8828) | HIGH | Argo CD Insecure default administrative password | introduced 0, last_affected 1.8.0 |  | 2021-07-26 |
| [GHSA-6w87-g839-9wv7](https://github.com/advisories/GHSA-6w87-g839-9wv7) | MODERATE | Helm OCI credentials leaked into Argo CD logs | introduced 0, fixed 1.7.14 | 1.7.14 | 2021-05-21 |
| [GHSA-6w87-g839-9wv7](https://github.com/advisories/GHSA-6w87-g839-9wv7) | MODERATE | Helm OCI credentials leaked into Argo CD logs | introduced 1.8.0, fixed 1.8.7 | 1.8.7 | 2021-05-21 |
