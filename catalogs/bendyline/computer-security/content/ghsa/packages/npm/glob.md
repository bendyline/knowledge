---
id: "ghsa-package-npm-glob"
title: "glob"
aliases:
  - "npm/glob"
  - "glob (npm)"
  - "pkg:npm/glob"
ghsaPackage:
  ecosystem: "npm"
  name: "glob"
  advisories: 6
  moderate: 4
  high: 2
  latest: "2026-12-04"
---

# glob

Security advisories reviewed by GitHub for the npm package glob: 6 advisories (2 high, 4 moderate), most recently published 2026-12-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=glob>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c6wh-w8c3-cv3g](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g) (CVE-2026-144291) | MODERATE | Glob: Absolute \`ignore\` pattern silently bypassed when \`root\`/\`cwd\` path contains braces | introduced 0, fixed 14.0.6 | 14.0.6 | 2026-12-04 |
| [GHSA-qxr8-q827-836c](https://github.com/advisories/GHSA-qxr8-q827-836c) (CVE-2026-137196) | MODERATE | Glob : \`ignore\` patterns lack the braceExpandMax limit applied to \`pattern\` | introduced 13.0.5, fixed 14.0.6 | 14.0.6 | 2026-12-01 |
| [GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) (CVE-2026-118773) | MODERATE | Glob: AbortSignal cancellation bypass allows post-timeout filesystem traversal | introduced 14.0.0, fixed 14.0.2 | 14.0.2 | 2026-10-30 |
| [GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) (CVE-2026-118773) | MODERATE | Glob: AbortSignal cancellation bypass allows post-timeout filesystem traversal | introduced 9.0.0, fixed 13.0.7 | 13.0.7 | 2026-10-30 |
| [GHSA-5j98-mcp5-4vw2](https://github.com/advisories/GHSA-5j98-mcp5-4vw2) (CVE-2025-64756) | HIGH | glob CLI: Command injection via -c/--cmd executes matches with shell\:true | introduced 11.0.0, fixed 11.1.0 | 11.1.0 | 2025-11-17 |
| [GHSA-5j98-mcp5-4vw2](https://github.com/advisories/GHSA-5j98-mcp5-4vw2) (CVE-2025-64756) | HIGH | glob CLI: Command injection via -c/--cmd executes matches with shell\:true | introduced 10.2.0, fixed 10.5.0 | 10.5.0 | 2025-11-17 |
