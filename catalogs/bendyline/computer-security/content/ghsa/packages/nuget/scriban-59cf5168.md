---
id: "ghsa-package-nuget-scriban-59cf5168"
title: "Scriban"
aliases:
  - "NuGet/Scriban"
  - "Scriban (NuGet)"
  - "pkg:nuget/Scriban"
ghsaPackage:
  ecosystem: "NuGet"
  name: "Scriban"
  advisories: 8
  high: 4
  moderate: 4
  latest: "2026-07-06"
---

# Scriban

Security advisories reviewed by GitHub for the NuGet package Scriban: 8 advisories (4 high, 4 moderate), most recently published 2026-07-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=NuGet&q=Scriban>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7jvp-hj45-2f2m](https://github.com/advisories/GHSA-7jvp-hj45-2f2m) | HIGH | Scriban: Template Writes to Arbitrary CLR Properties via \`TypedObjectAccessor\` (Mass Assignment + \`private\` / \`init\` / \`internal\` Setter Bypass) | introduced 0, fixed 7.2.2 | 7.2.2 | 2026-07-06 |
| [GHSA-6q7j-xr26-3h2c](https://github.com/advisories/GHSA-6q7j-xr26-3h2c) | MODERATE | Scriban: ExpressionDepthLimit guard is non-enforcing — parser-recursion DoS in 6.6.0–7.2.0 (incomplete fix for GHSA-wgh7-7m3c-fx25 / GHSA-p6q4-fgr8-vx4p) | introduced 6.6.0, fixed 7.2.1 | 7.2.1 | 2026-06-26 |
| [GHSA-q6rr-fm2g-g5x8](https://github.com/advisories/GHSA-q6rr-fm2g-g5x8) | MODERATE | Scriban: array \* int (ScriptArray\<T\>.TryEvaluate) bypasses LoopLimit — incomplete fix for GHSA-c875-h985-hvrc, missed sibling of GHSA-24c8-4792-22hx | introduced 3.0.0, fixed 7.2.1 | 7.2.1 | 2026-06-26 |
| [GHSA-xw6w-9jjh-p9cr](https://github.com/advisories/GHSA-xw6w-9jjh-p9cr) | MODERATE | Scriban has Multiple Denial-of-Service Vectors via Unbounded Resource Consumption During Expression Evaluation | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-m2p3-hwv5-xpqw](https://github.com/advisories/GHSA-m2p3-hwv5-xpqw) | MODERATE | Scriban: Denial of Service via Unbounded Cumulative Template Output Bypassing LimitToString | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-xcx6-vp38-8hr5](https://github.com/advisories/GHSA-xcx6-vp38-8hr5) | HIGH | Scriban has Uncontrolled Recursion in \`object.to_json\` Causing Unrecoverable Process Crash via StackOverflowException | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-v66j-x4hw-fv9g](https://github.com/advisories/GHSA-v66j-x4hw-fv9g) | HIGH | Scriban: Uncontrolled Memory Allocation via string.pad_left/pad_right Allows Remote Denial of Service | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-p6q4-fgr8-vx4p](https://github.com/advisories/GHSA-p6q4-fgr8-vx4p) | HIGH | Scriban has a Stack Overflow via Nested Array Initializers That Bypass the ExpressionDepthLimit Fix | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
