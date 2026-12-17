---
id: "ghsa-package-go-github.com-osrg-gobgp-v4"
title: "github.com/osrg/gobgp/v4"
aliases:
  - "Go/github.com/osrg/gobgp/v4"
  - "github.com/osrg/gobgp/v4 (Go)"
  - "pkg:golang/github.com/osrg/gobgp/v4"
  - "gobgp"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/osrg/gobgp/v4"
  advisories: 10
  moderate: 4
  high: 6
  latest: "2026-07-09"
---

# github.com/osrg/gobgp/v4

Security advisories reviewed by GitHub for the Go package github.com/osrg/gobgp/v4: 10 advisories (6 high, 4 moderate), most recently published 2026-07-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fosrg%2Fgobgp%2Fv4>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-frrj-87jh-2772](https://github.com/advisories/GHSA-frrj-87jh-2772) (CVE-2026-49838) | MODERATE | GoBGP confederation validation panics on empty AS_PATH attribute | introduced 0, fixed 4.7.0 | 4.7.0 | 2026-07-09 |
| [GHSA-gjrg-jjr3-56cm](https://github.com/advisories/GHSA-gjrg-jjr3-56cm) (CVE-2026-49837) | MODERATE | GoBGP: BGP OPEN capability parser may read capability values outside declared CapLen boundaries | introduced 0, fixed 4.6.0 | 4.6.0 | 2026-07-09 |
| [GHSA-pw7p-7fqv-hpj8](https://github.com/advisories/GHSA-pw7p-7fqv-hpj8) (CVE-2026-37462) | HIGH | GoBGP: Integer underflow in the BGPUpdate.DecodeFromBytes function | introduced 0, fixed 4.4.0 | 4.4.0 | 2026-06-03 |
| [GHSA-p3w2-64xm-833j](https://github.com/advisories/GHSA-p3w2-64xm-833j) (CVE-2026-42285) | HIGH | GoBGP has a panic in AdjRib.Update via malformed BGP Update message (Nil Pointer Dereference) | introduced 4.4.0, fixed 4.5.0; versions 4.4.0 | 4.5.0 | 2026-05-05 |
| [GHSA-wmvj-f67g-qg4g](https://github.com/advisories/GHSA-wmvj-f67g-qg4g) (CVE-2026-37461) | HIGH | GoBGP has an out-of-bounds read in the ParseIP6Extended function | introduced 0, fixed 4.4.0 | 4.4.0 | 2026-05-04 |
| [GHSA-hj4w-qr9j-c4cf](https://github.com/advisories/GHSA-hj4w-qr9j-c4cf) (CVE-2026-7736) | MODERATE | GoBGP has an Integer Underflow Issue | introduced 0, fixed 4.4.0 | 4.4.0 | 2026-05-04 |
| [GHSA-vm3g-8xwv-mxfp](https://github.com/advisories/GHSA-vm3g-8xwv-mxfp) (CVE-2026-7734) | MODERATE | GoBGP has an Improper Resource Shutdown or Release | introduced 0, fixed 4.4.0 | 4.4.0 | 2026-05-04 |
| [GHSA-8rxh-r2p6-7f2q](https://github.com/advisories/GHSA-8rxh-r2p6-7f2q) (CVE-2026-41643) | HIGH | GoBGP has Remote Denial of Service (Panic) in UpdatePathAttrs4ByteAs via Malformed BGP UPDATE | introduced 0, fixed 4.3.0 | 4.3.0 | 2026-04-29 |
| [GHSA-7235-89m6-f4px](https://github.com/advisories/GHSA-7235-89m6-f4px) (CVE-2026-41642) | HIGH | GoBGP has Remote Denial of Service (Panic) via Malformed Well-known Path Attribute | introduced 4.3.0, fixed 4.4.0; versions 4.3.0 | 4.4.0 | 2026-04-29 |
| [GHSA-4p9m-8gc4-rw2h](https://github.com/advisories/GHSA-4p9m-8gc4-rw2h) (CVE-2026-30405) | HIGH | GoBGP vulnerable to a denial of service via the NEXT_HOP path attribute | introduced 0, fixed 4.4.0 | 4.4.0 | 2026-03-16 |
