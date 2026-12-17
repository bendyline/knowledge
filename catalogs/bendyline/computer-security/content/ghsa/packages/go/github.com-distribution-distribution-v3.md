---
id: "ghsa-package-go-github.com-distribution-distribution-v3"
title: "github.com/distribution/distribution/v3"
aliases:
  - "Go/github.com/distribution/distribution/v3"
  - "github.com/distribution/distribution/v3 (Go)"
  - "pkg:golang/github.com/distribution/distribution/v3"
  - "distribution"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/distribution/distribution/v3"
  advisories: 4
  moderate: 2
  high: 2
  latest: "2026-10-15"
---

# github.com/distribution/distribution/v3

Security advisories reviewed by GitHub for the Go package github.com/distribution/distribution/v3: 4 advisories (2 high, 2 moderate), most recently published 2026-10-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fdistribution%2Fdistribution%2Fv3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-685w-q87j-wqw3](https://github.com/advisories/GHSA-685w-q87j-wqw3) (CVE-2026-85747) | MODERATE | Distribution: Client \`manifests.Get()\` does not verify returned content against requested digest | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-10-15 |
| [GHSA-6pjf-3r9x-m592](https://github.com/advisories/GHSA-6pjf-3r9x-m592) (CVE-2026-41888) | MODERATE | Distribution's tag deletion bypasses \`storage.delete.enabled\` configuration | introduced 0, fixed 3.1.1 | 3.1.1 | 2026-05-04 |
| [GHSA-f2g3-hh2r-cwgc](https://github.com/advisories/GHSA-f2g3-hh2r-cwgc) (CVE-2026-35172) | HIGH | Distribution: stale blob access resurrection via repo-scoped redis descriptor cache invalidation | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-06 |
| [GHSA-3p65-76g6-3w7r](https://github.com/advisories/GHSA-3p65-76g6-3w7r) (CVE-2026-33540) | HIGH | Distribution affected by pull-through cache credential exfiltration via www-authenticate bearer realm | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-06 |
