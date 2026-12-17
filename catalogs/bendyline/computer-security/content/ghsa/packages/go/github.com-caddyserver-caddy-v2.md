---
id: "ghsa-package-go-github.com-caddyserver-caddy-v2"
title: "github.com/caddyserver/caddy/v2"
aliases:
  - "Go/github.com/caddyserver/caddy/v2"
  - "github.com/caddyserver/caddy/v2 (Go)"
  - "pkg:golang/github.com/caddyserver/caddy/v2"
  - "caddy"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/caddyserver/caddy/v2"
  advisories: 17
  low: 1
  moderate: 9
  high: 7
  latest: "2026-10-28"
---

# github.com/caddyserver/caddy/v2

Security advisories reviewed by GitHub for the Go package github.com/caddyserver/caddy/v2: 17 advisories (7 high, 9 moderate, 1 low), most recently published 2026-10-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcaddyserver%2Fcaddy%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8qx7-j2v2-x6q5](https://github.com/advisories/GHSA-8qx7-j2v2-x6q5) (CVE-2026-55458) | LOW | Caddy has an RFC 7230 §6.1 compliance issue / Hop-by-hop headers that leak through | introduced 0, fixed 2.11.5 | 2.11.5 | 2026-10-28 |
| [GHSA-j8px-rmrx-76h9](https://github.com/advisories/GHSA-j8px-rmrx-76h9) (CVE-2026-77281) | MODERATE | Caddy: rewrite placeholder re-expansion, unbounded body buffer DoS, and fileHidden case-sensitivity bypass | introduced 0, fixed 2.11.4 | 2.11.4 | 2026-09-18 |
| [GHSA-vcc4-2c75-vc9v](https://github.com/advisories/GHSA-vcc4-2c75-vc9v) (CVE-2026-52846) | MODERATE | Caddy: stripHTML template function bypass | introduced 0, fixed 2.11.4 | 2.11.4 | 2026-06-16 |
| [GHSA-f59h-q822-g45g](https://github.com/advisories/GHSA-f59h-q822-g45g) (CVE-2026-52845) | HIGH | Caddy: FastCGI header normalization bypass in \`forward_auth copy_headers\` | introduced 0, fixed 2.11.4 | 2.11.4 | 2026-06-16 |
| [GHSA-qrp7-cvwr-j2c6](https://github.com/advisories/GHSA-qrp7-cvwr-j2c6) (CVE-2026-52844) | HIGH | Caddy: Windows \`file_server\` path authorization bypass via encoded backslash | introduced 0, fixed 2.11.4 | 2.11.4 | 2026-06-16 |
| [GHSA-gx7w-56w6-g48x](https://github.com/advisories/GHSA-gx7w-56w6-g48x) | MODERATE | Caddy: Remote Admin Authorization Bypass on PKI Endpoints via Prefix-Based Path Matching | introduced 0, fixed 2.11.3 | 2.11.3 | 2026-05-19 |
| [GHSA-wwhq-w58m-w29c](https://github.com/advisories/GHSA-wwhq-w58m-w29c) | MODERATE | Caddy CVE-2026-30852 Fix Bypass | introduced 2.11.0, last_affected 2.11.2 |  | 2026-05-19 |
| [GHSA-x5w9-xh9r-mvfc](https://github.com/advisories/GHSA-x5w9-xh9r-mvfc) (CVE-2026-45692) | MODERATE | Caddy: Remote Admin Authorization Bypass in \`/config\` API via Array Index Normalization | introduced 2.4.0, fixed 2.11.3 | 2.11.3 | 2026-05-19 |
| [GHSA-m675-2p33-xv9g](https://github.com/advisories/GHSA-m675-2p33-xv9g) (CVE-2026-45135) | HIGH | Caddy: Unsafe Unicode Handling in FastCGI splitPos Allows Execution of Non-PHP Files | introduced 2.7.0, fixed 2.11.3 | 2.11.3 | 2026-05-18 |
| [GHSA-5r3v-vc8m-m96g](https://github.com/advisories/GHSA-5r3v-vc8m-m96g) (CVE-2026-27590) | HIGH | Caddy: Unicode case-folding length expansion causes incorrect split_path index in FastCGI transport | introduced 0, fixed 2.11.1 | 2.11.1 | 2026-02-24 |
| [GHSA-879p-475x-rqh2](https://github.com/advisories/GHSA-879p-475x-rqh2) (CVE-2026-27589) | MODERATE | Caddy is vulnerable to cross-origin config application via local admin API /load | introduced 0, fixed 2.11.1 | 2.11.1 | 2026-02-24 |
| [GHSA-x76f-jf84-rqj8](https://github.com/advisories/GHSA-x76f-jf84-rqj8) (CVE-2026-27588) | HIGH | Caddy: MatchHost becomes case-sensitive for large host lists (\>100), enabling host-based route/auth bypass | introduced 0, fixed 2.11.1 | 2.11.1 | 2026-02-24 |
| [GHSA-g7pc-pc7g-h8jh](https://github.com/advisories/GHSA-g7pc-pc7g-h8jh) (CVE-2026-27587) | HIGH | Caddy: MatchPath %xx (escaped-path) branch skips case normalization, enabling path-based route/auth bypass | introduced 0, fixed 2.11.1 | 2.11.1 | 2026-02-24 |
| [GHSA-hffm-g8v7-wrv7](https://github.com/advisories/GHSA-hffm-g8v7-wrv7) (CVE-2026-27586) | HIGH | Caddy: mTLS client authentication silently fails open when CA certificate file is missing or malformed | introduced 0, fixed 2.11.1 | 2.11.1 | 2026-02-24 |
| [GHSA-4xrr-hq4w-6vf4](https://github.com/advisories/GHSA-4xrr-hq4w-6vf4) (CVE-2026-27585) | MODERATE | Caddy: Improper sanitization of glob characters in file matcher may lead to bypassing security protections | introduced 0, fixed 2.11.1 | 2.11.1 | 2026-02-24 |
| [GHSA-qpm3-vr34-h8w8](https://github.com/advisories/GHSA-qpm3-vr34-h8w8) (CVE-2022-28923) | MODERATE | Open Redirect in Caddy | introduced 0, fixed 2.5.0-beta.1 | 2.5.0-beta.1 | 2023-02-07 |
| [GHSA-2927-hv3p-f3vp](https://github.com/advisories/GHSA-2927-hv3p-f3vp) (CVE-2022-29718) | MODERATE | Open redirect in caddy | introduced 0, fixed 2.5.0 | 2.5.0 | 2022-06-03 |
