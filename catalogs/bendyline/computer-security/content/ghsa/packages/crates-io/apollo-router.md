---
id: "ghsa-package-crates-io-apollo-router"
title: "apollo-router"
aliases:
  - "crates.io/apollo-router"
  - "apollo-router (crates.io)"
  - "pkg:cargo/apollo-router"
ghsaPackage:
  ecosystem: "crates.io"
  name: "apollo-router"
  advisories: 29
  high: 20
  moderate: 8
  critical: 1
  latest: "2026-12-09"
---

# apollo-router

Security advisories reviewed by GitHub for the crates.io package apollo-router: 29 advisories (1 critical, 20 high, 8 moderate), most recently published 2026-12-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=apollo-router>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gr6h-4wpf-xp52](../../2026/12/GHSA-gr6h-4wpf-xp52.md) (CVE-2026-102287) | HIGH | Apollo Router: Stack overflow (DoS) in query planner via duplicate \`@defer\` labels | introduced 2.11.0, fixed 2.16.1 | 2.16.1 | 2026-12-09 |
| [GHSA-gr6h-4wpf-xp52](../../2026/12/GHSA-gr6h-4wpf-xp52.md) (CVE-2026-102287) | HIGH | Apollo Router: Stack overflow (DoS) in query planner via duplicate \`@defer\` labels | introduced 1.8.0, fixed 2.10.5 | 2.10.5 | 2026-12-09 |
| [GHSA-m5q4-q9rr-m3vr](../../2026/12/GHSA-m5q4-q9rr-m3vr.md) (CVE-2026-102285) | HIGH | Apollo Router Demand Control Vulnerable to Cost-Limit Bypass via Negative and Oversized List Sizes | introduced 2.11.0, fixed 2.16.1 | 2.16.1 | 2026-12-09 |
| [GHSA-m5q4-q9rr-m3vr](../../2026/12/GHSA-m5q4-q9rr-m3vr.md) (CVE-2026-102285) | HIGH | Apollo Router Demand Control Vulnerable to Cost-Limit Bypass via Negative and Oversized List Sizes | introduced 2.0.0, fixed 2.10.5 | 2.10.5 | 2026-12-09 |
| [GHSA-8j6q-96xg-96rr](https://github.com/advisories/GHSA-8j6q-96xg-96rr) (CVE-2026-102286) | MODERATE | Apollo Router leaks composed schema SDL in input-object variable validation errors | introduced 2.12.0, fixed 2.16.1 | 2.16.1 | 2026-12-09 |
| [GHSA-6p7q-4gq4-4vf7](https://github.com/advisories/GHSA-6p7q-4gq4-4vf7) (CVE-2026-102283) | MODERATE | Apollo Router information disclosure via improper validation of GraphQL values in supergraph schemas | introduced 2.16.0, fixed 2.16.1; versions 2.16.0 | 2.16.1 | 2026-12-09 |
| [GHSA-69r6-7hv4-h9f2](https://github.com/advisories/GHSA-69r6-7hv4-h9f2) (CVE-2026-102284) | MODERATE | Apollo Router forwards @inaccessible input-object fields and enum values supplied through GraphQL variables | introduced 2.11.0, fixed 2.16.1 | 2.16.1 | 2026-12-09 |
| [GHSA-69r6-7hv4-h9f2](https://github.com/advisories/GHSA-69r6-7hv4-h9f2) (CVE-2026-102284) | MODERATE | Apollo Router forwards @inaccessible input-object fields and enum values supplied through GraphQL variables | introduced 0, fixed 2.10.5 | 2.10.5 | 2026-12-09 |
| [GHSA-hff2-gcpx-8f4p](https://github.com/advisories/GHSA-hff2-gcpx-8f4p) | MODERATE | Apollo Router Core: Browser Bug Enables Bypass of XS-Search Prevention via Read-Only Cross-Site Request Forgery | introduced 2.11.0, fixed 2.12.1 | 2.12.1 | 2026-03-26 |
| [GHSA-hff2-gcpx-8f4p](https://github.com/advisories/GHSA-hff2-gcpx-8f4p) | MODERATE | Apollo Router Core: Browser Bug Enables Bypass of XS-Search Prevention via Read-Only Cross-Site Request Forgery | introduced 2.0.0, fixed 2.10.2 | 2.10.2 | 2026-03-26 |
| [GHSA-hff2-gcpx-8f4p](https://github.com/advisories/GHSA-hff2-gcpx-8f4p) | MODERATE | Apollo Router Core: Browser Bug Enables Bypass of XS-Search Prevention via Read-Only Cross-Site Request Forgery | introduced 0, fixed 1.61.13 | 1.61.13 | 2026-03-26 |
| [GHSA-x33c-7c2v-mrj9](https://github.com/advisories/GHSA-x33c-7c2v-mrj9) (CVE-2025-64173) | HIGH | Apollo Router Affected by an Access Control Bypass on Polymorphic Types | introduced 0, fixed 1.61.12 | 1.61.12 | 2025-11-06 |
| [GHSA-x33c-7c2v-mrj9](https://github.com/advisories/GHSA-x33c-7c2v-mrj9) (CVE-2025-64173) | HIGH | Apollo Router Affected by an Access Control Bypass on Polymorphic Types | introduced 2.0.0-alpha.0, fixed 2.8.1 | 2.8.1 | 2025-11-06 |
| [GHSA-g8jh-vg5j-4h3f](https://github.com/advisories/GHSA-g8jh-vg5j-4h3f) (CVE-2025-64347) | HIGH | Apollo Router Improperly Enforces Renamed Access Control Directives | introduced 0, fixed 1.61.12 | 1.61.12 | 2025-11-06 |
| [GHSA-g8jh-vg5j-4h3f](https://github.com/advisories/GHSA-g8jh-vg5j-4h3f) (CVE-2025-64347) | HIGH | Apollo Router Improperly Enforces Renamed Access Control Directives | introduced 2.0.0-alpha.0, fixed 2.8.1 | 2.8.1 | 2025-11-06 |
| [GHSA-3j43-9v8v-cp3f](https://github.com/advisories/GHSA-3j43-9v8v-cp3f) (CVE-2025-32380) | HIGH | Apollo Router Query Validation Vulnerable to Excessive Resource Consumption via Named Fragment Processing | introduced 0, fixed 1.61.2 | 1.61.2 | 2025-04-07 |
| [GHSA-3j43-9v8v-cp3f](https://github.com/advisories/GHSA-3j43-9v8v-cp3f) (CVE-2025-32380) | HIGH | Apollo Router Query Validation Vulnerable to Excessive Resource Consumption via Named Fragment Processing | introduced 2.0.0-alpha.0, fixed 2.1.1 | 2.1.1 | 2025-04-07 |
| [GHSA-84m6-5m72-45fp](https://github.com/advisories/GHSA-84m6-5m72-45fp) (CVE-2025-32033) | HIGH | Apollo Router Operation Limits Vulnerable to Bypass via Integer Overflow | introduced 0, fixed 1.61.2 | 1.61.2 | 2025-04-07 |
| [GHSA-84m6-5m72-45fp](https://github.com/advisories/GHSA-84m6-5m72-45fp) (CVE-2025-32033) | HIGH | Apollo Router Operation Limits Vulnerable to Bypass via Integer Overflow | introduced 2.0.0-alpha.0, fixed 2.1.1 | 2.1.1 | 2025-04-07 |
| [GHSA-75m2-jhh5-j5g2](https://github.com/advisories/GHSA-75m2-jhh5-j5g2) (CVE-2025-32034) | HIGH | Apollo Router Query Planner Vulnerable to Excessive Resource Consumption via Named Fragment Expansion | introduced 0, fixed 1.61.2 | 1.61.2 | 2025-04-07 |
| [GHSA-75m2-jhh5-j5g2](https://github.com/advisories/GHSA-75m2-jhh5-j5g2) (CVE-2025-32034) | HIGH | Apollo Router Query Planner Vulnerable to Excessive Resource Consumption via Named Fragment Expansion | introduced 2.0.0-alpha.0, fixed 2.1.1 | 2.1.1 | 2025-04-07 |
| [GHSA-94hh-jmq8-2fgp](https://github.com/advisories/GHSA-94hh-jmq8-2fgp) (CVE-2025-32032) | HIGH | Apollo Router Query Planner Vulnerable to Excessive Resource Consumption via Optimization Bypass | introduced 0, fixed 1.61.2 | 1.61.2 | 2025-04-07 |
| [GHSA-94hh-jmq8-2fgp](https://github.com/advisories/GHSA-94hh-jmq8-2fgp) (CVE-2025-32032) | HIGH | Apollo Router Query Planner Vulnerable to Excessive Resource Consumption via Optimization Bypass | introduced 2.0.0-alpha.0, fixed 2.1.1 | 2.1.1 | 2025-04-07 |
| [GHSA-x6xq-whh3-gg32](https://github.com/advisories/GHSA-x6xq-whh3-gg32) (CVE-2024-43783) | HIGH | Apollo Router Coprocessors may cause Denial-of-Service when handling request bodies | introduced 1.7.0, fixed 1.52.1 | 1.52.1 | 2024-08-27 |
| [GHSA-fmj9-77q8-g6c4](https://github.com/advisories/GHSA-fmj9-77q8-g6c4) (CVE-2024-43414) | HIGH | Apollo Query Planner and Apollo Gateway may infinitely loop on sufficiently complex queries | introduced 0, fixed 1.52.1 | 1.52.1 | 2024-08-27 |
| [GHSA-q9p4-hw9m-fj2v](https://github.com/advisories/GHSA-q9p4-hw9m-fj2v) (CVE-2024-32971) | CRITICAL | Apollo Router vulnerable to Critical Regression In Query Plan Cache | introduced 1.44.0, fixed 1.45.1 | 1.45.1 | 2024-05-02 |
| [GHSA-cgqf-3cq5-wvcj](https://github.com/advisories/GHSA-cgqf-3cq5-wvcj) (CVE-2024-28101) | HIGH | Apollo Router's Compressed Payloads do not respect HTTP Payload Limits | introduced 0.9.5, fixed 1.40.2 | 1.40.2 | 2024-03-06 |
| [GHSA-r344-xw3p-2frj](https://github.com/advisories/GHSA-r344-xw3p-2frj) (CVE-2023-45812) | HIGH | Apollo Router vulnerable to Improper Check or Handling of Exceptional Conditions | introduced 1.31.0, fixed 1.33.0 | 1.33.0 | 2023-10-19 |
| [GHSA-w8vq-3hf9-xppx](https://github.com/advisories/GHSA-w8vq-3hf9-xppx) (CVE-2023-41317) | MODERATE | Apollo Router Unnamed "Subscription" operation results in Denial-of-Service | introduced 1.28.0, fixed 1.29.1 | 1.29.1 | 2023-09-07 |
