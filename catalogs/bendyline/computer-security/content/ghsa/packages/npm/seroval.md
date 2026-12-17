---
id: "ghsa-package-npm-seroval"
title: "seroval"
aliases:
  - "npm/seroval"
  - "seroval (npm)"
  - "pkg:npm/seroval"
ghsaPackage:
  ecosystem: "npm"
  name: "seroval"
  advisories: 14
  moderate: 3
  high: 9
  critical: 2
  latest: "2026-10-28"
---

# seroval

Security advisories reviewed by GitHub for the npm package seroval: 14 advisories (2 critical, 9 high, 3 moderate), most recently published 2026-10-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=seroval>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f86p-h4j2-7qgj](https://github.com/advisories/GHSA-f86p-h4j2-7qgj) (CVE-2026-116583) | MODERATE | Seroval: Code injection through a typed array's own constructor property | introduced 1.6.0, fixed 1.6.11 | 1.6.11 | 2026-10-28 |
| [GHSA-9wx9-5pv9-3349](https://github.com/advisories/GHSA-9wx9-5pv9-3349) (CVE-2026-116582) | MODERATE | Seroval: Script injection through RegExp sources in serialized output | introduced 1.5.5, fixed 1.6.10 | 1.6.10 | 2026-10-28 |
| [GHSA-9wx9-5pv9-3349](https://github.com/advisories/GHSA-9wx9-5pv9-3349) (CVE-2026-116582) | MODERATE | Seroval: Script injection through RegExp sources in serialized output | introduced 0, fixed 1.0.0 | 1.0.0 | 2026-10-28 |
| [GHSA-97r2-qh9m-474h](../../2026/10/GHSA-97r2-qh9m-474h.md) (CVE-2026-116581) | HIGH | Seroval: fromJSON deserializer trusts node-supplied array length and sequence doneAt (unauthenticated event-loop DoS) | introduced 0, fixed 1.6.8 | 1.6.8 | 2026-10-28 |
| [GHSA-wp97-x4hv-qvhp](../../2026/10/GHSA-wp97-x4hv-qvhp.md) (CVE-2026-116584) | HIGH | Seroval \`fromJSON\`/\`fromCrossJSON\` denial of service via unvalidated array node length | introduced 1.4.1, fixed 1.6.8 | 1.6.8 | 2026-10-28 |
| [GHSA-7rv5-mrxv-xcr9](../../2026/10/GHSA-7rv5-mrxv-xcr9.md) (CVE-2026-116580) | HIGH | Seroval: Deserialization invokes attacker-chosen callables: AsyncIteratorFactoryInstance calls source.on(listener) without type check | introduced 0, fixed 1.6.8 | 1.6.8 | 2026-10-28 |
| [GHSA-p6vx-979v-rg4c](../../2026/10/GHSA-p6vx-979v-rg4c.md) (CVE-2026-104846) | CRITICAL | Seroval: \`fromJSON()\` Promise thenable assimilation invokes plugin-produced callables (bypass of GHSA-mv8w-475r-vwqw) | introduced 0.12.0, fixed 1.6.2 | 1.6.2 | 2026-10-05 |
| [GHSA-jp82-f5mq-hwhp](../../2026/10/GHSA-jp82-f5mq-hwhp.md) (CVE-2026-104845) | HIGH | Seroval: Memory exhaustion via unchecked TypedArray length in JSON deserialization | introduced 0, fixed 1.6.3 | 1.6.3 | 2026-10-05 |
| [GHSA-mv8w-475r-vwqw](https://github.com/advisories/GHSA-mv8w-475r-vwqw) (CVE-2026-59940) | CRITICAL | seroval: \`seroval.fromJSON()\` Promise resolver type confusion invokes attacker-controlled methods during deserialization | introduced 0, fixed 1.5.3 | 1.5.3 | 2026-07-24 |
| [GHSA-3j22-8qj3-26mx](https://github.com/advisories/GHSA-3j22-8qj3-26mx) (CVE-2026-24006) | HIGH | Seroval affected by Denial of Service via Deeply Nested Objects | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-01-22 |
| [GHSA-66fc-rw6m-c2q6](https://github.com/advisories/GHSA-66fc-rw6m-c2q6) (CVE-2026-23957) | HIGH | Seroval affected by Denial of Service via Array serialization | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-01-21 |
| [GHSA-hx9m-jf43-8ffr](https://github.com/advisories/GHSA-hx9m-jf43-8ffr) (CVE-2026-23956) | HIGH | seroval affected by Denial of Service via RegExp serialization | introduced 0.2.0, fixed 1.4.1 | 1.4.1 | 2026-01-21 |
| [GHSA-3rxj-6cgf-8cfw](https://github.com/advisories/GHSA-3rxj-6cgf-8cfw) (CVE-2026-23737) | HIGH | seroval Affected by Remote Code Execution via JSON Deserialization | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-01-21 |
| [GHSA-hj76-42vx-jwp4](https://github.com/advisories/GHSA-hj76-42vx-jwp4) (CVE-2026-23736) | HIGH | seroval Affected by Prototype Pollution via JSON Deserialization | introduced 0, fixed 1.4.1 | 1.4.1 | 2026-01-21 |
