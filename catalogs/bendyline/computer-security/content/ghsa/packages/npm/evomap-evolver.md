---
id: "ghsa-package-npm-evomap-evolver"
title: "@evomap/evolver"
aliases:
  - "npm/@evomap/evolver"
  - "@evomap/evolver (npm)"
  - "pkg:npm/@evomap/evolver"
ghsaPackage:
  ecosystem: "npm"
  name: "@evomap/evolver"
  advisories: 6
  high: 3
  moderate: 2
  critical: 1
  latest: "2026-05-05"
---

# @evomap/evolver

Security advisories reviewed by GitHub for the npm package @evomap/evolver: 6 advisories (1 critical, 3 high, 2 moderate), most recently published 2026-05-05. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40evomap%2Fevolver>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-jxh8-jh77-xh6g](https://github.com/advisories/GHSA-jxh8-jh77-xh6g) | HIGH | @evomap/evolver's validator sandbox allowlist permits \`npm\`/\`npx\`, yielding RCE from Hub-delivered validation tasks via lifecycle scripts | introduced 0, fixed 1.70.0-beta.5 | 1.70.0-beta.5 | 2026-05-05 |
| [GHSA-7xp7-m392-h92c](https://github.com/advisories/GHSA-7xp7-m392-h92c) | MODERATE | @evomap/evolver has an unbounded request body in proxy /asset/submit that causes persistent disk-exhaustion DoS | introduced 0, fixed 1.70.0-beta.5 | 1.70.0-beta.5 | 2026-05-05 |
| [GHSA-cfcj-hqpf-hccf](https://github.com/advisories/GHSA-cfcj-hqpf-hccf) | HIGH | @evomap/evolver: Path Traversal in \`evolver fetch\` default-branch \`safeId\` allows Hub-controlled overwrite of project files (RCE) | introduced 0, fixed 1.70.0-beta.5 | 1.70.0-beta.5 | 2026-05-05 |
| [GHSA-r466-rxw4-3j9j](https://github.com/advisories/GHSA-r466-rxw4-3j9j) (CVE-2026-42075) | HIGH | Evolver: Path Traversal via \`--out\` flag in \`fetch\` command allows Arbitrary File Write | introduced 0, fixed 1.69.3 | 1.69.3 | 2026-04-22 |
| [GHSA-j5w5-568x-rq53](https://github.com/advisories/GHSA-j5w5-568x-rq53) (CVE-2026-42076) | CRITICAL | Evolver: Command Injection via \`execSync\` in \`\_extractLLM()\` function allows Remote Code Execution | introduced 0, fixed 1.69.3 | 1.69.3 | 2026-04-22 |
| [GHSA-2cjr-5v3h-v2w4](https://github.com/advisories/GHSA-2cjr-5v3h-v2w4) (CVE-2026-42077) | MODERATE | Evolver has Prototype Pollution via \`Object.assign()\` in its mailbox store operations | introduced 0, fixed 1.69.3 | 1.69.3 | 2026-04-22 |
