---
id: "ghsa-package-go-github.com-openziti-zrok-v2"
title: "github.com/openziti/zrok/v2"
aliases:
  - "Go/github.com/openziti/zrok/v2"
  - "github.com/openziti/zrok/v2 (Go)"
  - "pkg:golang/github.com/openziti/zrok/v2"
  - "zrok"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/openziti/zrok/v2"
  advisories: 5
  high: 3
  moderate: 2
  latest: "2026-05-19"
---

# github.com/openziti/zrok/v2

Security advisories reviewed by GitHub for the Go package github.com/openziti/zrok/v2: 5 advisories (3 high, 2 moderate), most recently published 2026-05-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fopenziti%2Fzrok%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c656-jcx2-7pqj](https://github.com/advisories/GHSA-c656-jcx2-7pqj) (CVE-2026-45576) | HIGH | zrok copy writes attacker-controlled WebDAV paths outside the destination root | introduced 0, fixed 2.0.3 | 2.0.3 | 2026-05-19 |
| [GHSA-74m3-9qvm-rp9h](https://github.com/advisories/GHSA-74m3-9qvm-rp9h) (CVE-2026-42275) | HIGH | zrok: WebDAV drive backend follows symlinks outside DriveRoot, enabling host filesystem read/write | introduced 0, fixed 2.0.2 | 2.0.2 | 2026-04-25 |
| [GHSA-3jpj-v3xr-5h6g](https://github.com/advisories/GHSA-3jpj-v3xr-5h6g) (CVE-2026-40304) | MODERATE | zrok: Broken ownership check in DELETE /api/v2/unaccess allows non-admin to delete global frontend records | introduced 0, fixed 2.0.1 | 2.0.1 | 2026-04-16 |
| [GHSA-cpf9-ph2j-ccr9](https://github.com/advisories/GHSA-cpf9-ph2j-ccr9) (CVE-2026-40303) | HIGH | zrok: Unauthenticated DoS via unbounded memory allocation in striped session cookie parsing | introduced 0, fixed 2.0.1 | 2.0.1 | 2026-04-16 |
| [GHSA-4fxq-2x3x-6xqx](https://github.com/advisories/GHSA-4fxq-2x3x-6xqx) (CVE-2026-40302) | MODERATE | zrok: Reflected XSS in GitHub OAuth callback via unsanitized refreshInterval error rendering | introduced 0, fixed 2.0.1 | 2.0.1 | 2026-04-16 |
