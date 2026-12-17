---
id: "ghsa-package-pypi-sentry"
title: "sentry"
aliases:
  - "PyPI/sentry"
  - "sentry (PyPI)"
  - "pkg:pypi/sentry"
ghsaPackage:
  ecosystem: "PyPI"
  name: "sentry"
  advisories: 16
  high: 8
  critical: 3
  moderate: 4
  low: 1
  latest: "2026-05-10"
---

# sentry

Security advisories reviewed by GitHub for the PyPI package sentry: 16 advisories (3 critical, 8 high, 4 moderate, 1 low), most recently published 2026-05-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=sentry>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-444r-2whx-3685](https://github.com/advisories/GHSA-444r-2whx-3685) (CVE-2021-47935) | HIGH | Sentry: Superusers can execute arbitrary commands by injecting malicious pickle-serialized objects through audit log entry data parameter | introduced 0, fixed 8.1.4 | 8.1.4 | 2026-05-10 |
| [GHSA-444r-2whx-3685](https://github.com/advisories/GHSA-444r-2whx-3685) (CVE-2021-47935) | HIGH | Sentry: Superusers can execute arbitrary commands by injecting malicious pickle-serialized objects through audit log entry data parameter | introduced 8.2.0, fixed 8.2.2 | 8.2.2 | 2026-05-10 |
| [GHSA-rcmw-7mc7-3rj7](https://github.com/advisories/GHSA-rcmw-7mc7-3rj7) (CVE-2026-42354) | CRITICAL | Sentry's improper authentication on SAML SSO process allows user identity linking | introduced 21.12.0, fixed 26.4.1 | 26.4.1 | 2026-04-30 |
| [GHSA-ggmg-cqg6-j45g](https://github.com/advisories/GHSA-ggmg-cqg6-j45g) (CVE-2026-27197) | CRITICAL | Sentry: Improper authentication on SAML SSO process allows user identity linking | introduced 21.12.0 |  | 2026-04-17 |
| [GHSA-7pq6-v88g-wf3w](https://github.com/advisories/GHSA-7pq6-v88g-wf3w) (CVE-2025-22146) | CRITICAL | Sentry's improper authentication on SAML SSO process allows user impersonation | introduced 21.12.0, fixed 25.1.0 | 25.1.0 | 2025-01-15 |
| [GHSA-v5h2-q2w4-gpcx](https://github.com/advisories/GHSA-v5h2-q2w4-gpcx) (CVE-2024-53253) | MODERATE | Sentry improper error handling leaks Application Integration Client Secret | introduced 24.11.0, fixed 24.11.1; versions 24.11.0 | 24.11.1 | 2024-11-22 |
| [GHSA-v345-w9f2-mpm5](https://github.com/advisories/GHSA-v345-w9f2-mpm5) (CVE-2024-45606) | HIGH | Sentry improperly authorizes muting of alert rules | introduced 23.4.0, fixed 24.9.0 | 24.9.0 | 2024-09-17 |
| [GHSA-54m3-95j9-v89j](https://github.com/advisories/GHSA-54m3-95j9-v89j) (CVE-2024-45605) | HIGH | Sentry improperly authorizes deletion of user issue alert notifications | introduced 23.9.0, fixed 24.9.0 | 24.9.0 | 2024-09-17 |
| [GHSA-fm88-hc3v-3www](https://github.com/advisories/GHSA-fm88-hc3v-3www) (CVE-2024-41656) | HIGH | Sentry vulnerable to stored Cross-Site Scripting (XSS) | introduced 10.0.0, fixed 24.7.1 | 24.7.1 | 2024-07-23 |
| [GHSA-c2g2-gx4j-rj3j](https://github.com/advisories/GHSA-c2g2-gx4j-rj3j) (CVE-2024-35196) | LOW | Slack integration leaks sensitive information in logs | introduced 24.3.0, fixed 24.5.0 | 24.5.0 | 2024-06-02 |
| [GHSA-6cjm-4pxw-7xp9](https://github.com/advisories/GHSA-6cjm-4pxw-7xp9) (CVE-2024-32474) | HIGH | Sentry vulnerable to leaking superuser cleartext password in logs | introduced 24.3.0, fixed 24.4.1 | 24.4.1 | 2024-04-18 |
| [GHSA-hgj4-h2x3-rfx4](https://github.com/advisories/GHSA-hgj4-h2x3-rfx4) (CVE-2023-39531) | MODERATE | Sentry vulnerable to incorrect credential validation on OAuth token requests | introduced 10.0.0, fixed 23.7.2 | 23.7.2 | 2023-08-09 |
| [GHSA-9jcq-jf57-c62c](https://github.com/advisories/GHSA-9jcq-jf57-c62c) (CVE-2023-39349) | HIGH | Privilege escalation via ApiTokensEndpoint | introduced 22.1.0, fixed 23.7.2 | 23.7.2 | 2023-08-08 |
| [GHSA-m4hc-m2v6-hfw8](https://github.com/advisories/GHSA-m4hc-m2v6-hfw8) (CVE-2023-36826) | HIGH | Improper authorization on debug and artifact file downloads | introduced 8.21.0, fixed 23.5.2 | 23.5.2 | 2023-07-25 |
| [GHSA-4xqm-4p72-87h6](https://github.com/advisories/GHSA-4xqm-4p72-87h6) (CVE-2023-36829) | MODERATE | Sentry CORS misconfiguration | introduced 23.6.0, fixed 23.6.2 | 23.6.2 | 2023-07-06 |
| [GHSA-jv85-mqxj-3f9j](https://github.com/advisories/GHSA-jv85-mqxj-3f9j) (CVE-2022-23485) | MODERATE | Sentry vulnerable to invite code reuse via cookie manipulation | introduced 20.6.0, fixed 22.11.0 | 22.11.0 | 2022-12-12 |
