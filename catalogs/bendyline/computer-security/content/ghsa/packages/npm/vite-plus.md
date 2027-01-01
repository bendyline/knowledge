---
id: "ghsa-package-npm-vite-plus"
title: "vite-plus"
aliases:
  - "npm/vite-plus"
  - "vite-plus (npm)"
  - "pkg:npm/vite-plus"
ghsaPackage:
  ecosystem: "npm"
  name: "vite-plus"
  advisories: 19
  high: 9
  critical: 2
  moderate: 7
  low: 1
  latest: "2026-12-30"
---

# vite-plus

Security advisories reviewed by GitHub for the npm package vite-plus: 19 advisories (2 critical, 9 high, 7 moderate, 1 low), most recently published 2026-12-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=vite-plus>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-wjh6-3hx9-jchm](../../2026/12/GHSA-wjh6-3hx9-jchm.md) (CVE-2026-162118) | HIGH | Vite+: Code execution via project registry settings forwarded by npm | introduced 0.1.0, fixed 1.12.0 | 1.12.0 | 2026-12-30 |
| [GHSA-ff83-cvp9-h5h3](../../2026/12/GHSA-ff83-cvp9-h5h3.md) (CVE-2026-162142) | HIGH | Vite+: Repository .npmrc can plant a shared pnpm binary that the global shim and other projects later execute | introduced 0.1.0, fixed 1.11.1 | 1.11.1 | 2026-12-30 |
| [GHSA-w3fr-4c3g-xhw3](../../2026/12/GHSA-w3fr-4c3g-xhw3.md) (CVE-2026-162119) | HIGH | Vite+: Untrusted repository code execution — \`detectPackageMetadata()\` unconditionally requires a repository-controlled \`.pnp.cjs\` | introduced 0.2.2, fixed 1.11.1 | 1.11.1 | 2026-12-29 |
| [GHSA-9hp4-wvx6-pwcw](../../2026/12/GHSA-9hp4-wvx6-pwcw.md) (CVE-2026-162180) | HIGH | Vite+: Code execution via unverified user-selected package manager download from a repository-named registry | introduced 1.2.0, fixed 1.11.1 | 1.11.1 | 2026-12-29 |
| [GHSA-h9gv-f842-2hfx](../../2026/12/GHSA-h9gv-f842-2hfx.md) (CVE-2026-162169) | HIGH | Vite+: Repository-controlled vite-plus package executes during shell completion | introduced 0.1.15, fixed 1.11.1 | 1.11.1 | 2026-12-29 |
| [GHSA-p4f5-76q4-ffq7](../../2026/12/GHSA-p4f5-76q4-ffq7.md) (CVE-2026-140097) (known exploited: [CVE-2026-140097](../../../kev/2026/CVE-2026-140097.md)) | CRITICAL | Vite: Network-exposed development server permits remote code execution | introduced 0, fixed 1.5.1 | 1.5.1 | 2026-12-16 |
| [GHSA-p79r-mf8q-r78h](../../2026/12/GHSA-p79r-mf8q-r78h.md) (CVE-2026-137190) | HIGH | Vite+: Shell Command Injection via an Unvalidated Registry Version String | introduced 0.3.3, fixed 1.5.1 | 1.5.1 | 2026-12-01 |
| [GHSA-5qr3-w62x-jmwx](../../2026/12/GHSA-5qr3-w62x-jmwx.md) (CVE-2026-137191) | HIGH | Vite+: Code Execution via an Unverified Package Manager Download from a Repository-Named Registry | introduced 0, fixed 1.5.1 | 1.5.1 | 2026-12-01 |
| [GHSA-p458-7748-mcp3](https://github.com/advisories/GHSA-p458-7748-mcp3) (CVE-2026-112948) | MODERATE | Vitest: Servers misapply \`server.fs.deny\`, serving \`.env\`, private keys, \`.git\`, and the API token file | introduced 1.0.0-rc.0, fixed 1.3.0 | 1.3.0 | 2026-10-21 |
| [GHSA-9jrq-w75r-8gcw](https://github.com/advisories/GHSA-9jrq-w75r-8gcw) (CVE-2026-112945) | LOW | Vite: Cross origin script execution through Vite custom middleware | introduced 0, fixed 1.1.0 | 1.1.0 | 2026-10-21 |
| [GHSA-rq7h-c2jc-7f22](https://github.com/advisories/GHSA-rq7h-c2jc-7f22) (CVE-2026-112946) | MODERATE | Vite: Files outside \`server.fs.allow\` could be served when project paths match system paths on non-Windows machine | introduced 0, fixed 1.1.0 | 1.1.0 | 2026-10-21 |
| [GHSA-vfpm-58rq-9qcg](https://github.com/advisories/GHSA-vfpm-58rq-9qcg) (CVE-2026-112947) | MODERATE | Vite: First 4 bytes of files outside of \`server.fs\` setting is exposed by \`?vite-wasm-instance\` | introduced 0.2.8, fixed 1.1.0 | 1.1.0 | 2026-10-21 |
| [GHSA-r825-w8mm-5pxw](https://github.com/advisories/GHSA-r825-w8mm-5pxw) (CVE-2026-112944) | MODERATE | launch-editor: Editor CLI flag misinterpretation causing arbitrary command execution for some editors | introduced 0, fixed 1.1.0 | 1.1.0 | 2026-10-20 |
| [GHSA-587h-7wmj-h5pm](../../2026/10/GHSA-587h-7wmj-h5pm.md) (CVE-2026-112942) | HIGH | launch-editor: \`fs.existsSync()\` existence check can be bypassed on Windows | introduced 0, fixed 1.1.0 | 1.1.0 | 2026-10-20 |
| [GHSA-698v-4r3x-3vcv](https://github.com/advisories/GHSA-698v-4r3x-3vcv) (CVE-2026-112943) | MODERATE | launch-editor: escapeCmdArgs() omits % escaping on Windows | introduced 0, fixed 1.1.0 | 1.1.0 | 2026-10-20 |
| [GHSA-g8mr-85jm-7xhm](https://github.com/advisories/GHSA-g8mr-85jm-7xhm) (CVE-2026-53633) | CRITICAL | Vitest Browser: Exposed Browser Mode API Can Proxy CDP and Overwrite Config Files, Leading to RCE | introduced 0, fixed 0.1.24 | 0.1.24 | 2026-06-15 |
| [GHSA-v6wh-96g9-6wx3](https://github.com/advisories/GHSA-v6wh-96g9-6wx3) (CVE-2026-53632) | MODERATE | launch-editor: NTLMv2 hash disclosure via UNC path handling on Windows | introduced 0, fixed 0.1.24 | 0.1.24 | 2026-06-15 |
| [GHSA-fx2h-pf6j-xcff](https://github.com/advisories/GHSA-fx2h-pf6j-xcff) (CVE-2026-53571) | MODERATE | vite: \`server.fs.deny\` bypass on Windows alternate paths | introduced 0, fixed 0.1.24 | 0.1.24 | 2026-06-15 |
| [GHSA-33r3-4whc-44c2](https://github.com/advisories/GHSA-33r3-4whc-44c2) (CVE-2026-41211) | HIGH | Path traversal in vite-plus/binding downloadPackageManager() writes outside VP_HOME | introduced 0, fixed 0.1.17 | 0.1.17 | 2026-04-16 |
