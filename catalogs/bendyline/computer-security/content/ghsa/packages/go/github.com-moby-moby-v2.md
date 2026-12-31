---
id: "ghsa-package-go-github.com-moby-moby-v2"
title: "github.com/moby/moby/v2"
aliases:
  - "Go/github.com/moby/moby/v2"
  - "github.com/moby/moby/v2 (Go)"
  - "pkg:golang/github.com/moby/moby/v2"
  - "moby"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/moby/moby/v2"
  advisories: 7
  high: 4
  moderate: 3
  latest: "2026-12-21"
---

# github.com/moby/moby/v2

Security advisories reviewed by GitHub for the Go package github.com/moby/moby/v2: 7 advisories (4 high, 3 moderate), most recently published 2026-12-21. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fmoby%2Fmoby%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7cfq-22r6-qp73](../../2026/12/GHSA-7cfq-22r6-qp73.md) (CVE-2026-92543) | HIGH | Docker Engine insecure-registry fallback via malicious DNS responses | introduced 0, fixed 2.0.0-beta.25 | 2.0.0-beta.25 | 2026-12-21 |
| [GHSA-6m9p-4h64-m6vh](https://github.com/advisories/GHSA-6m9p-4h64-m6vh) (CVE-2026-92542) | MODERATE | Moby allows unprivileged local users to inject frames into encrypted Swarm overlay networks | introduced 0, fixed 2.0.0-beta.25 | 2.0.0-beta.25 | 2026-12-03 |
| [GHSA-rg2x-37c3-w2rh](https://github.com/advisories/GHSA-rg2x-37c3-w2rh) (CVE-2026-42306) | HIGH | Docker: Race condition in docker cp allows bind mount redirection to host path | introduced 0, fixed 2.0.0-beta.14 | 2.0.0-beta.14 | 2026-05-18 |
| [GHSA-vp62-88p7-qqf5](https://github.com/advisories/GHSA-vp62-88p7-qqf5) (CVE-2026-41568) | MODERATE | Docker: Race condition in docker cp allows creation of arbitrary empty files on the host via symlink swap | introduced 0, fixed 2.0.0-beta.14 | 2.0.0-beta.14 | 2026-05-18 |
| [GHSA-x86f-5xw2-fm2r](https://github.com/advisories/GHSA-x86f-5xw2-fm2r) (CVE-2026-41567) | HIGH | Docker: \`PUT /containers/\{id\}/archive\` executes container binary on the host | introduced 0, fixed 2.0.0-beta.14 | 2.0.0-beta.14 | 2026-05-18 |
| [GHSA-x744-4wpc-v9h2](https://github.com/advisories/GHSA-x744-4wpc-v9h2) (CVE-2026-34040) | HIGH | Moby has AuthZ plugin bypass when provided oversized request bodies | introduced 0, fixed 2.0.0-beta.8 | 2.0.0-beta.8 | 2026-03-27 |
| [GHSA-pxq6-2prw-chj9](https://github.com/advisories/GHSA-pxq6-2prw-chj9) (CVE-2026-33997) | MODERATE | Moby has an Off-by-one error in its plugin privilege validation | introduced 0, fixed 2.0.0-beta.8 | 2.0.0-beta.8 | 2026-03-27 |
