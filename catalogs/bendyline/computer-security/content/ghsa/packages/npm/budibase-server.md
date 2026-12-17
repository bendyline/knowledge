---
id: "ghsa-package-npm-budibase-server"
title: "@budibase/server"
aliases:
  - "npm/@budibase/server"
  - "@budibase/server (npm)"
  - "pkg:npm/@budibase/server"
ghsaPackage:
  ecosystem: "npm"
  name: "@budibase/server"
  advisories: 44
  high: 29
  moderate: 7
  critical: 8
  latest: "2026-11-20"
---

# @budibase/server

Security advisories reviewed by GitHub for the npm package @budibase/server: 44 advisories (8 critical, 29 high, 7 moderate), most recently published 2026-11-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40budibase%2Fserver>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-25qc-m4pw-2w8r](../../2026/11/GHSA-25qc-m4pw-2w8r.md) (CVE-2026-122247) | HIGH | Budibase: Unauthenticated global-admin & database creation via tenant-confusion bypass of the one-time init guard (\`POST /api/global/users/init\`) | introduced 0, last_affected 3.38.1 |  | 2026-11-20 |
| [GHSA-r2q3-7m4h-63qg](../../2026/11/GHSA-r2q3-7m4h-63qg.md) (CVE-2026-122244) | HIGH | Budibase: Cross-privilege Stored XSS in the Budibase Builder via broken HTML-escaping in \`jsonFormatter.format()\` rendered through \`\{@html\}\` in the CSP-less Builder origin | introduced 0, last_affected 3.38.1 |  | 2026-11-20 |
| [GHSA-6x9p-4r67-5gjx](https://github.com/advisories/GHSA-6x9p-4r67-5gjx) (CVE-2026-54356) | HIGH | Budibase authenticated arbitrary S3 signed upload URL issuance via \`/api/attachments/\:datasourceId/url\` | introduced 0, last_affected 3.38.1 |  | 2026-08-26 |
| [GHSA-5fpj-28rv-84r7](https://github.com/advisories/GHSA-5fpj-28rv-84r7) (CVE-2026-35219) | HIGH | Budibase: SSRF in Automation Steps - Webhook, Zapier, N8N, Slack, Discord Bypass IP Blacklist | introduced 0, fixed 3.41.3 | 3.41.3 | 2026-08-14 |
| [GHSA-hfhx-w8p8-4hc7](https://github.com/advisories/GHSA-hfhx-w8p8-4hc7) (CVE-2026-73307) | MODERATE | Budibase: SSRF via bare fetch() in uploadUrl during AI table generation | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-v42f-v8xc-j435](https://github.com/advisories/GHSA-v42f-v8xc-j435) (CVE-2026-73410) | HIGH | Budibase: SSRF via DNS rebinding in the REST datasource integration | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-pmpg-2mxq-6xwr](https://github.com/advisories/GHSA-pmpg-2mxq-6xwr) | HIGH | Budibase: NoSQL injection in MongoDB integration: collection dump, \$where JS exec, cross-collection pivot, arbitrary update/delete | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-cr7p-cr3q-h5cm](https://github.com/advisories/GHSA-cr7p-cr3q-h5cm) (CVE-2026-73306) | MODERATE | Budibase: Account Enumeration via Login Lockout Response Differential | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-pvcr-8mvp-w8qr](https://github.com/advisories/GHSA-pvcr-8mvp-w8qr) | HIGH | Budibase: Chat-Link Handoff Identity Confusion (Same-Tenant Account-Link CSRF) | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-2xgg-r2wc-c5r2](https://github.com/advisories/GHSA-2xgg-r2wc-c5r2) | HIGH | Budibase: MySQL DESCRIBE Backtick Injection via multipleStatements in Database Connector | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-qw6m-8fw2-2v64](https://github.com/advisories/GHSA-qw6m-8fw2-2v64) | HIGH | Budibase: NoSQL Injection via JSON Parameter Interpolation in MongoDB Query Execution | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-gh4h-34gr-87r7](https://github.com/advisories/GHSA-gh4h-34gr-87r7) (CVE-2026-73308) | MODERATE | Budibase: OAuth2 Token Disclosure via Automation Test Results Broadcast to Other Builders | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-hr66-5mqr-8mpx](https://github.com/advisories/GHSA-hr66-5mqr-8mpx) (CVE-2026-73406) | HIGH | Budibase: Unauthenticated user information disclosure via public tenant user lookup endpoint | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-mqhr-6j6h-74p5](https://github.com/advisories/GHSA-mqhr-6j6h-74p5) | CRITICAL | Budibase: Unauthenticated REST Datasource Credential Theft via Cross-Origin Auth Leak | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-hp6v-6jw7-gv2f](https://github.com/advisories/GHSA-hp6v-6jw7-gv2f) (CVE-2026-73302) | CRITICAL | Budibase: OIDC SSO account takeover: incoming identity linked by email without checking email_verified | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-xg5g-26x8-cvf4](https://github.com/advisories/GHSA-xg5g-26x8-cvf4) | HIGH | Budibase: DNS rebinding SSRF bypasses remain in OpenAPI import and REST query execution | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-xcx6-4f2g-hhgx](https://github.com/advisories/GHSA-xcx6-4f2g-hhgx) | HIGH | Budibase: S3 presigned URL endpoint authorization regression in v3.39.4 allows BASIC users to obtain S3 PutObject presigned URLs | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-ppr4-5f46-j9c6](https://github.com/advisories/GHSA-ppr4-5f46-j9c6) (CVE-2026-73409) | HIGH | Budibase: Server Filesystem Existence/Read Oracle via Builder-Controlled MongoDB tlsCertificateKeyFile | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-q6x4-v3qx-85qw](https://github.com/advisories/GHSA-q6x4-v3qx-85qw) (CVE-2026-73300) | CRITICAL | Budibase: SQL Injection via \`multipleStatements: true\` | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-c8vc-7pv3-g98p](https://github.com/advisories/GHSA-c8vc-7pv3-g98p) (CVE-2026-73303) | HIGH | Budibase: Email Change IDOR via POST /api/v2/email allows full Account Takeover (accountId not validated against session) | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-fcrw-f7gg-6g9f](https://github.com/advisories/GHSA-fcrw-f7gg-6g9f) (CVE-2026-73304) | MODERATE | Budibase: SSO OAuth2 Token Leakage via User Metadata Endpoints to Power-Role Users | introduced 0, fixed 3.39.25 | 3.39.25 | 2026-07-24 |
| [GHSA-4qcj-m5wp-jmf4](https://github.com/advisories/GHSA-4qcj-m5wp-jmf4) (CVE-2026-73301) | MODERATE | Budibase: Missing RBAC on GET /api/global/groups allows BASIC users to enumerate all tenant groups and role mappings | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-j9fc-w3mr-x6mv](https://github.com/advisories/GHSA-j9fc-w3mr-x6mv) (CVE-2026-73305) | HIGH | Budibase: Privilege escalation via public role assignment API missing app-level authorization | introduced 0, last_affected 3.38.1 |  | 2026-07-24 |
| [GHSA-8qv3-p479-cj62](https://github.com/advisories/GHSA-8qv3-p479-cj62) (CVE-2026-54350) | CRITICAL | Budibase has nonymous NoSQL operator injection via published-app query templates | introduced 0, fixed 3.39.12 | 3.39.12 | 2026-06-23 |
| [GHSA-w7mq-r738-x278](https://github.com/advisories/GHSA-w7mq-r738-x278) (CVE-2026-54352) | CRITICAL | Budibase has arbitrary file read by workspace-builder via PWA-zip symlink upload | introduced 0, fixed 3.39.9 | 3.39.9 | 2026-06-22 |
| [GHSA-rgvg-3wpc-h44p](https://github.com/advisories/GHSA-rgvg-3wpc-h44p) (CVE-2026-54351) | HIGH | Budibase: Mass Assignment in Webhook Trigger Allows Cross-Workspace Automation Execution via appId Override | introduced 0, fixed 3.39.9 | 3.39.9 | 2026-06-22 |
| [GHSA-35c4-rvc8-frhm](https://github.com/advisories/GHSA-35c4-rvc8-frhm) (CVE-2026-50137) | HIGH | Budibase: POST /api/attachments/\:datasourceId/url is unauthenticated and lets anonymous callers mint S3 PUT pre-signed URLs using stored datasource IAM credentials | introduced 0, fixed 3.39.0 | 3.39.0 | 2026-06-22 |
| [GHSA-jj36-r9w3-3pfh](https://github.com/advisories/GHSA-jj36-r9w3-3pfh) (CVE-2026-50136) | HIGH | Budibase: Unauthenticated S3 signed upload URL generation allows arbitrary writes with stored datasource credentials | introduced 0, fixed 3.39.2 | 3.39.2 | 2026-06-22 |
| [GHSA-v7j5-vc4m-723w](https://github.com/advisories/GHSA-v7j5-vc4m-723w) (CVE-2026-50132) | HIGH | Budibase has an Account Impersonation Issue — Chat Identity Link Hijacking via Missing Consent & CSRF | introduced 0, fixed 3.39.0 | 3.39.0 | 2026-06-22 |
| [GHSA-4q6h-8p4v-67vq](https://github.com/advisories/GHSA-4q6h-8p4v-67vq) (CVE-2026-48153) | HIGH | Budibase: SSRF via OAuth2 token endpoint URL reaches internal hosts and cloud metadata | introduced 0, fixed 3.39.0 | 3.39.0 | 2026-06-22 |
| [GHSA-3gp5-q4jw-3v94](https://github.com/advisories/GHSA-3gp5-q4jw-3v94) (CVE-2026-48152) | HIGH | Budibase: Basic app users can exfiltrate stored REST datasource auth by rewriting datasource base URL | introduced 0, fixed 3.39.0 | 3.39.0 | 2026-06-12 |
| [GHSA-qhv3-wjg8-6fx6](https://github.com/advisories/GHSA-qhv3-wjg8-6fx6) (CVE-2026-48151) | HIGH | Budibase: Webhook schema endpoint authorization bypass allows unauthenticated mutation of webhook and automation schema | introduced 0, fixed 3.39.0 | 3.39.0 | 2026-06-12 |
| [GHSA-6xp4-cf37-ppjh](https://github.com/advisories/GHSA-6xp4-cf37-ppjh) (CVE-2026-48150) | CRITICAL | Budibase: Workspace-scoped builder escalates to global admin via /api/public/v1/roles/assign | introduced 0, fixed 3.39.0 | 3.39.0 | 2026-06-12 |
| [GHSA-cv96-5348-p5p8](https://github.com/advisories/GHSA-cv96-5348-p5p8) (CVE-2026-48148) | MODERATE | Budibase: Unvalidated VectorDB Host Parameter Enables SSRF | introduced 0, fixed 3.35.3 | 3.35.3 | 2026-06-12 |
| [GHSA-g6qx-g4pr-92v7](https://github.com/advisories/GHSA-g6qx-g4pr-92v7) (CVE-2026-48146) | HIGH | Budibase: SSRF via OAuth2 Config Validation — Missing fetchWithBlacklist Protection | introduced 0, fixed 3.39.0 | 3.39.0 | 2026-06-12 |
| [GHSA-363w-hvwh-w7m6](https://github.com/advisories/GHSA-363w-hvwh-w7m6) (CVE-2026-45719) | MODERATE | Budibase: CouchDB Reduce Injection via Unsanitized Calculation Parameter in V1 Views API | introduced 0, fixed 3.38.1 | 3.38.1 | 2026-05-18 |
| [GHSA-44m2-crh7-f4q2](https://github.com/advisories/GHSA-44m2-crh7-f4q2) (CVE-2026-45717) | HIGH | Budibase: \`PUT /api/datasources/\:datasourceId\` is protected only by \`TABLE/READ\` permission instead of builder access, allowing any authenticated app user to overwrite datasource connection parameters including host, port, and URL | introduced 0, fixed 3.38.1 | 3.38.1 | 2026-05-15 |
| [GHSA-fgqv-jh4g-pvg2](https://github.com/advisories/GHSA-fgqv-jh4g-pvg2) (CVE-2026-45715) | HIGH | Budibase: SSRF Bypass via HTTP Redirect in REST Datasource Integration | introduced 0, fixed 3.38.1 | 3.38.1 | 2026-05-15 |
| [GHSA-rpj4-7x2v-wjrf](https://github.com/advisories/GHSA-rpj4-7x2v-wjrf) (CVE-2026-45548) | HIGH | Budibase: SSRF in AI Extract File Automation Step via Missing IP Blacklist Validation | introduced 0, fixed 3.34.8 | 3.34.8 | 2026-05-15 |
| [GHSA-fcm4-4pj2-m5hf](https://github.com/advisories/GHSA-fcm4-4pj2-m5hf) (CVE-2026-35216) | CRITICAL | Budibase: Unauthenticated Remote Code Execution via Webhook Trigger and Bash Automation Step | introduced 0, fixed 3.33.4 | 3.33.4 | 2026-04-04 |
| [GHSA-2wfh-rcwf-wh23](https://github.com/advisories/GHSA-2wfh-rcwf-wh23) (CVE-2026-35214) | HIGH | Budibase: Path traversal in plugin file upload enables arbitrary directory deletion and file write | introduced 0, fixed 3.33.4 | 3.33.4 | 2026-04-04 |
| [GHSA-gjw9-34gf-rp6m](https://github.com/advisories/GHSA-gjw9-34gf-rp6m) (CVE-2026-25044) | HIGH | Budibase: Command Injection in Bash Automation Step | introduced 0, fixed 3.33.4 | 3.33.4 | 2026-04-03 |
| [GHSA-726g-59wr-cj4c](https://github.com/advisories/GHSA-726g-59wr-cj4c) (CVE-2026-25041) | HIGH | @budibase/server: Command Injection in PostgreSQL Dump Command | introduced 0, fixed 3.23.32 | 3.23.32 | 2026-03-09 |
| [GHSA-4g2x-vq5p-5vj6](https://github.com/advisories/GHSA-4g2x-vq5p-5vj6) | CRITICAL | Budibase affected by VM2 Constructor Escape Vulnerability | introduced 0, fixed 2.20.0 | 2.20.0 | 2024-03-01 |
