---
id: "ghsa-package-nuget-scriban"
title: "scriban"
aliases:
  - "NuGet/scriban"
  - "scriban (NuGet)"
  - "pkg:nuget/scriban"
ghsaPackage:
  ecosystem: "NuGet"
  name: "scriban"
  advisories: 7
  high: 5
  critical: 1
  moderate: 1
  latest: "2026-05-19"
---

# scriban

Security advisories reviewed by GitHub for the NuGet package scriban: 7 advisories (1 critical, 5 high, 1 moderate), most recently published 2026-05-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=NuGet&q=scriban>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-24c8-4792-22hx](https://github.com/advisories/GHSA-24c8-4792-22hx) | HIGH | Scriban: array.insert_at index parameter DoS bypasses LoopLimit and LimitToString | introduced 0, fixed 7.2.0 | 7.2.0 | 2026-05-19 |
| [GHSA-c875-h985-hvrc](https://github.com/advisories/GHSA-c875-h985-hvrc) | HIGH | Scriban: Built-in operations bypass LoopLimit and delay cancellation, enabling Denial of Service | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-5wr9-m6jw-xx44](https://github.com/advisories/GHSA-5wr9-m6jw-xx44) | CRITICAL | Scriban: Sandbox escape due to TypedObjectAccessorcache bypassing MemberFilter after TemplateContext reuse | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-x6m9-38vm-2xhf](https://github.com/advisories/GHSA-x6m9-38vm-2xhf) | HIGH | Scriban has an authorization bypass due to stale include cache surviving TemplateContext.Reset() | introduced 0, fixed 7.0.0 | 7.0.0 | 2026-03-24 |
| [GHSA-5rpf-x9jg-8j5p](https://github.com/advisories/GHSA-5rpf-x9jg-8j5p) | MODERATE | Scriban Affected by Memory Exhaustion (OOM) via Unbounded String Generation (Denial of Service) | introduced 0, fixed 6.6.0 | 6.6.0 | 2026-03-19 |
| [GHSA-grr9-747v-xvcp](https://github.com/advisories/GHSA-grr9-747v-xvcp) | HIGH | Scriban has an Infinite Recursion during Object Rendering Leads to Stack Overflow and Process Crash (Denial of Service) | introduced 0, fixed 6.6.0 | 6.6.0 | 2026-03-19 |
| [GHSA-wgh7-7m3c-fx25](https://github.com/advisories/GHSA-wgh7-7m3c-fx25) | HIGH | Scriban has Uncontrolled Recursion in Parser Leads to Stack Overflow and Process Crash (Denial of Service) | introduced 0, fixed 6.6.0 | 6.6.0 | 2026-03-19 |
