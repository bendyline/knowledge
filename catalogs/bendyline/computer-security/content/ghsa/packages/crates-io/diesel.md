---
id: "ghsa-package-crates-io-diesel"
title: "diesel"
aliases:
  - "crates.io/diesel"
  - "diesel (crates.io)"
  - "pkg:cargo/diesel"
ghsaPackage:
  ecosystem: "crates.io"
  name: "diesel"
  advisories: 6
  moderate: 3
  high: 2
  critical: 1
  latest: "2026-07-16"
---

# diesel

Security advisories reviewed by GitHub for the crates.io package diesel: 6 advisories (1 critical, 2 high, 3 moderate), most recently published 2026-07-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=diesel>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-ggxf-9f6j-w742](https://github.com/advisories/GHSA-ggxf-9f6j-w742) | MODERATE | Diesel has possible use after free when deserializing a SQLite database via \`SqliteConnection:\:deserialize_readonly_database\` | introduced 0, fixed 2.3.10 | 2.3.10 | 2026-07-16 |
| [GHSA-m9p2-fxp5-v3fp](https://github.com/advisories/GHSA-m9p2-fxp5-v3fp) | MODERATE | Diesel: Command injection in Diesel's implementation of \`COPY FROM\`/\`COPY TO\` | introduced 0, fixed 2.3.8 | 2.3.8 | 2026-05-19 |
| [GHSA-q8x8-jrhj-fh9p](https://github.com/advisories/GHSA-q8x8-jrhj-fh9p) | MODERATE | Diesel: Possible unaligned data access for implementations of \`SqliteAggregate\` | introduced 0, fixed 2.3.8 | 2.3.8 | 2026-05-19 |
| [GHSA-h5x4-m2qf-r4f2](https://github.com/advisories/GHSA-h5x4-m2qf-r4f2) | HIGH | Diesel's SQLite backend has possible UTF-8 corruption | introduced 0, fixed 2.3.8 | 2.3.8 | 2026-05-05 |
| [GHSA-wq9x-qwcq-mmgf](https://github.com/advisories/GHSA-wq9x-qwcq-mmgf) | HIGH | Diesel vulnerable to Binary Protocol Misinterpretation caused by Truncating or Overflowing Casts | introduced 0, fixed 2.2.3 | 2.2.3 | 2024-08-23 |
| [GHSA-j8q9-5rp9-4mv9](https://github.com/advisories/GHSA-j8q9-5rp9-4mv9) (CVE-2021-28305) | CRITICAL | Fix a use-after-free bug in diesels Sqlite backend | introduced 0, fixed 1.4.6 | 1.4.6 | 2022-05-24 |
