---
id: "ghsa-package-crates-io-tar"
title: "tar"
aliases:
  - "crates.io/tar"
  - "tar (crates.io)"
  - "pkg:cargo/tar"
ghsaPackage:
  ecosystem: "crates.io"
  name: "tar"
  advisories: 5
  moderate: 3
  high: 2
  latest: "2026-05-29"
---

# tar

Security advisories reviewed by GitHub for the crates.io package tar: 5 advisories (2 high, 3 moderate), most recently published 2026-05-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=tar>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3pv8-6f4r-ffg2](https://github.com/advisories/GHSA-3pv8-6f4r-ffg2) | MODERATE | tar has a PAX header desynchronization issue | introduced 0, fixed 0.4.46 | 0.4.46 | 2026-05-29 |
| [GHSA-j4xf-2g29-59ph](https://github.com/advisories/GHSA-j4xf-2g29-59ph) (CVE-2026-33056) | MODERATE | tar-rs \`unpack_in\` can chmod arbitrary directories by following symlinks | introduced 0, fixed 0.4.45 | 0.4.45 | 2026-03-20 |
| [GHSA-gchp-q4r4-x4ff](https://github.com/advisories/GHSA-gchp-q4r4-x4ff) (CVE-2026-33055) | MODERATE | tar-rs incorrectly ignores PAX size headers if header size is nonzero | introduced 0, fixed 0.4.45 | 0.4.45 | 2026-03-20 |
| [GHSA-62jx-8vmh-4mcw](https://github.com/advisories/GHSA-62jx-8vmh-4mcw) (CVE-2021-38511) | HIGH | Links in archive can create arbitrary directories | introduced 0, fixed 0.4.36 | 0.4.36 | 2021-08-25 |
| [GHSA-2367-c296-3mp2](https://github.com/advisories/GHSA-2367-c296-3mp2) (CVE-2018-20990) | HIGH | Arbitrary file overwrite in tar-rs | introduced 0, fixed 0.4.16 | 0.4.16 | 2021-08-25 |
