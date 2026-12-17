---
id: "ghsa-package-hex-ash"
title: "ash"
aliases:
  - "Hex/ash"
  - "ash (Hex)"
  - "pkg:hex/ash"
ghsaPackage:
  ecosystem: "Hex"
  name: "ash"
  advisories: 5
  moderate: 1
  high: 4
  latest: "2026-09-24"
---

# ash

Security advisories reviewed by GitHub for the Hex package ash: 5 advisories (4 high, 1 moderate), most recently published 2026-09-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Hex&q=ash>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f4hc-ppw9-4hhw](https://github.com/advisories/GHSA-f4hc-ppw9-4hhw) (CVE-2026-55736) | MODERATE | Ash: Private action arguments can be set by user input via string-keyed params and atomic changesets | introduced 3.0.0, fixed 3.29.3 | 3.29.3 | 2026-09-24 |
| [GHSA-jjf9-w5vj-r6vp](https://github.com/advisories/GHSA-jjf9-w5vj-r6vp) (CVE-2026-34593) | HIGH | Ash.Type.Module.cast_input/2 atom exhaustion via unchecked Module.concat allows BEAM VM crash | introduced 0, fixed 3.22.0 | 3.22.0 | 2026-04-01 |
| [GHSA-pcxq-fjp3-r752](https://github.com/advisories/GHSA-pcxq-fjp3-r752) (CVE-2025-48044) | HIGH | Ash has authorization bypass when bypass policy condition evaluates to true | introduced 3.6.3, fixed 3.7.1 | 3.7.1 | 2025-10-17 |
| [GHSA-7r7f-9xpj-jmr7](https://github.com/advisories/GHSA-7r7f-9xpj-jmr7) (CVE-2025-48043) | HIGH | Ash Framework: Filter authorization misapplies impossible bypass/runtime policies | introduced 0, fixed 3.6.2 | 3.6.2 | 2025-10-13 |
| [GHSA-jj4j-x5ww-cwh9](https://github.com/advisories/GHSA-jj4j-x5ww-cwh9) (CVE-2025-48042) | HIGH | Before action, Ash's hooks may execute in certain scenarios despite a request being forbidden | introduced 0, fixed 3.5.39 | 3.5.39 | 2025-09-15 |
