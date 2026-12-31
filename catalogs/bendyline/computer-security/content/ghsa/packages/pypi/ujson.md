---
id: "ghsa-package-pypi-ujson"
title: "ujson"
aliases:
  - "PyPI/ujson"
  - "ujson (PyPI)"
  - "pkg:pypi/ujson"
ghsaPackage:
  ecosystem: "PyPI"
  name: "ujson"
  advisories: 9
  low: 1
  moderate: 4
  high: 4
  latest: "2026-12-21"
---

# ujson

Security advisories reviewed by GitHub for the PyPI package ujson: 9 advisories (4 high, 4 moderate, 1 low), most recently published 2026-12-21. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=ujson>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8g3h-c45c-7pg3](https://github.com/advisories/GHSA-8g3h-c45c-7pg3) (CVE-2026-145573) | LOW | ujson leaks objects returned by a recursive \`default\` handler | introduced 4.2.0, fixed 6.0.0 | 6.0.0 | 2026-12-21 |
| [GHSA-2rgv-xv42-4wpf](https://github.com/advisories/GHSA-2rgv-xv42-4wpf) (withdrawn) | MODERATE | Duplicate Advisory: ultrajson leaks objects returned by a recursive \`default\` handler | introduced 4.2.0 |  | 2026-12-05 |
| [GHSA-3j69-69wj-xqx2](https://github.com/advisories/GHSA-3j69-69wj-xqx2) (CVE-2026-54911) | MODERATE | UltraJSON: Malformed/Truncated UTF-8 Accepted and Silently Rewritten in ujson.dumps() | introduced 0, fixed 5.13.0 | 5.13.0 | 2026-06-19 |
| [GHSA-c38f-wx89-p2xg](https://github.com/advisories/GHSA-c38f-wx89-p2xg) (CVE-2026-44660) | HIGH | UltraJSON has a Memory Leak in ujson.dump() on Write Failure | introduced 0, fixed 5.12.1 | 5.12.1 | 2026-05-12 |
| [GHSA-c8rr-9gxc-jprv](https://github.com/advisories/GHSA-c8rr-9gxc-jprv) (CVE-2026-32875) | HIGH | UltraJSON has an integer overflow handling large indent leads to buffer overflow or infinite loop | introduced 5.1.0, fixed 5.12.0 | 5.12.0 | 2026-03-18 |
| [GHSA-wgvc-ghv9-3pmm](https://github.com/advisories/GHSA-wgvc-ghv9-3pmm) (CVE-2026-32874) | HIGH | UltraJSON has a Memory Leak parsing large integers allows DoS | introduced 5.4.0, fixed 5.12.0 | 5.12.0 | 2026-03-18 |
| [GHSA-wpqr-jcpx-745r](https://github.com/advisories/GHSA-wpqr-jcpx-745r) (CVE-2022-31116) | HIGH | Incorrect handling of invalid surrogate pair characters | introduced 0, fixed 5.4.0 | 5.4.0 | 2022-07-05 |
| [GHSA-fm67-cv37-96ff](https://github.com/advisories/GHSA-fm67-cv37-96ff) (CVE-2022-31117) | MODERATE | Potential double free of buffer during string decoding | introduced 0, fixed 5.4.0 | 5.4.0 | 2022-07-05 |
| [GHSA-fh56-85cw-5pq6](https://github.com/advisories/GHSA-fh56-85cw-5pq6) (CVE-2021-45958) | MODERATE | UltraJSON vulnerable to Out-of-bounds Write | introduced 1.34, fixed 5.2.0 | 5.2.0 | 2022-01-21 |
