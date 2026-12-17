---
id: "ghsa-package-go-github.com-treeverse-lakefs"
title: "github.com/treeverse/lakefs"
aliases:
  - "Go/github.com/treeverse/lakefs"
  - "github.com/treeverse/lakefs (Go)"
  - "pkg:golang/github.com/treeverse/lakefs"
  - "lakefs"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/treeverse/lakefs"
  advisories: 11
  high: 3
  moderate: 8
  latest: "2026-02-13"
---

# github.com/treeverse/lakefs

Security advisories reviewed by GitHub for the Go package github.com/treeverse/lakefs: 11 advisories (3 high, 8 moderate), most recently published 2026-02-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ftreeverse%2Flakefs>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-699m-4v95-rmpm](https://github.com/advisories/GHSA-699m-4v95-rmpm) (CVE-2026-26187) | HIGH | lakeFS vulnerable to path traversal in local block adapter allow cross-namespace and sibling directory access | introduced 0, fixed 1.77.0 | 1.77.0 | 2026-02-13 |
| [GHSA-f2ph-gc9m-q55f](https://github.com/advisories/GHSA-f2ph-gc9m-q55f) (CVE-2025-68671) | MODERATE | lakeFS is Missing Timestamp Validation in S3 Gateway Authentication | introduced 0, fixed 1.75.0 | 1.75.0 | 2026-01-15 |
| [GHSA-h238-5mwf-8xw8](https://github.com/advisories/GHSA-h238-5mwf-8xw8) (CVE-2025-64179) | MODERATE | lakeFS affected by unauthenticated access to API usage metrics | introduced 0, fixed 1.71.0 | 1.71.0 | 2025-11-03 |
| [GHSA-j7jw-28jm-whr6](https://github.com/advisories/GHSA-j7jw-28jm-whr6) (CVE-2025-27100) | MODERATE | lakeFS allows an authenticated user to cause a crash by exhausting server memory | introduced 0, fixed 1.50.0 | 1.50.0 | 2025-02-21 |
| [GHSA-hh33-46q4-hwm2](https://github.com/advisories/GHSA-hh33-46q4-hwm2) (CVE-2024-43784) | MODERATE | Re-creating a deleted user in lakeFS will re-enable previous user credentials that existed prior to its deletion | introduced 0, fixed 1.33.0 | 1.33.0 | 2024-11-26 |
| [GHSA-fvv5-h29g-f6w5](https://github.com/advisories/GHSA-fvv5-h29g-f6w5) | MODERATE | User with ci\:ReadAction permissions and write permissions to one path in a repository may copy objects from any path in the repository | introduced 0.90.0, fixed 1.12.1 | 1.12.1 | 2024-02-22 |
| [GHSA-4rgc-5g6r-2rjf](https://github.com/advisories/GHSA-4rgc-5g6r-2rjf) | HIGH | lakeFS logs S3 credentials in plain text | introduced 0, fixed 0.101.0 | 0.101.0 | 2023-12-12 |
| [GHSA-26hr-q2wp-rvc5](https://github.com/advisories/GHSA-26hr-q2wp-rvc5) | MODERATE | User with permission to write actions can impersonate another user when auth token is configured in environment variable | introduced 0, fixed 1.3.1 | 1.3.1 | 2023-12-12 |
| [GHSA-9phh-r37v-34wh](https://github.com/advisories/GHSA-9phh-r37v-34wh) | MODERATE | lakeFS vulnerable to Arbitrary JavaScript Injection via Direct Link to HTML Files | introduced 0, fixed 0.106.0 | 0.106.0 | 2023-08-14 |
| [GHSA-28q9-9c3g-v3f9](https://github.com/advisories/GHSA-28q9-9c3g-v3f9) | HIGH | lakeFS vulnerable to authenticated users deleting files they are not authorized to delete | introduced 0, fixed 0.82.0 | 0.82.0 | 2022-09-23 |
| [GHSA-m836-gxwq-j2pm](https://github.com/advisories/GHSA-m836-gxwq-j2pm) | MODERATE | Improper Access Control in github.com/treeverse/lakefs | introduced 0, fixed 0.53.1 | 0.53.1 | 2021-10-28 |
