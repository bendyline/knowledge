---
id: "ghsa-package-crates-io-atomic-server"
title: "atomic-server"
aliases:
  - "crates.io/atomic-server"
  - "atomic-server (crates.io)"
  - "pkg:cargo/atomic-server"
ghsaPackage:
  ecosystem: "crates.io"
  name: "atomic-server"
  advisories: 4
  high: 3
  critical: 1
  latest: "2026-11-18"
---

# atomic-server

Security advisories reviewed by GitHub for the crates.io package atomic-server: 4 advisories (1 critical, 3 high), most recently published 2026-11-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=atomic-server>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-ff87-73jp-f3v4](../../2026/11/GHSA-ff87-73jp-f3v4.md) (CVE-2026-69158) | HIGH | Atomic Server: Unauthenticated full-response SSRF in Atomic-Server /bookmark endpoint | introduced 0, last_affected 0.40.1 |  | 2026-11-18 |
| [GHSA-pfwx-xjp4-qxcj](../../2026/11/GHSA-pfwx-xjp4-qxcj.md) (CVE-2026-69157) | CRITICAL | Atomic Server: Unauthenticated \`/setup\` invite grants write access to the entire Drive | introduced 0.29.0, last_affected 0.40.1 |  | 2026-11-18 |
| [GHSA-8vc4-8hjq-988p](../../2026/11/GHSA-8vc4-8hjq-988p.md) (CVE-2026-69156) | HIGH | Atomic Server: Arbitrary file read via user-controlled \`internalId\` in the \`/download\` handler (leaks root agent private key) | introduced 0.30.0, last_affected 0.40.1 |  | 2026-11-18 |
| [GHSA-x277-3wcg-g9r2](../../2026/11/GHSA-x277-3wcg-g9r2.md) (CVE-2026-69155) | HIGH | Atomic Server: Stored XSS via uploaded files served inline (same-origin) on \`/download\` → account takeover | introduced 0.30.0, last_affected 0.40.1 |  | 2026-11-18 |
