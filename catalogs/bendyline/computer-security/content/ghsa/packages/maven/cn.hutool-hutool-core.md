---
id: "ghsa-package-maven-cn.hutool-hutool-core"
title: "cn.hutool:hutool-core"
aliases:
  - "Maven/cn.hutool:hutool-core"
  - "cn.hutool:hutool-core (Maven)"
  - "pkg:maven/cn.hutool/hutool-core"
  - "hutool-core"
ghsaPackage:
  ecosystem: "Maven"
  name: "cn.hutool:hutool-core"
  advisories: 9
  high: 7
  critical: 2
  latest: "2023-12-27"
---

# cn.hutool\:hutool-core

Security advisories reviewed by GitHub for the Maven package cn.hutool\:hutool-core: 9 advisories (2 critical, 7 high), most recently published 2023-12-27. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=cn.hutool%3Ahutool-core>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7m7h-rgvp-3v4r](https://github.com/advisories/GHSA-7m7h-rgvp-3v4r) (CVE-2023-51075) | HIGH | hutool-core discovered to contain an infinite loop in the StrSplitter.splitByRegex function | introduced 0, fixed 5.8.24 | 5.8.24 | 2023-12-27 |
| [GHSA-m5hf-m3r2-xq53](https://github.com/advisories/GHSA-m5hf-m3r2-xq53) (CVE-2023-51080) | HIGH | hutool-core was discovered to contain a stack overflow via NumberUtil.toBigDecimal method | introduced 5.8.22, fixed 5.8.25 | 5.8.25 | 2023-12-27 |
| [GHSA-7p8c-crfr-q93p](https://github.com/advisories/GHSA-7p8c-crfr-q93p) (CVE-2023-42277) | CRITICAL | hutool Buffer Overflow vulnerability | introduced 0, last_affected 5.8.21 |  | 2023-09-09 |
| [GHSA-rr66-qh5m-w6mx](https://github.com/advisories/GHSA-rr66-qh5m-w6mx) (CVE-2023-42278) | HIGH | hutool Buffer Overflow vulnerability | introduced 0, fixed 5.8.22 | 5.8.22 | 2023-09-09 |
| [GHSA-rxgf-r843-g53h](https://github.com/advisories/GHSA-rxgf-r843-g53h) (CVE-2023-42276) | CRITICAL | hutool Buffer Overflow vulnerability | introduced 0, last_affected 5.8.21 |  | 2023-09-09 |
| [GHSA-p2qf-9vp6-3jjq](https://github.com/advisories/GHSA-p2qf-9vp6-3jjq) (CVE-2023-3276) | HIGH | HuTool XML parsing module has blind XXE vulnerability | introduced 0, last_affected 5.8.19 |  | 2023-06-15 |
| [GHSA-7mcw-xmx3-7p8m](https://github.com/advisories/GHSA-7mcw-xmx3-7p8m) (CVE-2023-33695) | HIGH | Insecure Temporary File in HuTool | introduced 0, fixed 5.8.19 | 5.8.19 | 2023-06-13 |
| [GHSA-47vx-fqr5-j2gw](https://github.com/advisories/GHSA-47vx-fqr5-j2gw) (CVE-2022-4565) | HIGH | HuTool vulnerable to Uncontrolled Resource Consumption | introduced 0, fixed 5.8.11 | 5.8.11 | 2022-12-16 |
| [GHSA-rhq2-2574-78mc](https://github.com/advisories/GHSA-rhq2-2574-78mc) (CVE-2018-17297) | HIGH | Unzip function in ZipUtil.java in Hutool allows remote attackers to overwrite arbitrary files via directory traversal | introduced 0, fixed 4.1.12 | 4.1.12 | 2018-10-17 |
