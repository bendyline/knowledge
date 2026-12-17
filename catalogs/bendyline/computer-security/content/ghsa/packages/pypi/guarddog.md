---
id: "ghsa-package-pypi-guarddog"
title: "guarddog"
aliases:
  - "PyPI/guarddog"
  - "guarddog (PyPI)"
  - "pkg:pypi/guarddog"
ghsaPackage:
  ecosystem: "PyPI"
  name: "guarddog"
  advisories: 6
  high: 3
  moderate: 1
  low: 2
  latest: "2026-05-11"
---

# guarddog

Security advisories reviewed by GitHub for the PyPI package guarddog: 6 advisories (3 high, 1 moderate, 2 low), most recently published 2026-05-11. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=guarddog>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-587r-mc96-6f2p](https://github.com/advisories/GHSA-587r-mc96-6f2p) (CVE-2026-44971) | HIGH | GuardDog has a blind GitHub URL rewrite in remote project scanning causes SSRF and \`GH_TOKEN\` exfiltration | introduced 1.0.0, last_affected 2.9.0 |  | 2026-05-11 |
| [GHSA-m5p4-gvpx-4mvr](https://github.com/advisories/GHSA-m5p4-gvpx-4mvr) (CVE-2026-44972) | MODERATE | GuardDog: Unsanitized human-readable scan output allows terminal escape injection from malicious package content | introduced 2.6.0, last_affected 2.9.0 |  | 2026-05-11 |
| [GHSA-xg9w-vg3g-6m68](https://github.com/advisories/GHSA-xg9w-vg3g-6m68) (CVE-2026-22871) | HIGH | GuardDog Path Traversal Vulnerability Leads to Arbitrary File Overwrite and RCE | introduced 0, fixed 2.7.1 | 2.7.1 | 2026-01-13 |
| [GHSA-ffj4-jq7m-9g6v](https://github.com/advisories/GHSA-ffj4-jq7m-9g6v) (CVE-2026-22870) | HIGH | GuardDog Zip Bomb Vulnerability in safe_extract() Allows DoS | introduced 0, fixed 2.7.1 | 2.7.1 | 2026-01-13 |
| [GHSA-78m5-jpmf-ch7v](https://github.com/advisories/GHSA-78m5-jpmf-ch7v) (CVE-2022-23530) | LOW | GuardDog vulnerable to arbitrary file write when scanning a specially-crafted remote PyPI package | introduced 0, fixed 0.1.8 | 0.1.8 | 2022-12-05 |
| [GHSA-rp2v-v467-q9vq](https://github.com/advisories/GHSA-rp2v-v467-q9vq) (CVE-2022-23531) | LOW | GuardDog vulnerable to arbitrary file write when scanning a specially-crafted PyPI package | introduced 0, fixed 0.1.5 | 0.1.5 | 2022-12-02 |
