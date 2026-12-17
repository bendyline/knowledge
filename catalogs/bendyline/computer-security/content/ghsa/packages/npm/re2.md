---
id: "ghsa-package-npm-re2"
title: "re2"
aliases:
  - "npm/re2"
  - "re2 (npm)"
  - "pkg:npm/re2"
ghsaPackage:
  ecosystem: "npm"
  name: "re2"
  advisories: 4
  moderate: 4
  latest: "2026-08-06"
---

# re2

Security advisories reviewed by GitHub for the npm package re2: 4 advisories (4 moderate), most recently published 2026-08-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=re2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-j4r3-hg7j-8chg](https://github.com/advisories/GHSA-j4r3-hg7j-8chg) (CVE-2026-71498) | MODERATE | node-re2: Out-of-bounds heap read in \`replace\`/\`split\` via a \`Buffer\` ending in a truncated multi-byte UTF-8 character → adjacent heap memory disclosed to JavaScript | introduced 0, fixed 1.26.1 | 1.26.1 | 2026-08-06 |
| [GHSA-8hcv-x26h-mcgp](https://github.com/advisories/GHSA-8hcv-x26h-mcgp) (CVE-2026-71430) | MODERATE | node-re2: String.prototype.replace(re2, template) aborts the Node process (uncatchable ToLocalChecked on empty MaybeLocal) when the result exceeds V8's max string length | introduced 0, fixed 1.25.1 | 1.25.1 | 2026-08-06 |
| [GHSA-ff84-5f28-78qj](https://github.com/advisories/GHSA-ff84-5f28-78qj) (CVE-2026-67550) | MODERATE | re2: Out-of-bounds heap read in \`exec\`/\`test\`/\`match\` via attacker-influenced \`lastIndex\` on a non-ASCII subject → uncatchable process crash (DoS) | introduced 0, fixed 1.25.2 | 1.25.2 | 2026-07-31 |
| [GHSA-6hxr-mr5r-9836](https://github.com/advisories/GHSA-6hxr-mr5r-9836) (CVE-2026-68499) | MODERATE | re2: Global \`String.prototype.match\` with an empty-matchable pattern never advances → infinite loop with unbounded native memory growth (DoS) | introduced 0, fixed 1.25.2 | 1.25.2 | 2026-07-31 |
