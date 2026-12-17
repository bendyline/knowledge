---
id: "ghsa-package-npm-keystone-6-core"
title: "@keystone-6/core"
aliases:
  - "npm/@keystone-6/core"
  - "@keystone-6/core (npm)"
  - "pkg:npm/@keystone-6/core"
ghsaPackage:
  ecosystem: "npm"
  name: "@keystone-6/core"
  advisories: 8
  high: 1
  low: 3
  moderate: 2
  critical: 2
  latest: "2026-08-21"
---

# @keystone-6/core

Security advisories reviewed by GitHub for the npm package @keystone-6/core: 8 advisories (2 critical, 1 high, 2 moderate, 3 low), most recently published 2026-08-21. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40keystone-6%2Fcore>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-cqmq-8755-7xvh](https://github.com/advisories/GHSA-cqmq-8755-7xvh) (CVE-2026-63421) | HIGH | Keystone vulnerable to \`graphql.maxTake\` bypass with negative \`take\` | introduced 0, fixed 6.5.3 | 6.5.3 | 2026-08-21 |
| [GHSA-45jq-c8xm-jfw9](https://github.com/advisories/GHSA-45jq-c8xm-jfw9) (CVE-2026-10802) | LOW | Keystone: GraphQL API Endpoint Lacks Query Depth Limits | introduced 0, last_affected 6.5.3 |  | 2026-06-04 |
| [GHSA-cgcg-q9jh-5pr2](https://github.com/advisories/GHSA-cgcg-q9jh-5pr2) (CVE-2026-33326) | MODERATE | @keystone-6/core: \`isFilterable\` bypass via \`cursor\` parameter in findMany (CVE-2025-46720 incomplete fix) | introduced 0, fixed 6.5.2 | 6.5.2 | 2026-03-19 |
| [GHSA-hg9m-67mm-7pg3](https://github.com/advisories/GHSA-hg9m-67mm-7pg3) (CVE-2025-46720) | LOW | Keystone has an unintended \`isFilterable\` bypass that can be used as an oracle to match hidden fields | introduced 0, fixed 6.5.0 | 6.5.0 | 2025-05-05 |
| [GHSA-9cvc-v7wm-992c](https://github.com/advisories/GHSA-9cvc-v7wm-992c) (CVE-2023-40027) | MODERATE | When \`ui.isAccessAllowed\` is \`undefined\`, the \`adminMeta\` GraphQL query is publicly accessible | introduced 0, fixed 5.5.1 | 5.5.1 | 2023-08-15 |
| [GHSA-5fp6-4xw3-xqq3](https://github.com/advisories/GHSA-5fp6-4xw3-xqq3) | LOW | @keystone-6/core's bundled cuid package known to be insecure | introduced 0, last_affected 5.3.1 |  | 2023-06-12 |
| [GHSA-25mx-2mxm-6343](https://github.com/advisories/GHSA-25mx-2mxm-6343) (CVE-2022-39382) | CRITICAL | @keystone-6/core's NODE_ENV defaults to development with esbuild | introduced 3.0.0, fixed 3.0.2 | 3.0.2 | 2022-11-03 |
| [GHSA-6mhr-52mv-6v6f](https://github.com/advisories/GHSA-6mhr-52mv-6v6f) (CVE-2022-39322) | CRITICAL | Field-level access-control bypass for multiselect field | introduced 2.2.0, fixed 2.3.1 | 2.3.1 | 2022-10-18 |
