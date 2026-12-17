---
id: "ghsa-package-crates-io-crossbeam"
title: "crossbeam"
aliases:
  - "crates.io/crossbeam"
  - "crossbeam (crates.io)"
  - "pkg:cargo/crossbeam"
ghsaPackage:
  ecosystem: "crates.io"
  name: "crossbeam"
  advisories: 3
  moderate: 2
  critical: 1
  latest: "2022-06-16"
---

# crossbeam

Security advisories reviewed by GitHub for the crates.io package crossbeam: 3 advisories (1 critical, 2 moderate), most recently published 2022-06-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=crossbeam>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8gj8-hv75-gp94](https://github.com/advisories/GHSA-8gj8-hv75-gp94) | MODERATE | \`SegQueue\` creates zero value of any type | introduced 0, fixed 0.7.0 | 0.7.0 | 2022-06-16 |
| [GHSA-rwf4-gx62-rqfw](https://github.com/advisories/GHSA-rwf4-gx62-rqfw) | MODERATE | \`MsQueue\` \`push\`/\`pop\` use the wrong orderings | introduced 0, fixed 0.3.0 | 0.3.0 | 2022-06-08 |
| [GHSA-c3cw-c387-pj65](https://github.com/advisories/GHSA-c3cw-c387-pj65) (CVE-2018-20996) | CRITICAL | Double free in crossbeam | introduced 0.4.0, fixed 0.4.1 | 0.4.1 | 2021-08-25 |
