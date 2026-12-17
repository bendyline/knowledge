---
id: "ghsa-package-go-chainguard.dev-melange"
title: "chainguard.dev/melange"
aliases:
  - "Go/chainguard.dev/melange"
  - "chainguard.dev/melange (Go)"
  - "pkg:golang/chainguard.dev/melange"
  - "melange"
ghsaPackage:
  ecosystem: "Go"
  name: "chainguard.dev/melange"
  advisories: 9
  high: 4
  low: 1
  moderate: 4
  latest: "2026-07-10"
---

# chainguard.dev/melange

Security advisories reviewed by GitHub for the Go package chainguard.dev/melange: 9 advisories (4 high, 4 moderate, 1 low), most recently published 2026-07-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=chainguard.dev%2Fmelange>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fpg8-7664-jc5q](https://github.com/advisories/GHSA-fpg8-7664-jc5q) (CVE-2026-54174) | HIGH | melange: Incomplete package integrity verification allows data section substitution | introduced 0, fixed 0.50.4 | 0.50.4 | 2026-07-10 |
| [GHSA-q2pw-xx38-p64j](https://github.com/advisories/GHSA-q2pw-xx38-p64j) (CVE-2026-29051) | LOW | melange has Path Traversal via .PKGINFO in --persist-lint-results | introduced 0.32.0, fixed 0.43.4 | 0.43.4 | 2026-04-23 |
| [GHSA-98f2-w9h9-7fp9](https://github.com/advisories/GHSA-98f2-w9h9-7fp9) (CVE-2026-29050) | MODERATE | melange has Path Traversal When Resolving External Pipelines via Unvalidated pipeline\[\].uses | introduced 0.32.0, fixed 0.43.4 | 0.43.4 | 2026-04-23 |
| [GHSA-7rp8-r62p-q6wc](https://github.com/advisories/GHSA-7rp8-r62p-q6wc) (CVE-2026-29049) | MODERATE | \`melange update-cache\` has unbounded HTTP download that can exhaust disk in CI | introduced 0, fixed 0.43.4 | 0.43.4 | 2026-03-02 |
| [GHSA-2w4f-9fgg-q2v9](https://github.com/advisories/GHSA-2w4f-9fgg-q2v9) (CVE-2026-25145) | MODERATE | melange has a path traversal in license-path which allows reading files outside workspace | introduced 0.14.0, fixed 0.40.3 | 0.40.3 | 2026-02-04 |
| [GHSA-rf4g-89h5-crcr](https://github.com/advisories/GHSA-rf4g-89h5-crcr) (CVE-2026-25143) | HIGH | melange affected by potential host command execution via license-check YAML mode patch pipeline | introduced 0.10.0, fixed 0.40.3 | 0.40.3 | 2026-02-04 |
| [GHSA-vqqr-rmpc-hhg2](https://github.com/advisories/GHSA-vqqr-rmpc-hhg2) (CVE-2026-24844) | HIGH | melange pipeline working-directory could allow command injection | introduced 0.3.0, fixed 0.40.3 | 0.40.3 | 2026-02-03 |
| [GHSA-qxx2-7h4c-83f4](https://github.com/advisories/GHSA-qxx2-7h4c-83f4) (CVE-2026-24843) | HIGH | melange QEMU runner could write files outside workspace directory | introduced 0.11.3, fixed 0.40.3 | 0.40.3 | 2026-02-03 |
| [GHSA-5662-cv6m-63wh](https://github.com/advisories/GHSA-5662-cv6m-63wh) (CVE-2025-54059) | MODERATE | melange's world-writable permissions expose SBOM files to potential image tampering | introduced 0.23.0, fixed 0.29.5 | 0.29.5 | 2025-07-18 |
