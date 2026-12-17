---
id: "ghsa-package-go-github.com-gohugoio-hugo"
title: "github.com/gohugoio/hugo"
aliases:
  - "Go/github.com/gohugoio/hugo"
  - "github.com/gohugoio/hugo (Go)"
  - "pkg:golang/github.com/gohugoio/hugo"
  - "hugo"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/gohugoio/hugo"
  advisories: 14
  moderate: 12
  high: 2
  latest: "2026-12-01"
---

# github.com/gohugoio/hugo

Security advisories reviewed by GitHub for the Go package github.com/gohugoio/hugo: 14 advisories (2 high, 12 moderate), most recently published 2026-12-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgohugoio%2Fhugo>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-4whp-jx7j-xvrm](https://github.com/advisories/GHSA-4whp-jx7j-xvrm) | MODERATE | Hugo highlight wrapperClass option allows stored cross-site scripting | introduced 0.140.2, fixed 0.170.0 | 0.170.0 | 2026-12-01 |
| [GHSA-r48v-r4vw-h9v8](https://github.com/advisories/GHSA-r48v-r4vw-h9v8) | MODERATE | Hugo: Build-host file disclosure through path traversal in vendored module metadata | introduced 0.56.0, fixed 0.170.0 | 0.170.0 | 2026-12-01 |
| [GHSA-r73q-gwx2-fpxm](https://github.com/advisories/GHSA-r73q-gwx2-fpxm) | MODERATE | Hugo theme-defined module replacements bypass mount restrictions and widen the Node.js read sandbox | introduced 0.152.0, fixed 0.168.0 | 0.168.0 | 2026-11-30 |
| [GHSA-r46f-3rpw-hxrv](https://github.com/advisories/GHSA-r46f-3rpw-hxrv) | HIGH | Hugo: security.http.urls deny rules bypassed by alternate IPv4 encodings (SSRF) | introduced 0.162.0, fixed 0.163.1 | 0.163.1 | 2026-06-19 |
| [GHSA-c3wq-j5vh-68rc](https://github.com/advisories/GHSA-c3wq-j5vh-68rc) | MODERATE | Hugo: Symlink confinement bypass in os.ReadFile | introduced 0.123.0, fixed 0.163.1 | 0.163.1 | 2026-06-19 |
| [GHSA-q76j-gcg9-vxc6](https://github.com/advisories/GHSA-q76j-gcg9-vxc6) | MODERATE | Hugo: XSS via unescaped code-fence language in default code block renderer | introduced 0.60.0, fixed 0.163.3 | 0.163.3 | 2026-06-19 |
| [GHSA-fw87-fv5r-9fpw](https://github.com/advisories/GHSA-fw87-fv5r-9fpw) (CVE-2026-50135) | MODERATE | Hugo: Symlink confinement bypass in resources.Get | introduced 0.123.0, fixed 0.162.0 | 0.162.0 | 2026-06-16 |
| [GHSA-vxgm-5rmg-5w8g](https://github.com/advisories/GHSA-vxgm-5rmg-5w8g) (CVE-2026-50134) | MODERATE | Hugo: security.http.urls allow-list bypass via HTTP redirects | introduced 0.91.0, fixed 0.162.0 | 0.162.0 | 2026-06-16 |
| [GHSA-c54g-xjwj-8g82](https://github.com/advisories/GHSA-c54g-xjwj-8g82) (CVE-2026-50133) | MODERATE | Hugo: XSS via text/html content files | introduced 0, fixed 0.162.0 | 0.162.0 | 2026-06-16 |
| [GHSA-x597-9fr4-5857](https://github.com/advisories/GHSA-x597-9fr4-5857) (CVE-2026-44301) | MODERATE | Hugo's Node tool execution allows file system access outside the project directory | introduced 0.43.0, fixed 0.161.0 | 0.161.0 | 2026-05-06 |
| [GHSA-mcv8-8m8x-48pg](https://github.com/advisories/GHSA-mcv8-8m8x-48pg) (CVE-2026-35166) | MODERATE | Hugo: Certain markdown links are not properly escaped | introduced 0.60.0, fixed 0.159.2 | 0.159.2 | 2026-04-03 |
| [GHSA-c2xf-9v2r-r2rx](https://github.com/advisories/GHSA-c2xf-9v2r-r2rx) (CVE-2024-55601) | MODERATE | Hugo does not escape some attributes in internal templates | introduced 0.123.0, fixed 0.139.4 | 0.139.4 | 2024-12-09 |
| [GHSA-ppf8-hhpp-f5hj](https://github.com/advisories/GHSA-ppf8-hhpp-f5hj) (CVE-2024-32875) | MODERATE | Hugo Markdown titles do not escaped in internal render hooks | introduced 0.123.0, fixed 0.125.3 | 0.125.3 | 2024-04-23 |
| [GHSA-8j34-9876-pvfq](https://github.com/advisories/GHSA-8j34-9876-pvfq) (CVE-2020-26284) | HIGH | Hugo can execute a binary from the current directory on Windows | introduced 0, fixed 0.79.1 | 0.79.1 | 2021-06-23 |
