---
id: "ghsa-package-go-oras.land-oras-go-v2"
title: "oras.land/oras-go/v2"
aliases:
  - "Go/oras.land/oras-go/v2"
  - "oras.land/oras-go/v2 (Go)"
  - "pkg:golang/oras.land/oras-go/v2"
  - "oras-go"
ghsaPackage:
  ecosystem: "Go"
  name: "oras.land/oras-go/v2"
  advisories: 7
  moderate: 3
  high: 3
  low: 1
  latest: "2026-09-17"
---

# oras.land/oras-go/v2

Security advisories reviewed by GitHub for the Go package oras.land/oras-go/v2: 7 advisories (3 high, 3 moderate, 1 low), most recently published 2026-09-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=oras.land%2Foras-go%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-h7vf-4x9w-h99v](https://github.com/advisories/GHSA-h7vf-4x9w-h99v) (CVE-2026-85732) | MODERATE | oras-go: Blind SSRF via unvalidated Link header URL in pagination allows internal network probing | introduced 0, fixed 2.6.2 | 2.6.2 | 2026-09-17 |
| [GHSA-m37j-52j7-pjw7](https://github.com/advisories/GHSA-m37j-52j7-pjw7) (CVE-2026-85731) | HIGH | oras-go: Arbitrary file write outside file.Store root via symlink-chain bypass in tar extraction (pushDir) | introduced 0, fixed 2.6.2 | 2.6.2 | 2026-09-17 |
| [GHSA-vh4v-2xq2-g5cg](https://github.com/advisories/GHSA-vh4v-2xq2-g5cg) | MODERATE | ORAS Go forwards registry credentials across registry redirects | introduced 0, fixed 2.6.1 | 2.6.1 | 2026-07-01 |
| [GHSA-fxhp-mv3v-67qp](https://github.com/advisories/GHSA-fxhp-mv3v-67qp) (CVE-2026-50163) | HIGH | \`oras-go\` tar extraction: Hardlink entry with relative Linkname escapes extract dir via process CWD resolution | introduced 0, fixed 2.6.2 | 2.6.2 | 2026-07-01 |
| [GHSA-8xwf-rjm4-xvhv](https://github.com/advisories/GHSA-8xwf-rjm4-xvhv) (CVE-2026-50162) | MODERATE | oras-go has file store write outside workingDir via symlink traversal | introduced 0, fixed 2.6.1 | 2.6.1 | 2026-07-01 |
| [GHSA-jxpm-75mh-9fp7](https://github.com/advisories/GHSA-jxpm-75mh-9fp7) (CVE-2026-50151) | HIGH | oras-go blob upload vulnerable to credential forwarding via unvalidated Location header | introduced 0, fixed 2.6.1 | 2.6.1 | 2026-07-01 |
| [GHSA-xf85-363p-868w](https://github.com/advisories/GHSA-xf85-363p-868w) (CVE-2026-48978) | LOW | oras-go: Malicious registry can hijack Bearer token realm to exfiltrate credentials and refresh tokens | introduced 0, fixed 2.6.1 | 2.6.1 | 2026-07-01 |
