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
  advisories: 12
  low: 1
  moderate: 9
  high: 2
  latest: "2026-12-31"
---

# glob

Security advisories reviewed by GitHub for the npm package glob: 12 advisories (2 high, 9 moderate, 1 low), most recently published 2026-12-31. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=glob>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-w4g8-mp59-hhc3](https://github.com/advisories/GHSA-w4g8-mp59-hhc3) (CVE-2026-162268) | LOW | Glob: Bypass of childrenIgnored() in GlobWalker.#step() and Processor.processPatterns() for Literal Path Prefixes | introduced 9.2.0, fixed 15.0.14 | 15.0.14 | 2026-12-31 |
| [GHSA-ph72-6qx5-m2gq](https://github.com/advisories/GHSA-ph72-6qx5-m2gq) (CVE-2026-162270) | MODERATE | Glob: includeChildMatches\:false ignore pattern built from unescaped directory name leaks children and suppresses siblings | introduced 10.4.0, fixed 15.0.5 | 15.0.5 | 2026-12-30 |
| [GHSA-c2rc-mfgr-7g6v](https://github.com/advisories/GHSA-c2rc-mfgr-7g6v) (CVE-2026-162274) | MODERATE | Glob: Absolute \`ignore\` pattern silently bypassed when the \`root\` path contains a literal backslash on POSIX | introduced 14.0.0, fixed 14.0.9 | 14.0.9 | 2026-12-30 |
| [GHSA-c2rc-mfgr-7g6v](https://github.com/advisories/GHSA-c2rc-mfgr-7g6v) (CVE-2026-162274) | MODERATE | Glob: Absolute \`ignore\` pattern silently bypassed when the \`root\` path contains a literal backslash on POSIX | introduced 15.0.0, fixed 15.0.3 | 15.0.3 | 2026-12-30 |
| [GHSA-hp5p-9wvv-f553](https://github.com/advisories/GHSA-hp5p-9wvv-f553) (CVE-2026-162277) | MODERATE | Glob: Incomplete fix for CVE-2026-144291 still drops absolute ignore in bundled build when root has braces and windowsPathsNoEscape is set | introduced 14.0.6, fixed 14.0.8 | 14.0.8 | 2026-12-30 |
| [GHSA-hp5p-9wvv-f553](https://github.com/advisories/GHSA-hp5p-9wvv-f553) (CVE-2026-162277) | MODERATE | Glob: Incomplete fix for CVE-2026-144291 still drops absolute ignore in bundled build when root has braces and windowsPathsNoEscape is set | introduced 15.0.0, fixed 15.0.1 | 15.0.1 | 2026-12-30 |
| [GHSA-c6wh-w8c3-cv3g](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g) (CVE-2026-144291) | MODERATE | Glob: Absolute \`ignore\` pattern silently bypassed when \`root\`/\`cwd\` path contains braces | introduced 14.0.0, fixed 14.0.6 | 14.0.6 | 2026-12-04 |
| [GHSA-qxr8-q827-836c](https://github.com/advisories/GHSA-qxr8-q827-836c) (CVE-2026-137196) | MODERATE | Glob : \`ignore\` patterns lack the braceExpandMax limit applied to \`pattern\` | introduced 13.0.5, fixed 14.0.6 | 14.0.6 | 2026-12-01 |
| [GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) (CVE-2026-118773) | MODERATE | Glob: AbortSignal cancellation bypass allows post-timeout filesystem traversal | introduced 14.0.0, fixed 14.0.2 | 14.0.2 | 2026-10-30 |
| [GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) (CVE-2026-118773) | MODERATE | Glob: AbortSignal cancellation bypass allows post-timeout filesystem traversal | introduced 9.0.0, fixed 13.0.7 | 13.0.7 | 2026-10-30 |
| [GHSA-5j98-mcp5-4vw2](https://github.com/advisories/GHSA-5j98-mcp5-4vw2) (CVE-2025-64756) | HIGH | glob CLI: Command injection via -c/--cmd executes matches with shell\:true | introduced 11.0.0, fixed 11.1.0 | 11.1.0 | 2025-11-17 |
| [GHSA-5j98-mcp5-4vw2](https://github.com/advisories/GHSA-5j98-mcp5-4vw2) (CVE-2025-64756) | HIGH | glob CLI: Command injection via -c/--cmd executes matches with shell\:true | introduced 10.2.0, fixed 10.5.0 | 10.5.0 | 2025-11-17 |
