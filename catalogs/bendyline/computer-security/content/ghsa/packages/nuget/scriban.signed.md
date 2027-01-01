---
id: "ghsa-package-nuget-scriban.signed"
title: "Scriban.Signed"
aliases:
  - "NuGet/Scriban.Signed"
  - "Scriban.Signed (NuGet)"
  - "pkg:nuget/Scriban.Signed"
ghsaPackage:
  ecosystem: "NuGet"
  name: "Scriban.Signed"
  advisories: 15
  high: 9
  moderate: 5
  critical: 1
  latest: "2026-07-06"
---

# Scriban.Signed

Security advisories reviewed by GitHub for the NuGet package Scriban.Signed: 15 advisories (1 critical, 9 high, 5 moderate), most recently published 2026-07-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=NuGet&q=Scriban.Signed>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7jvp-hj45-2f2m](https://github.com/advisories/GHSA-7jvp-hj45-2f2m) | HIGH | Scriban: Template Writes to Arbitrary CLR Properties via \`TypedObjectAccessor\` (Mass Assignment + \`private\` / \`init\` / \`internal\` Setter Bypass) | introduced 0, fixed 7.2.2 | 7.2.2 | 2026-07-06 |
| [GHSA-6q7j-xr26-3h2c](https://github.com/advisories/GHSA-6q7j-xr26-3h2c) | MODERATE | Scriban: ExpressionDepthLimit guard is non-enforcing — parser-recursion DoS in 6.6.0–7.2.0 (incomplete fix for GHSA-wgh7-7m3c-fx25 / GHSA-p6q4-fgr8-vx4p) | introduced 6.6.0, fixed 7.2.1 | 7.2.1 | 2026-06-26 |
| [GHSA-q6rr-fm2g-g5x8](https://github.com/advisories/GHSA-q6rr-fm2g-g5x8) | MODERATE | Scriban: array \* int (ScriptArray\<T\>.TryEvaluate) bypasses LoopLimit — incomplete fix for GHSA-c875-h985-hvrc, missed sibling of GHSA-24c8-4792-22hx | introduced 3.0.0, fixed 7.2.1 | 7.2.1 | 2026-06-26 |
| [GHSA-24c8-4792-22hx](https://github.com/advisories/GHSA-24c8-4792-22hx) | HIGH | Scriban: array.insert_at index parameter DoS bypasses LoopLimit and LimitToString | introduced 0, fixed 7.2.0 | 7.2.0 | 2026-05-19 |
| [GHSA-xw6w-9jjh-p9cr](https://github.com/advisories/GHSA-xw6w-9jjh-p9cr) | MODERATE | Scriban has Multiple Denial-of-Service Vectors via Unbounded Resource Consumption During Expression Evaluation | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-m2p3-hwv5-xpqw](https://github.com/advisories/GHSA-m2p3-hwv5-xpqw) | MODERATE | Scriban: Denial of Service via Unbounded Cumulative Template Output Bypassing LimitToString | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-xcx6-vp38-8hr5](https://github.com/advisories/GHSA-xcx6-vp38-8hr5) | HIGH | Scriban has Uncontrolled Recursion in \`object.to_json\` Causing Unrecoverable Process Crash via StackOverflowException | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-v66j-x4hw-fv9g](https://github.com/advisories/GHSA-v66j-x4hw-fv9g) | HIGH | Scriban: Uncontrolled Memory Allocation via string.pad_left/pad_right Allows Remote Denial of Service | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-c875-h985-hvrc](https://github.com/advisories/GHSA-c875-h985-hvrc) | HIGH | Scriban: Built-in operations bypass LoopLimit and delay cancellation, enabling Denial of Service | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-5wr9-m6jw-xx44](https://github.com/advisories/GHSA-5wr9-m6jw-xx44) | CRITICAL | Scriban: Sandbox escape due to TypedObjectAccessorcache bypassing MemberFilter after TemplateContext reuse | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-x6m9-38vm-2xhf](https://github.com/advisories/GHSA-x6m9-38vm-2xhf) | HIGH | Scriban has an authorization bypass due to stale include cache surviving TemplateContext.Reset() | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-p6q4-fgr8-vx4p](https://github.com/advisories/GHSA-p6q4-fgr8-vx4p) | HIGH | Scriban has a Stack Overflow via Nested Array Initializers That Bypass the ExpressionDepthLimit Fix | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-5rpf-x9jg-8j5p](https://github.com/advisories/GHSA-5rpf-x9jg-8j5p) | MODERATE | Scriban Affected by Memory Exhaustion (OOM) via Unbounded String Generation (Denial of Service) | introduced 0, fixed 6.6.0 | 6.6.0 | 2026-03-19 |
| [GHSA-grr9-747v-xvcp](https://github.com/advisories/GHSA-grr9-747v-xvcp) | HIGH | Scriban has an Infinite Recursion during Object Rendering Leads to Stack Overflow and Process Crash (Denial of Service) | introduced 0, fixed 6.6.0 | 6.6.0 | 2026-03-19 |
| [GHSA-wgh7-7m3c-fx25](https://github.com/advisories/GHSA-wgh7-7m3c-fx25) | HIGH | Scriban has Uncontrolled Recursion in Parser Leads to Stack Overflow and Process Crash (Denial of Service) | introduced 0, fixed 6.6.0 | 6.6.0 | 2026-03-19 |
