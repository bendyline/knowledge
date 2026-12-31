---
id: "ghsa-package-pypi-apache-airflow-core"
title: "apache-airflow-core"
aliases:
  - "PyPI/apache-airflow-core"
  - "apache-airflow-core (PyPI)"
  - "pkg:pypi/apache-airflow-core"
ghsaPackage:
  ecosystem: "PyPI"
  name: "apache-airflow-core"
  advisories: 7
  moderate: 3
  high: 3
  low: 1
  latest: "2026-12-14"
---

# apache-airflow-core

Security advisories reviewed by GitHub for the PyPI package apache-airflow-core: 7 advisories (3 high, 3 moderate, 1 low), most recently published 2026-12-14. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=apache-airflow-core>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-wh26-m7f7-f77g](https://github.com/advisories/GHSA-wh26-m7f7-f77g) (CVE-2026-101030) | MODERATE | Apache Airflow incomplete redaction allowlist exposes provider-declared Connection extras through the connections API | introduced 0, fixed 3.4.1 | 3.4.1 | 2026-12-14 |
| [GHSA-59x3-x3hh-x23q](https://github.com/advisories/GHSA-59x3-x3hh-x23q) (CVE-2026-107474) | MODERATE | Apache Airflow connections API exposes Apprise configuration credentials | introduced 0, fixed 3.4.0 | 3.4.0 | 2026-11-09 |
| [GHSA-5j6p-jrrm-6x94](https://github.com/advisories/GHSA-5j6p-jrrm-6x94) (CVE-2026-49298) | HIGH | Apache Airflow: Execution API JWT leaked via KubernetesExecutor worker command-line args | introduced 0, fixed 3.2.2 | 3.2.2 | 2026-06-01 |
| [GHSA-6ffj-2wg2-w45j](https://github.com/advisories/GHSA-6ffj-2wg2-w45j) (CVE-2026-25917) | HIGH | Apache Airflow allows code execution through crafted XCom payloads | introduced 0, fixed 3.2.0 | 3.2.0 | 2026-04-18 |
| [GHSA-h97w-pm3w-mwmc](https://github.com/advisories/GHSA-h97w-pm3w-mwmc) (CVE-2026-32228) | HIGH | Apache Airflow allows users with asset materialize permissions to trigger DAGs outside of their permissions | introduced 3.0.0, fixed 3.2.0 | 3.2.0 | 2026-04-18 |
| [GHSA-w7cf-2pmc-5m4c](https://github.com/advisories/GHSA-w7cf-2pmc-5m4c) (CVE-2026-30912) | MODERATE | Apache Airflow exposes SQL stack trace despite "api/expose_stack_traces" set to false | introduced 0, fixed 3.2.0 | 3.2.0 | 2026-04-18 |
| [GHSA-w9r4-94fj-xp69](https://github.com/advisories/GHSA-w9r4-94fj-xp69) (CVE-2026-32690) | LOW | Apache Airflow Exposes Secrets in Variables Saved as JSON Dictionaries | introduced 3.0.0, fixed 3.2.0 | 3.2.0 | 2026-04-18 |
