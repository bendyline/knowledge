---
id: "ghsa-package-npm-jodit"
title: "jodit"
aliases:
  - "npm/jodit"
  - "jodit (npm)"
  - "pkg:npm/jodit"
ghsaPackage:
  ecosystem: "npm"
  name: "jodit"
  advisories: 7
  moderate: 6
  high: 1
  latest: "2026-07-31"
---

# jodit

Security advisories reviewed by GitHub for the npm package jodit: 7 advisories (1 high, 6 moderate), most recently published 2026-07-31. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=jodit>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-45qg-252v-3f7p](https://github.com/advisories/GHSA-45qg-252v-3f7p) (CVE-2026-65841) | MODERATE | Jodit has cross-site scripting (XSS) via \<script\> nested in SVG that bypasses clean-html sanitization | introduced 0, fixed 4.13.6 | 4.13.6 | 2026-07-31 |
| [GHSA-rxcw-mc6f-6hr3](https://github.com/advisories/GHSA-rxcw-mc6f-6hr3) (CVE-2026-58263) | HIGH | Jodit Editor: Mutation XSS in jodit clean-html via a MathML/style rawtext carrier | introduced 0, fixed 4.12.28 | 4.12.28 | 2026-07-31 |
| [GHSA-5957-5c94-3v7w](https://github.com/advisories/GHSA-5957-5c94-3v7w) (CVE-2026-54756) | MODERATE | Jodit has prototype pollution via Jodit.configure() / ConfigMerge | introduced 0, fixed 4.12.18 | 4.12.18 | 2026-07-31 |
| [GHSA-j839-gqq4-gf9j](https://github.com/advisories/GHSA-j839-gqq4-gf9j) (CVE-2026-62324) | MODERATE | Jodit has incomplete javascript: scheme normalization in sanitizeHTMLElement href check that allows link XSS | introduced 0, fixed 4.12.31 | 4.12.31 | 2026-07-31 |
| [GHSA-vpmm-x3fm-qr5c](https://github.com/advisories/GHSA-vpmm-x3fm-qr5c) (CVE-2026-55886) | MODERATE | jodit: Prototype pollution in Jodit via Jodit.modules.Helpers.set() | introduced 0, fixed 4.12.26 | 4.12.26 | 2026-06-18 |
| [GHSA-95xr-cq6h-vwr3](https://github.com/advisories/GHSA-95xr-cq6h-vwr3) (CVE-2023-42399) | MODERATE | Jodit Editor vulnerable to cross-site scripting | versions 4.0.0-beta.86 |  | 2023-09-19 |
| [GHSA-42hx-vrxx-5r6v](https://github.com/advisories/GHSA-42hx-vrxx-5r6v) (CVE-2022-23461) | MODERATE | Jodit Editor vulnerable to Cross-site Scripting | introduced 0, last_affected 3.24.2 |  | 2022-09-25 |
