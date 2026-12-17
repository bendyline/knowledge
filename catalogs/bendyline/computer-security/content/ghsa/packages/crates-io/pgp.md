---
id: "ghsa-package-crates-io-pgp"
title: "pgp"
aliases:
  - "crates.io/pgp"
  - "pgp (crates.io)"
  - "pkg:cargo/pgp"
ghsaPackage:
  ecosystem: "crates.io"
  name: "pgp"
  advisories: 5
  moderate: 1
  high: 4
  latest: "2026-02-13"
---

# pgp

Security advisories reviewed by GitHub for the crates.io package pgp: 5 advisories (4 high, 1 moderate), most recently published 2026-02-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=pgp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c7ph-f7jm-xv4w](https://github.com/advisories/GHSA-c7ph-f7jm-xv4w) | MODERATE | rPGP's integrity protection of encrypted data was not always checked | introduced 0.16.0-alpha.0, fixed 0.19.0 | 0.19.0 | 2026-02-13 |
| [GHSA-8h58-w33p-wq3g](https://github.com/advisories/GHSA-8h58-w33p-wq3g) | HIGH | rPGP affected by crash in message handling for deeply nested messages | introduced 0.16.0-alpha.0, fixed 0.19.0 | 0.19.0 | 2026-02-13 |
| [GHSA-7587-4wv6-m68m](https://github.com/advisories/GHSA-7587-4wv6-m68m) | HIGH | rPGP vulnerable to parser crash on crafted RSA secret key packets through CVE-2026-21895 | introduced 0.16.0-alpha.0, fixed 0.19.0 | 0.19.0 | 2026-02-13 |
| [GHSA-4grw-m28r-q285](https://github.com/advisories/GHSA-4grw-m28r-q285) (CVE-2024-53857) | HIGH | rPGP Potential Resource Exhaustion when handling Untrusted Messages | introduced 0, fixed 0.14.2 | 0.14.2 | 2024-12-05 |
| [GHSA-9rmp-2568-59rv](https://github.com/advisories/GHSA-9rmp-2568-59rv) (CVE-2024-53856) | HIGH | rPGP Panics on Malformed Untrusted Input | introduced 0, fixed 0.14.1 | 0.14.1 | 2024-12-05 |
