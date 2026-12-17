---
id: "ghsa-package-npm-enspirit-elo"
title: "@enspirit/elo"
aliases:
  - "npm/@enspirit/elo"
  - "@enspirit/elo (npm)"
  - "pkg:npm/@enspirit/elo"
ghsaPackage:
  ecosystem: "npm"
  name: "@enspirit/elo"
  advisories: 3
  critical: 2
  high: 1
  latest: "2026-11-03"
---

# @enspirit/elo

Security advisories reviewed by GitHub for the npm package @enspirit/elo: 3 advisories (2 critical, 1 high), most recently published 2026-11-03. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40enspirit%2Felo>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-33r5-xmm8-v6x5](../../2026/11/GHSA-33r5-xmm8-v6x5.md) (CVE-2026-44267) | CRITICAL | Elo JavaScript emitter has sandbox escape to arbitrary Node.js / browser code execution via unfiltered \`.constructor\` member access | introduced 0, fixed 1.0.1 | 1.0.1 | 2026-11-03 |
| [GHSA-7w38-ggh5-v542](../../2026/11/GHSA-7w38-ggh5-v542.md) (CVE-2026-44266) | CRITICAL | Elo Ruby backend has Remote Code Execution via unescaped \`#\{...\}\` interpolation in emitted string literals and subtype-constraint labels | introduced 0, fixed 1.0.1 | 1.0.1 | 2026-11-03 |
| [GHSA-x9rp-7wh3-2rj5](../../2026/11/GHSA-x9rp-7wh3-2rj5.md) (CVE-2026-44265) | HIGH | Elo backends have code injection via unvalidated emission of programmatic AST fields | introduced 0, fixed 1.0.1 | 1.0.1 | 2026-11-03 |
