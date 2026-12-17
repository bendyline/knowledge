---
id: "ghsa-package-pypi-thumbor"
title: "thumbor"
aliases:
  - "PyPI/thumbor"
  - "thumbor (PyPI)"
  - "pkg:pypi/thumbor"
ghsaPackage:
  ecosystem: "PyPI"
  name: "thumbor"
  advisories: 6
  high: 6
  latest: "2026-07-31"
---

# thumbor

Security advisories reviewed by GitHub for the PyPI package thumbor: 6 advisories (6 high), most recently published 2026-07-31. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=thumbor>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-cj54-hpcc-gj6h](https://github.com/advisories/GHSA-cj54-hpcc-gj6h) (CVE-2026-53502) | HIGH | Thumbor has path traversal via post-validation URL decoding bypass in file_loader | introduced 0, fixed 7.8.0 | 7.8.0 | 2026-07-31 |
| [GHSA-phj3-59pf-cp83](https://github.com/advisories/GHSA-phj3-59pf-cp83) (CVE-2026-53505) | HIGH | Thumbor proportion filter allows unbounded post-transform resize leading to remote DoS | introduced 0, fixed 7.8.0 | 7.8.0 | 2026-07-31 |
| [GHSA-5vjc-7cxw-4w6j](https://github.com/advisories/GHSA-5vjc-7cxw-4w6j) (CVE-2026-53504) | HIGH | Thumbor has Regex Denial of Service (ReDoS) in \`convolution\` filter | introduced 0, fixed 7.8.0 | 7.8.0 | 2026-07-31 |
| [GHSA-cqjp-jf4r-h5q9](https://github.com/advisories/GHSA-cqjp-jf4r-h5q9) (CVE-2026-53503) | HIGH | Thumbor convolution filter allows divide-by-zero in C extension leading to remote DoS | introduced 0, fixed 7.8.0 | 7.8.0 | 2026-07-31 |
| [GHSA-mw3h-qjxj-6xg9](https://github.com/advisories/GHSA-mw3h-qjxj-6xg9) (CVE-2026-53501) | HIGH | Thumbor has HMAC validation bypass via multiple .replace() calls when removing URL signature | introduced 0, fixed 7.8.0 | 7.8.0 | 2026-07-31 |
| [GHSA-6x26-6r6f-m537](https://github.com/advisories/GHSA-6x26-6r6f-m537) (CVE-2026-53500) | HIGH | Thumbor treats ALLOWED_SOURCES string patterns as unescaped regex, allowing hostname bypass via wildcard dot | introduced 0, fixed 7.8.0 | 7.8.0 | 2026-07-31 |
