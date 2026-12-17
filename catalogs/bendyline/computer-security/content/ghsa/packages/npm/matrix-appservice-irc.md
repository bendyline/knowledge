---
id: "ghsa-package-npm-matrix-appservice-irc"
title: "matrix-appservice-irc"
aliases:
  - "npm/matrix-appservice-irc"
  - "matrix-appservice-irc (npm)"
  - "pkg:npm/matrix-appservice-irc"
ghsaPackage:
  ecosystem: "npm"
  name: "matrix-appservice-irc"
  advisories: 9
  low: 2
  moderate: 5
  high: 2
  latest: "2025-02-25"
---

# matrix-appservice-irc

Security advisories reviewed by GitHub for the npm package matrix-appservice-irc: 9 advisories (2 high, 5 moderate, 2 low), most recently published 2025-02-25. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=matrix-appservice-irc>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5mvm-89c9-9gm5](https://github.com/advisories/GHSA-5mvm-89c9-9gm5) (CVE-2025-27146) | LOW | Matrix IRC Bridge allows IRC command injection to own puppeted user | introduced 0, fixed 3.0.4 | 3.0.4 | 2025-02-25 |
| [GHSA-w9mh-5x8j-9754](https://github.com/advisories/GHSA-w9mh-5x8j-9754) (CVE-2024-39691) | MODERATE | Malicious Matrix homeserver can leak truncated message content of messages it shouldn't have access to | introduced 0, fixed 2.0.1 | 2.0.1 | 2024-07-05 |
| [GHSA-wm4w-7h2q-3pf7](https://github.com/advisories/GHSA-wm4w-7h2q-3pf7) (CVE-2024-32000) | MODERATE | Matrix IRC Bridge truncated content of messages can be leaked | introduced 0, fixed 2.0.0 | 2.0.0 | 2024-04-11 |
| [GHSA-3pmj-jqqp-2mj3](https://github.com/advisories/GHSA-3pmj-jqqp-2mj3) (CVE-2023-38690) | MODERATE | matrix-appservice-irc IRC command injection via admin commands containing newlines | introduced 0, fixed 1.0.1 | 1.0.1 | 2023-08-04 |
| [GHSA-c7hh-3v6c-fj4q](https://github.com/advisories/GHSA-c7hh-3v6c-fj4q) (CVE-2023-38700) | LOW | matrix-appservice-irc events can be crafted to leak parts of targeted messages from other bridged rooms | introduced 0, fixed 1.0.1 | 1.0.1 | 2023-08-04 |
| [GHSA-ffwf-47x2-jpr8](https://github.com/advisories/GHSA-ffwf-47x2-jpr8) (CVE-2022-3971) | MODERATE | Matrix-appservice-irc vulnerable to sql injection via roomIds argument | introduced 0, fixed 0.36.0 | 0.36.0 | 2022-11-13 |
| [GHSA-cq7q-5c67-w39w](https://github.com/advisories/GHSA-cq7q-5c67-w39w) (CVE-2022-39202) | MODERATE | matrix-appservice-irc vulnerable to IRC mode parameter confusion | introduced 0, fixed 0.35.0 | 0.35.0 | 2022-09-15 |
| [GHSA-xvqg-mv25-rwvw](https://github.com/advisories/GHSA-xvqg-mv25-rwvw) (CVE-2022-39203) | HIGH | Parsing issue in matrix-org/node-irc leading to room takeovers | introduced 0, fixed 0.35.0 | 0.35.0 | 2022-09-15 |
| [GHSA-37hr-348p-rmf4](https://github.com/advisories/GHSA-37hr-348p-rmf4) (CVE-2022-29166) | HIGH | Improper handling of multiline messages in node-irc affects matrix-appservice-irc | introduced 0, fixed 0.33.2 | 0.33.2 | 2022-05-23 |
