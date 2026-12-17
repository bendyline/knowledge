---
id: "ghsa-package-go-github.com-openfga-openfga"
title: "github.com/openfga/openfga"
aliases:
  - "Go/github.com/openfga/openfga"
  - "github.com/openfga/openfga (Go)"
  - "pkg:golang/github.com/openfga/openfga"
  - "openfga"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/openfga/openfga"
  advisories: 28
  high: 5
  moderate: 22
  low: 1
  latest: "2026-12-01"
---

# github.com/openfga/openfga

Security advisories reviewed by GitHub for the Go package github.com/openfga/openfga: 28 advisories (5 high, 22 moderate, 1 low), most recently published 2026-12-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fopenfga%2Fopenfga>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-637h-v79h-mvqf](../../2026/12/GHSA-637h-v79h-mvqf.md) (CVE-2026-137181) | HIGH | OpenFGA: Request timeouts can cause OpenFGA to grant unauthorized access | introduced 1.10.3, fixed 1.23.0 | 1.23.0 | 2026-12-01 |
| [GHSA-g3pg-frfm-pr2m](https://github.com/advisories/GHSA-g3pg-frfm-pr2m) (CVE-2026-61709) | MODERATE | OpenFGA: ListUsers returns a deliberately-excluded user when a \`but not\` exclusion under a type-bound wildcard is intersected (\`and\`) with another relation that also grants that user | introduced 0, fixed 1.18.1 | 1.18.1 | 2026-09-16 |
| [GHSA-hcxc-wf8j-23hv](https://github.com/advisories/GHSA-hcxc-wf8j-23hv) (CVE-2026-55689) | MODERATE | OpenFGA: OIDC audience validation skipped when --authn-oidc-audience is unset | introduced 0, fixed 1.18.0 | 1.18.0 | 2026-06-19 |
| [GHSA-cf98-j28v-49v6](https://github.com/advisories/GHSA-cf98-j28v-49v6) (CVE-2026-55170) | LOW | OpenFGA Improper Policy Enforcement | introduced 0, fixed 1.18.0 | 1.18.0 | 2026-06-18 |
| [GHSA-8396-jffm-qx4w](https://github.com/advisories/GHSA-8396-jffm-qx4w) (CVE-2026-48096) | MODERATE | OpenFGA has cache-key delimiter injection in shared-iterator and v2 iterator that caches enables intra-store authorization-decision poisoning | introduced 0, fixed 1.16.0 | 1.16.0 | 2026-06-11 |
| [GHSA-57j5-qwp2-vqp6](https://github.com/advisories/GHSA-57j5-qwp2-vqp6) (CVE-2026-41131) | MODERATE | OpenFGA has Improper Policy Enforcement | introduced 0, fixed 1.14.1 | 1.14.1 | 2026-04-22 |
| [GHSA-68m9-983m-f3v5](https://github.com/advisories/GHSA-68m9-983m-f3v5) (CVE-2026-40293) | MODERATE | OpenFGA: Unauthenticated playground endpoint discloses preshared API key in HTML response | introduced 0.1.4, fixed 1.14.0 | 1.14.0 | 2026-04-08 |
| [GHSA-jwvj-g8pc-cx45](https://github.com/advisories/GHSA-jwvj-g8pc-cx45) (CVE-2026-34972) | MODERATE | OpenFGA's BatchCheck within-request deduplication produces incorrect authorization decisions via list-value cache-key collision | introduced 1.8.0, fixed 1.14.0 | 1.14.0 | 2026-04-07 |
| [GHSA-h6c8-cww8-35hf](https://github.com/advisories/GHSA-h6c8-cww8-35hf) (CVE-2026-33729) | MODERATE | OpenFGA has an Authorization Bypass through cached keys | introduced 0, fixed 1.13.1 | 1.13.1 | 2026-03-26 |
| [GHSA-jq9f-gm9w-rwm9](https://github.com/advisories/GHSA-jq9f-gm9w-rwm9) (CVE-2026-24851) | MODERATE | OpenFGA Improper Policy Enforcement | introduced 1.8.5, fixed 1.11.3 | 1.11.3 | 2026-02-05 |
| [GHSA-2c64-vmv2-hgfc](https://github.com/advisories/GHSA-2c64-vmv2-hgfc) (CVE-2025-64751) | MODERATE | OpenFGA Improper Policy Enforcement | introduced 1.4.0, fixed 1.11.1 | 1.11.1 | 2025-11-20 |
| [GHSA-mgh9-4mwp-fg55](https://github.com/advisories/GHSA-mgh9-4mwp-fg55) (CVE-2025-55213) | MODERATE | OpenFGA Authorization Bypass | introduced 1.9.3, fixed 1.9.5 | 1.9.5 | 2025-08-18 |
| [GHSA-c72g-53hw-82q7](https://github.com/advisories/GHSA-c72g-53hw-82q7) (CVE-2025-48371) | MODERATE | OpenFGA Authorization Bypass | introduced 1.8.0, fixed 1.8.13 | 1.8.13 | 2025-05-23 |
| [GHSA-w222-m46c-mgh6](https://github.com/advisories/GHSA-w222-m46c-mgh6) (CVE-2025-46331) | MODERATE | OpenFGA Authorization Bypass | introduced 1.3.6, fixed 1.8.11 | 1.8.11 | 2025-04-30 |
| [GHSA-g4v5-6f5p-m38j](https://github.com/advisories/GHSA-g4v5-6f5p-m38j) (CVE-2025-25196) | MODERATE | OpenFGA Authorization Bypass | introduced 0, fixed 1.8.5 | 1.8.5 | 2025-02-19 |
| [GHSA-32q6-rr98-cjqv](https://github.com/advisories/GHSA-32q6-rr98-cjqv) (CVE-2024-56323) | MODERATE | OpenFGA Authorization Bypass | introduced 1.3.8, fixed 1.8.3 | 1.8.3 | 2025-01-13 |
| [GHSA-3f6g-m4hr-59h8](https://github.com/advisories/GHSA-3f6g-m4hr-59h8) (CVE-2024-42473) | HIGH | OpenFGA Authorization Bypass | introduced 1.5.7, fixed 1.5.9 | 1.5.9 | 2024-08-09 |
| [GHSA-8cph-m685-6v6r](https://github.com/advisories/GHSA-8cph-m685-6v6r) (CVE-2024-31452) | HIGH | OpenFGA Authorization Bypass | introduced 1.5.0, fixed 1.5.3 | 1.5.3 | 2024-04-16 |
| [GHSA-rxpw-85vw-fx87](https://github.com/advisories/GHSA-rxpw-85vw-fx87) (CVE-2024-23820) | MODERATE | OpenFGA denial of service | introduced 0, fixed 1.4.3 | 1.4.3 | 2024-01-26 |
| [GHSA-hr4f-6jh8-f2vq](https://github.com/advisories/GHSA-hr4f-6jh8-f2vq) (CVE-2023-45810) | HIGH | OpenFGA DoS vulnerability | introduced 0, fixed 1.3.4 | 1.3.4 | 2023-10-18 |
| [GHSA-2hm9-h873-pgqh](https://github.com/advisories/GHSA-2hm9-h873-pgqh) (CVE-2023-43645) | MODERATE | OpenFGA Vulnerable to DoS from circular relationship definitions | introduced 0, fixed 1.3.2 | 1.3.2 | 2023-09-28 |
| [GHSA-jcf2-mxr2-gmqp](https://github.com/advisories/GHSA-jcf2-mxr2-gmqp) (CVE-2023-40579) | MODERATE | OpenFGA Authorization Bypass | introduced 0, fixed 1.3.1 | 1.3.1 | 2023-08-25 |
| [GHSA-hr9r-8phq-5x8j](https://github.com/advisories/GHSA-hr9r-8phq-5x8j) (CVE-2023-35933) | MODERATE | OpenFGA vulnerable to denial of service due to circular relationship | introduced 0, fixed 1.1.1 | 1.1.1 | 2023-06-28 |
| [GHSA-m3q4-7qmj-657m](https://github.com/advisories/GHSA-m3q4-7qmj-657m) (CVE-2022-23542) | HIGH | OpenFGA Authorization Bypass | introduced 0.3.0, fixed 0.3.1; versions 0.3.0 | 0.3.1 | 2022-12-20 |
| [GHSA-3gfj-fxx4-f22w](https://github.com/advisories/GHSA-3gfj-fxx4-f22w) (CVE-2022-39352) | MODERATE | OpenFGA Authorization Bypass | introduced 0, fixed 0.2.5 | 0.2.5 | 2022-11-08 |
| [GHSA-vj4m-83m8-xpw5](https://github.com/advisories/GHSA-vj4m-83m8-xpw5) (CVE-2022-39341) | MODERATE | OpenFGA Authorization Bypass via tupleset wildcard | introduced 0, fixed 0.2.4 | 0.2.4 | 2022-10-25 |
| [GHSA-f4mm-2r69-mg5f](https://github.com/advisories/GHSA-f4mm-2r69-mg5f) (CVE-2022-39342) | MODERATE | OpenFGA Authorization Bypass | introduced 0, fixed 0.2.4 | 0.2.4 | 2022-10-25 |
| [GHSA-95x7-mh78-7w2r](https://github.com/advisories/GHSA-95x7-mh78-7w2r) (CVE-2022-39340) | MODERATE | OpenFGA subject to Information Disclosure via streamed-list-objects endpoint | introduced 0, fixed 0.2.4 | 0.2.4 | 2022-10-25 |
