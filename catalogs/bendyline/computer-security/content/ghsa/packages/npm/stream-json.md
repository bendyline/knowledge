---
id: "ghsa-package-npm-stream-json"
title: "stream-json"
aliases:
  - "npm/stream-json"
  - "stream-json (npm)"
  - "pkg:npm/stream-json"
ghsaPackage:
  ecosystem: "npm"
  name: "stream-json"
  advisories: 4
  moderate: 4
  latest: "2026-10-22"
---

# stream-json

Security advisories reviewed by GitHub for the npm package stream-json: 4 advisories (4 moderate), most recently published 2026-10-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=stream-json>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-jj87-hc4r-jwfw](https://github.com/advisories/GHSA-jj87-hc4r-jwfw) (CVE-2026-114129) | MODERATE | stream-json: FlexAssembler string/RegExp path filters join the full key stack per container start, giving O(depth^2) CPU denial of service | introduced 2.0.0, fixed 3.7.0 | 3.7.0 | 2026-10-22 |
| [GHSA-hqr4-qq8f-hg3x](https://github.com/advisories/GHSA-hqr4-qq8f-hg3x) (CVE-2026-104182) | MODERATE | stream-json: JSONC parser and verifier re-scan the whole accumulated comment on every input chunk | introduced 0, fixed 3.6.0 | 3.6.0 | 2026-10-05 |
| [GHSA-mjw6-4jj6-33hc](https://github.com/advisories/GHSA-mjw6-4jj6-33hc) (CVE-2026-104183) | MODERATE | stream-json has a prototype pollution issue: Assembler writes this.current\[this.key\] on plain objects | introduced 0, fixed 3.6.0 | 3.6.0 | 2026-10-05 |
| [GHSA-528h-pc64-c93x](https://github.com/advisories/GHSA-528h-pc64-c93x) (CVE-2026-71429) | MODERATE | stream-json: pick/ignore/filter/replace filters are O(depth²) on nested input — small crafted JSON blocks the event loop for seconds→minutes (DoS) | introduced 0, fixed 3.5.0 | 3.5.0 | 2026-09-03 |
