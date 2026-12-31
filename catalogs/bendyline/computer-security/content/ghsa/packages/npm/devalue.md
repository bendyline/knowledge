---
id: "ghsa-package-npm-devalue"
title: "devalue"
aliases:
  - "npm/devalue"
  - "devalue (npm)"
  - "pkg:npm/devalue"
ghsaPackage:
  ecosystem: "npm"
  name: "devalue"
  advisories: 16
  high: 8
  moderate: 4
  low: 4
  latest: "2026-10-01"
---

# devalue

Security advisories reviewed by GitHub for the npm package devalue: 16 advisories (8 high, 4 moderate, 4 low), most recently published 2026-10-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=devalue>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-j22f-vq7h-c4qm](https://github.com/advisories/GHSA-j22f-vq7h-c4qm) (CVE-2026-92708) | HIGH | devalue: \`stringify\`/\`uneval\` serialize shared memory | introduced 5.1.0, fixed 5.9.3 | 5.9.3 | 2026-10-01 |
| [GHSA-hx4r-w6wj-j8fg](https://github.com/advisories/GHSA-hx4r-w6wj-j8fg) | MODERATE | devalue: Residual sparse-array CPU amplification in uneval | introduced 0, fixed 5.9.3 | 5.9.3 | 2026-10-01 |
| [GHSA-mcm9-63f2-9j32](https://github.com/advisories/GHSA-mcm9-63f2-9j32) | HIGH | devalue: Repeated primitive strings cause quadratic expansion in uneval | introduced 0, fixed 5.9.3 | 5.9.3 | 2026-10-01 |
| [GHSA-wf3x-273g-mvxv](https://github.com/advisories/GHSA-wf3x-273g-mvxv) | LOW | devalue: Sparse arrays emitted by uneval cause eager allocation when evaluated | introduced 1.0.0, fixed 5.9.3 | 5.9.3 | 2026-10-01 |
| [GHSA-r9w8-h9r3-54w4](https://github.com/advisories/GHSA-r9w8-h9r3-54w4) | HIGH | devalue: Custom ArrayBuffer revivers can bypass typed-array allocation validation | introduced 0, fixed 5.9.3 | 5.9.3 | 2026-10-01 |
| [GHSA-x5rw-q4pp-hg5g](https://github.com/advisories/GHSA-x5rw-q4pp-hg5g) | HIGH | devalue: stringifyAsync can cause an unhandled rejection despite a caught returned promise | introduced 5.8.0, fixed 5.9.3 | 5.9.3 | 2026-10-01 |
| [GHSA-4q55-j62x-fr9h](https://github.com/advisories/GHSA-4q55-j62x-fr9h) | MODERATE | devalue: Malformed null-prototype object keys bypass \_\_proto\_\_ rejection via property-key coercion | introduced 0, fixed 5.9.3 | 5.9.3 | 2026-10-01 |
| [GHSA-9rgm-9g3h-6x36](https://github.com/advisories/GHSA-9rgm-9g3h-6x36) (CVE-2026-81176) | MODERATE | Svelte devalue: DoS via malformed input | introduced 0, fixed 5.9.2 | 5.9.2 | 2026-09-17 |
| [GHSA-77vg-94rm-hx3p](https://github.com/advisories/GHSA-77vg-94rm-hx3p) (CVE-2026-42570) | HIGH | Svelte devalue: DoS via sparse array deserialization | introduced 5.6.3, fixed 5.8.1 | 5.8.1 | 2026-05-14 |
| [GHSA-mwv9-gp5h-frr4](https://github.com/advisories/GHSA-mwv9-gp5h-frr4) | LOW | Sveltejs devalue's \`devalue.parse\` and \`devalue.unflatten\` emit objects with \`\_\_proto\_\_\` own properties | introduced 4.0.0, fixed 5.6.4 | 5.6.4 | 2026-03-12 |
| [GHSA-cfw5-2vxh-hr84](https://github.com/advisories/GHSA-cfw5-2vxh-hr84) (CVE-2026-30226) | MODERATE | devalue has prototype pollution in devalue.parse and devalue.unflatten | introduced 0, fixed 5.6.4 | 5.6.4 | 2026-03-12 |
| [GHSA-33hq-fvwr-56pm](https://github.com/advisories/GHSA-33hq-fvwr-56pm) | LOW | devalue affected by CPU and memory amplification from sparse arrays | introduced 0, fixed 5.6.3 | 5.6.3 | 2026-02-19 |
| [GHSA-8qm3-746x-r74r](https://github.com/advisories/GHSA-8qm3-746x-r74r) | LOW | devalue \`uneval\`ed code can create objects with polluted prototypes when \`eval\`ed | introduced 0, fixed 5.6.3 | 5.6.3 | 2026-02-19 |
| [GHSA-g2pg-6438-jwpf](https://github.com/advisories/GHSA-g2pg-6438-jwpf) (CVE-2026-22775) | HIGH | devalue vulnerable to denial of service due to memory/CPU exhaustion in devalue.parse | introduced 5.1.0, fixed 5.6.2 | 5.6.2 | 2026-01-15 |
| [GHSA-vw5p-8cq8-m7mv](https://github.com/advisories/GHSA-vw5p-8cq8-m7mv) (CVE-2026-22774) | HIGH | Devalue is vulnerable to denial of service due to memory exhaustion in devalue.parse | introduced 5.3.0, fixed 5.6.2 | 5.6.2 | 2026-01-15 |
| [GHSA-vj54-72f3-p5jv](https://github.com/advisories/GHSA-vj54-72f3-p5jv) (CVE-2025-57820) | HIGH | devalue prototype pollution vulnerability | introduced 0, fixed 5.3.2 | 5.3.2 | 2025-08-26 |
