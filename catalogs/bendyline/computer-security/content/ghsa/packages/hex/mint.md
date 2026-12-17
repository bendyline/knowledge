---
id: "ghsa-package-hex-mint"
title: "mint"
aliases:
  - "Hex/mint"
  - "mint (Hex)"
  - "pkg:hex/mint"
ghsaPackage:
  ecosystem: "Hex"
  name: "mint"
  advisories: 5
  high: 3
  moderate: 1
  low: 1
  latest: "2026-12-15"
---

# mint

Security advisories reviewed by GitHub for the Hex package mint: 5 advisories (3 high, 1 moderate, 1 low), most recently published 2026-12-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Hex&q=mint>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c59h-fq4p-r36r](../../2026/12/GHSA-c59h-fq4p-r36r.md) (CVE-2026-56810) | HIGH | Mint HTTP/1 chunked response decoder allows unbounded memory consumption | introduced 0.5.0, fixed 1.9.1 | 1.9.1 | 2026-12-15 |
| [GHSA-g586-ccqf-7x4r](https://github.com/advisories/GHSA-g586-ccqf-7x4r) (CVE-2026-48862) | HIGH | mint: Unbounded streams map growth via PUSH_PROMISE without follow-up HEADERS | introduced 0.2.0, fixed 1.9.0 | 1.9.0 | 2026-07-09 |
| [GHSA-2p26-p43x-fhp8](https://github.com/advisories/GHSA-2p26-p43x-fhp8) (CVE-2026-49754) | HIGH | mint: Unbounded CONTINUATION/HEADERS frame accumulation (CONTINUATION flood) | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-07-09 |
| [GHSA-mjqx-c6f6-7rc2](https://github.com/advisories/GHSA-mjqx-c6f6-7rc2) (CVE-2026-49753) | MODERATE | mint: Content-Length header accepts non-RFC "+" sign prefix | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-07-09 |
| [GHSA-2pg6-44cx-c49v](https://github.com/advisories/GHSA-2pg6-44cx-c49v) (CVE-2026-48861) | LOW | mint has potential CRLF injection in its HTTP request line via unvalidated \`method\`/\`target\` | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-07-09 |
