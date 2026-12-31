---
id: "ghsa-package-npm-unleash-server"
title: "unleash-server"
aliases:
  - "npm/unleash-server"
  - "unleash-server (npm)"
  - "pkg:npm/unleash-server"
ghsaPackage:
  ecosystem: "npm"
  name: "unleash-server"
  advisories: 11
  high: 4
  moderate: 6
  low: 1
  latest: "2026-09-22"
---

# unleash-server

Security advisories reviewed by GitHub for the npm package unleash-server: 11 advisories (4 high, 6 moderate, 1 low), most recently published 2026-09-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=unleash-server>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-72h8-wp98-7hch](https://github.com/advisories/GHSA-72h8-wp98-7hch) (CVE-2026-77426) | HIGH | Unleash: Missing await on permission check + cross-project IDOR in admin API | introduced 0, fixed 8.0.3 | 8.0.3 | 2026-09-22 |
| [GHSA-5ffh-6f9q-5hhr](https://github.com/advisories/GHSA-5ffh-6f9q-5hhr) (CVE-2026-77425) | MODERATE | Unleash: A project member can reorder activation strategies belonging to any other project / environment (cross-project integrity write), bypassing project RBAC and the audit log | introduced 0, fixed 8.0.3 | 8.0.3 | 2026-09-22 |
| [GHSA-8xcj-9hfr-fh9j](https://github.com/advisories/GHSA-8xcj-9hfr-fh9j) (CVE-2026-76910) | MODERATE | Unleash: Clone-feature lets a user copy a feature from a project they cannot read | introduced 0, fixed 8.0.3 | 8.0.3 | 2026-09-22 |
| [GHSA-7hvx-28gp-mf6j](https://github.com/advisories/GHSA-7hvx-28gp-mf6j) (CVE-2026-76909) | LOW | Unleash: CR-approval email renders user-controlled raw HTML | introduced 0, fixed 8.0.3 | 8.0.3 | 2026-09-22 |
| [GHSA-w4mq-xh27-6xpx](https://github.com/advisories/GHSA-w4mq-xh27-6xpx) (CVE-2026-63466) | MODERATE | Unleash: Global Mustache.escape override disables HTML escaping process-wide, enabling Slack/Teams link-injection via unrestricted username | introduced 0, fixed 8.0.3 | 8.0.3 | 2026-08-21 |
| [GHSA-5vf6-jrqr-78fj](https://github.com/advisories/GHSA-5vf6-jrqr-78fj) (CVE-2026-63004) | MODERATE | Unleash: Addon webhook URL is dialed server-side with no internal-address filtering, enabling SSRF to internal services / cloud metadata and exfiltration of configured request headers | introduced 0, fixed 7.5.2 | 7.5.2 | 2026-08-21 |
| [GHSA-5vf6-jrqr-78fj](https://github.com/advisories/GHSA-5vf6-jrqr-78fj) (CVE-2026-63004) | MODERATE | Unleash: Addon webhook URL is dialed server-side with no internal-address filtering, enabling SSRF to internal services / cloud metadata and exfiltration of configured request headers | introduced 7.6.0, fixed 7.6.5 | 7.6.5 | 2026-08-21 |
| [GHSA-5vf6-jrqr-78fj](https://github.com/advisories/GHSA-5vf6-jrqr-78fj) (CVE-2026-63004) | MODERATE | Unleash: Addon webhook URL is dialed server-side with no internal-address filtering, enabling SSRF to internal services / cloud metadata and exfiltration of configured request headers | introduced 8.0.0, fixed 8.0.2 | 8.0.2 | 2026-08-21 |
| [GHSA-r5pq-6chh-j3xp](https://github.com/advisories/GHSA-r5pq-6chh-j3xp) (CVE-2026-63462) | HIGH | Unleash: Unauthenticated single-request DoS via OpenAPI validation error formatter | introduced 0, fixed 7.5.2 | 7.5.2 | 2026-08-21 |
| [GHSA-r5pq-6chh-j3xp](https://github.com/advisories/GHSA-r5pq-6chh-j3xp) (CVE-2026-63462) | HIGH | Unleash: Unauthenticated single-request DoS via OpenAPI validation error formatter | introduced 7.6.0, fixed 7.6.5 | 7.6.5 | 2026-08-21 |
| [GHSA-r5pq-6chh-j3xp](https://github.com/advisories/GHSA-r5pq-6chh-j3xp) (CVE-2026-63462) | HIGH | Unleash: Unauthenticated single-request DoS via OpenAPI validation error formatter | introduced 8.0.0, fixed 8.0.2 | 8.0.2 | 2026-08-21 |
