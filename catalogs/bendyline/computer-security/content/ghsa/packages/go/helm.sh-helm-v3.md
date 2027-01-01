---
id: "ghsa-package-go-helm.sh-helm-v3"
title: "helm.sh/helm/v3"
aliases:
  - "Go/helm.sh/helm/v3"
  - "helm.sh/helm/v3 (Go)"
  - "pkg:golang/helm.sh/helm/v3"
  - "helm"
ghsaPackage:
  ecosystem: "Go"
  name: "helm.sh/helm/v3"
  advisories: 26
  moderate: 16
  high: 5
  low: 5
  latest: "2026-07-17"
---

# helm.sh/helm/v3

Security advisories reviewed by GitHub for the Go package helm.sh/helm/v3: 26 advisories (5 high, 16 moderate, 5 low), most recently published 2026-07-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=helm.sh%2Fhelm%2Fv3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5gjx-96wq-c8r2](https://github.com/advisories/GHSA-5gjx-96wq-c8r2) (CVE-2026-63308) | MODERATE | Helm Files.Lines can fail chart rendering when a chart file is empty | introduced 3.13.0-rc.1, fixed 3.21.4 | 3.21.4 | 2026-07-17 |
| [GHSA-hr2v-4r36-88hr](https://github.com/advisories/GHSA-hr2v-4r36-88hr) (CVE-2026-35206) | MODERATE | Helm Chart extraction output directory collapse via \`Chart.yaml\` name dot-segment | introduced 0, fixed 3.20.2 | 3.20.2 | 2026-04-10 |
| [GHSA-f9f8-9pmf-xv68](https://github.com/advisories/GHSA-f9f8-9pmf-xv68) (CVE-2025-55198) | MODERATE | Helm May Panic Due To Incorrect YAML Content | introduced 0, fixed 3.18.5 | 3.18.5 | 2025-08-14 |
| [GHSA-9h84-qmv7-982p](https://github.com/advisories/GHSA-9h84-qmv7-982p) (CVE-2025-55199) | MODERATE | Helm Charts with Specific JSON Schema Values Can Cause Memory Exhaustion | introduced 0, fixed 3.18.5 | 3.18.5 | 2025-08-14 |
| [GHSA-557j-xg8c-q2mm](https://github.com/advisories/GHSA-557j-xg8c-q2mm) (CVE-2025-53547) | HIGH | Helm vulnerable to Code Injection through malicious chart.yaml content | introduced 3.18.0-rc.1, fixed 3.18.4 | 3.18.4 | 2025-07-08 |
| [GHSA-557j-xg8c-q2mm](https://github.com/advisories/GHSA-557j-xg8c-q2mm) (CVE-2025-53547) | HIGH | Helm vulnerable to Code Injection through malicious chart.yaml content | introduced 0, fixed 3.17.4 | 3.17.4 | 2025-07-08 |
| [GHSA-5xqw-8hwv-wg92](https://github.com/advisories/GHSA-5xqw-8hwv-wg92) (CVE-2025-32387) | MODERATE | Helm Allows A Specially Crafted JSON Schema To Cause A Stack Overflow | introduced 0, fixed 3.17.3 | 3.17.3 | 2025-04-10 |
| [GHSA-4hfp-h4cw-hj8p](https://github.com/advisories/GHSA-4hfp-h4cw-hj8p) (CVE-2025-32386) | MODERATE | Helm Allows A Specially Crafted Chart Archive To Cause Out Of Memory Termination | introduced 0, fixed 3.17.3 | 3.17.3 | 2025-04-10 |
| [GHSA-jw44-4f3j-q396](https://github.com/advisories/GHSA-jw44-4f3j-q396) (CVE-2019-25210) (withdrawn) | MODERATE | Withdrawn Advisory: Helm shows secrets in clear text | introduced 3.0.0, last_affected 3.14.2 |  | 2024-03-03 |
| [GHSA-r53h-jv2g-vpx6](https://github.com/advisories/GHSA-r53h-jv2g-vpx6) (CVE-2024-26147) | HIGH | Helm's Missing YAML Content Leads To Panic | introduced 0, fixed 3.14.2 | 3.14.2 | 2024-02-22 |
| [GHSA-v53g-5gjp-272r](https://github.com/advisories/GHSA-v53g-5gjp-272r) (CVE-2024-25620) | MODERATE | Helm dependency management path traversal | introduced 0, fixed 3.14.1 | 3.14.1 | 2024-02-15 |
| [GHSA-pwcw-6f5g-gxf8](https://github.com/advisories/GHSA-pwcw-6f5g-gxf8) (CVE-2023-25165) | MODERATE | Helm vulnerable to information disclosure via getHostByName Function | introduced 3.0.0, fixed 3.11.1 | 3.11.1 | 2023-02-08 |
| [GHSA-67fx-wx78-jx33](https://github.com/advisories/GHSA-67fx-wx78-jx33) (CVE-2022-23526) | MODERATE | Helm vulnerable to denial of service through schema file | introduced 0, fixed 3.10.3 | 3.10.3 | 2022-12-14 |
| [GHSA-53c4-hhmh-vw5q](https://github.com/advisories/GHSA-53c4-hhmh-vw5q) (CVE-2022-23525) | MODERATE | Helm vulnerable to denial of service through through repository index file | introduced 0, fixed 3.10.3 | 3.10.3 | 2022-12-14 |
| [GHSA-6rx9-889q-vv2r](https://github.com/advisories/GHSA-6rx9-889q-vv2r) (CVE-2022-23524) | MODERATE | Helm vulnerable to denial of service through string value parsing | introduced 0, fixed 3.10.3 | 3.10.3 | 2022-12-14 |
| [GHSA-7hfp-qfw3-5jxh](https://github.com/advisories/GHSA-7hfp-qfw3-5jxh) (CVE-2022-36055) | MODERATE | Helm Vulnerable to denial of service through string value parsing | introduced 0, fixed 3.9.4 | 3.9.4 | 2022-08-30 |
| [GHSA-c38g-469g-cmgx](https://github.com/advisories/GHSA-c38g-469g-cmgx) (CVE-2021-21303) | MODERATE | Improper Neutralization of Special Elements in Output in helm.sh/helm/v3 | introduced 3.0.0, fixed 3.5.2 | 3.5.2 | 2021-06-23 |
| [GHSA-qq3j-xp49-j73f](https://github.com/advisories/GHSA-qq3j-xp49-j73f) (CVE-2020-4053) | LOW | Plugin archive directory traversal in Helm | introduced 3.0.0, fixed 3.2.4 | 3.2.4 | 2021-06-23 |
| [GHSA-7jr6-prv4-5wf5](https://github.com/advisories/GHSA-7jr6-prv4-5wf5) (withdrawn) | MODERATE | Duplicate Advisory: Helm passes repository credentials to alternate domain | introduced 0, fixed 3.6.1 | 3.6.1 | 2021-06-23 |
| [GHSA-56hp-xqp3-w2jf](https://github.com/advisories/GHSA-56hp-xqp3-w2jf) (CVE-2021-32690) | MODERATE | Helm passes repository credentials to alternate domain | introduced 0, fixed 3.6.1 | 3.6.1 | 2021-06-23 |
| [GHSA-cjjc-xp8v-855w](https://github.com/advisories/GHSA-cjjc-xp8v-855w) (CVE-2020-7919) | HIGH | Helm uses crypto package vulnerable to panic from malformed X.509 certificate | introduced 3.0.0, fixed 3.1.0 | 3.1.0 | 2021-06-23 |
| [GHSA-q8q8-93cv-v6h8](https://github.com/advisories/GHSA-q8q8-93cv-v6h8) (CVE-2020-11013) | HIGH | Lookup function information discolosure in helm | introduced 3.0.0, fixed 3.1.3 | 3.1.3 | 2021-05-27 |
| [GHSA-c52f-pq47-2r9j](https://github.com/advisories/GHSA-c52f-pq47-2r9j) (CVE-2020-15187) | LOW | plugin.yaml file allows for duplicate entries in helm | introduced 3.0.0, fixed 3.3.2 | 3.3.2 | 2021-05-24 |
| [GHSA-m54r-vrmv-hw33](https://github.com/advisories/GHSA-m54r-vrmv-hw33) (CVE-2020-15186) | LOW | Improper Sanitizing of plugin names in helm | introduced 3.0.0, fixed 3.3.2 | 3.3.2 | 2021-05-24 |
| [GHSA-jm56-5h66-w453](https://github.com/advisories/GHSA-jm56-5h66-w453) (CVE-2020-15185) | LOW | Repository index file allows for duplicates of the same chart entry in helm | introduced 3.0.0, fixed 3.3.2 | 3.3.2 | 2021-05-24 |
| [GHSA-9vp5-m38w-j776](https://github.com/advisories/GHSA-9vp5-m38w-j776) (CVE-2020-15184) | LOW | Aliases are never checked in helm | introduced 3.0.0, fixed 3.3.2 | 3.3.2 | 2021-05-24 |
