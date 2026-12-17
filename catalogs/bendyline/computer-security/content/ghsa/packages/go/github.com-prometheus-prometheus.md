---
id: "ghsa-package-go-github.com-prometheus-prometheus"
title: "github.com/prometheus/prometheus"
aliases:
  - "Go/github.com/prometheus/prometheus"
  - "github.com/prometheus/prometheus (Go)"
  - "pkg:golang/github.com/prometheus/prometheus"
  - "prometheus"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/prometheus/prometheus"
  advisories: 11
  moderate: 5
  high: 6
  latest: "2026-05-05"
---

# github.com/prometheus/prometheus

Security advisories reviewed by GitHub for the Go package github.com/prometheus/prometheus: 11 advisories (6 high, 5 moderate), most recently published 2026-05-05. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fprometheus%2Fprometheus>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fw8g-cg8f-9j28](https://github.com/advisories/GHSA-fw8g-cg8f-9j28) (CVE-2026-44903) | MODERATE | Prometheus vulnerable to stored XSS via crafted histogram bucket label values in the old web UI heatmap display | introduced 0, fixed 0.311.3 | 0.311.3 | 2026-05-05 |
| [GHSA-8rm2-7qqf-34qm](https://github.com/advisories/GHSA-8rm2-7qqf-34qm) (CVE-2026-42154) | HIGH | Prometheus: Remote read endpoint allows denial of service via crafted snappy payload | introduced 0.306.0, fixed 0.311.3 | 0.311.3 | 2026-05-05 |
| [GHSA-8rm2-7qqf-34qm](https://github.com/advisories/GHSA-8rm2-7qqf-34qm) (CVE-2026-42154) | HIGH | Prometheus: Remote read endpoint allows denial of service via crafted snappy payload | introduced 0, fixed 0.305.2 | 0.305.2 | 2026-05-05 |
| [GHSA-8rm2-7qqf-34qm](https://github.com/advisories/GHSA-8rm2-7qqf-34qm) (CVE-2026-42154) | HIGH | Prometheus: Remote read endpoint allows denial of service via crafted snappy payload | introduced 1.0.0-rc.0, last_affected 2.5.0 |  | 2026-05-05 |
| [GHSA-wg65-39gg-5wfj](https://github.com/advisories/GHSA-wg65-39gg-5wfj) (CVE-2026-42151) | HIGH | Prometheus Azure AD remote write OAuth client secret exposed via config API | introduced 0.45.2, fixed 0.311.3 | 0.311.3 | 2026-05-05 |
| [GHSA-vffh-x6r8-xx99](https://github.com/advisories/GHSA-vffh-x6r8-xx99) (CVE-2026-40179) | MODERATE | Prometheus has Stored XSS via metric names and label values in Prometheus web UI tooltips and metrics explorer | introduced 3.0.0, fixed 3.5.2 | 3.5.2 | 2026-04-13 |
| [GHSA-vffh-x6r8-xx99](https://github.com/advisories/GHSA-vffh-x6r8-xx99) (CVE-2026-40179) | MODERATE | Prometheus has Stored XSS via metric names and label values in Prometheus web UI tooltips and metrics explorer | introduced 3.6.0, fixed 3.11.2 | 3.11.2 | 2026-04-13 |
| [GHSA-vffh-x6r8-xx99](https://github.com/advisories/GHSA-vffh-x6r8-xx99) (CVE-2026-40179) | MODERATE | Prometheus has Stored XSS via metric names and label values in Prometheus web UI tooltips and metrics explorer | introduced 0, fixed 0.311.2-0.20260410083055-07c6232d159b | 0.311.2-0.20260410083055-07c6232d159b | 2026-04-13 |
| [GHSA-3m87-5598-2v4f](https://github.com/advisories/GHSA-3m87-5598-2v4f) (CVE-2019-3826) (withdrawn) | MODERATE | Withdrawn Advisory: Prometheus XSS Vulnerability | introduced 0, fixed 2.7.1 | 2.7.1 | 2023-12-13 |
| [GHSA-4v48-4q5m-8vx4](https://github.com/advisories/GHSA-4v48-4q5m-8vx4) | HIGH | Prometheus vulnerable to basic authentication bypass | introduced 2.24.1, fixed 2.37.4 | 2.37.4 | 2022-12-05 |
| [GHSA-4v48-4q5m-8vx4](https://github.com/advisories/GHSA-4v48-4q5m-8vx4) | HIGH | Prometheus vulnerable to basic authentication bypass | introduced 2.38.0, fixed 2.40.4 | 2.40.4 | 2022-12-05 |
