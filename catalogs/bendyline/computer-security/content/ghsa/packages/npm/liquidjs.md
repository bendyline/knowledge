---
id: "ghsa-package-npm-liquidjs"
title: "liquidjs"
aliases:
  - "npm/liquidjs"
  - "liquidjs (npm)"
  - "pkg:npm/liquidjs"
ghsaPackage:
  ecosystem: "npm"
  name: "liquidjs"
  advisories: 19
  moderate: 7
  high: 10
  critical: 1
  low: 1
  latest: "2026-10-07"
---

# liquidjs

Security advisories reviewed by GitHub for the npm package liquidjs: 19 advisories (1 critical, 10 high, 7 moderate, 1 low), most recently published 2026-10-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=liquidjs>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fwxr-j5w2-587m](https://github.com/advisories/GHSA-fwxr-j5w2-587m) (CVE-2026-106120) | MODERATE | LiquidJS: ownPropertyOnly bypass for inherited array indices in first/last/join/reverse/slice/compact, \`.first\`/\`.last\`, negative index, and for-loop iteration | introduced 0, fixed 10.27.2 | 10.27.2 | 2026-10-07 |
| [GHSA-4r6h-5v86-94p3](https://github.com/advisories/GHSA-4r6h-5v86-94p3) (CVE-2026-69222) | HIGH | LiquidJS: Uncontrolled Resource Consumption in \`join\` filter allows template authors to bypass \`memoryLimit\` and crash the process | introduced 0, fixed 10.27.2 | 10.27.2 | 2026-09-08 |
| [GHSA-m7fp-h3p4-hr49](https://github.com/advisories/GHSA-m7fp-h3p4-hr49) (CVE-2026-61556) | HIGH | LiquidJS has an infinite loop vulnerability in its \`strip_html\` filter | introduced 10.26.0, fixed 10.27.1 | 10.27.1 | 2026-09-03 |
| [GHSA-g357-x5c3-c72p](https://github.com/advisories/GHSA-g357-x5c3-c72p) (CVE-2026-55575) | HIGH | LiquidJS: \`pop\` filter bypasses \`memoryLimit\` accounting that its array-filter siblings enforce | introduced 0, fixed 10.27.1 | 10.27.1 | 2026-07-24 |
| [GHSA-gf2q-c269-pqgc](https://github.com/advisories/GHSA-gf2q-c269-pqgc) (CVE-2026-45618) | CRITICAL | LiquidJS is Vulnerable to Remote Code Execution | introduced 0, fixed 10.26.0 | 10.26.0 | 2026-05-27 |
| [GHSA-r7g9-xpmj-5fcq](https://github.com/advisories/GHSA-r7g9-xpmj-5fcq) (CVE-2026-45617) | HIGH | LiquidJS Vulnerable to ReDoS via Quadratic Backtracking in \`strip_html\` Filter Regex | introduced 0, fixed 10.26.0 | 10.26.0 | 2026-05-27 |
| [GHSA-hh27-hf48-9f5q](https://github.com/advisories/GHSA-hh27-hf48-9f5q) (CVE-2026-45357) | HIGH | LiquidJS has a memory and render limit bypass via unbounded width padding in \`date\` filter (strftime) | introduced 0, fixed 10.26.0 | 10.26.0 | 2026-05-27 |
| [GHSA-9x9p-qf8f-mvjg](https://github.com/advisories/GHSA-9x9p-qf8f-mvjg) (CVE-2026-44646) | MODERATE | LiquidJS's \`\{% render %\}\` tag silently bypasses per-render \`ownPropertyOnly\:true\` via \`Context.spawn()\` | introduced 0, fixed 10.26.0 | 10.26.0 | 2026-05-27 |
| [GHSA-8xx9-69p8-7jp3](https://github.com/advisories/GHSA-8xx9-69p8-7jp3) (CVE-2026-44645) | MODERATE | LiquidJS has a renderLimit DoS guard bypass via empty \`\{% for %\}\` body | introduced 0, fixed 10.26.0 | 10.26.0 | 2026-05-27 |
| [GHSA-2qv6-9wx5-cwv4](https://github.com/advisories/GHSA-2qv6-9wx5-cwv4) (CVE-2026-44644) | MODERATE | LiquidJS's strip_html filter bypass via newline characters in HTML tags enables XSS | introduced 0, fixed 10.26.0 | 10.26.0 | 2026-05-27 |
| [GHSA-4rc3-7j7w-m548](https://github.com/advisories/GHSA-4rc3-7j7w-m548) (CVE-2026-41311) | HIGH | liquidjs has a Denial of Service via circular block reference in layout | introduced 0, fixed 10.25.7 | 10.25.7 | 2026-04-24 |
| [GHSA-v273-448j-v4qj](https://github.com/advisories/GHSA-v273-448j-v4qj) (CVE-2026-39859) | MODERATE | LiquidJS: \`renderFile()\` / \`parseFile()\` bypass configured \`root\` and allow arbitrary file read | introduced 0, fixed 10.25.5 | 10.25.5 | 2026-04-08 |
| [GHSA-rv5g-f82m-qrvv](https://github.com/advisories/GHSA-rv5g-f82m-qrvv) (CVE-2026-39412) | MODERATE | LiquidJS: ownPropertyOnly bypass via sort_natural filter — prototype property information disclosure through sorting side-channel | introduced 0, fixed 10.25.4 | 10.25.4 | 2026-04-08 |
| [GHSA-56p5-8mhr-2fph](https://github.com/advisories/GHSA-56p5-8mhr-2fph) (CVE-2026-35525) | HIGH | LiquidJS: Root restriction bypass for partial and layout loading through symlinked templates | introduced 0, fixed 10.25.3 | 10.25.3 | 2026-04-08 |
| [GHSA-mmg9-6m6j-jqqx](https://github.com/advisories/GHSA-mmg9-6m6j-jqqx) (CVE-2026-34166) | LOW | LiquidJS Has Memory Limit Bypass via Quadratic Amplification in \`replace\` Filter | introduced 0, fixed 10.25.3 | 10.25.3 | 2026-04-08 |
| [GHSA-6q5m-63h6-5x4v](https://github.com/advisories/GHSA-6q5m-63h6-5x4v) (CVE-2026-33287) | HIGH | LiquidJS has Exponential Memory Amplification through its replace_first Filter \$& Pattern | introduced 0, fixed 10.25.1 | 10.25.1 | 2026-03-25 |
| [GHSA-9r5m-9576-7f6x](https://github.com/advisories/GHSA-9r5m-9576-7f6x) (CVE-2026-33285) | HIGH | LiquidJS: memoryLimit Bypass through Negative Range Values Leads to Process Crash | introduced 0, last_affected 10.24.0 |  | 2026-03-25 |
| [GHSA-wmfp-5q7x-987x](https://github.com/advisories/GHSA-wmfp-5q7x-987x) (CVE-2026-30952) | HIGH | liquidjs has a path traversal fallback vulnerability | introduced 0, fixed 10.25.0 | 10.25.0 | 2026-03-10 |
| [GHSA-45rm-2893-5f49](https://github.com/advisories/GHSA-45rm-2893-5f49) (CVE-2022-25948) | MODERATE | liquidjs may leak properties of a prototype | introduced 0, fixed 10.0.0 | 10.0.0 | 2022-12-22 |
