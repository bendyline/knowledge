---
id: "ghsa-package-npm-orval"
title: "orval"
aliases:
  - "npm/orval"
  - "orval (npm)"
  - "pkg:npm/orval"
ghsaPackage:
  ecosystem: "npm"
  name: "orval"
  advisories: 12
  critical: 11
  high: 1
  latest: "2026-09-03"
---

# orval

Security advisories reviewed by GitHub for the npm package orval: 12 advisories (11 critical, 1 high), most recently published 2026-09-03. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=orval>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fg9p-mrxr-hvq7](https://github.com/advisories/GHSA-fg9p-mrxr-hvq7) (CVE-2026-62681) | CRITICAL | Orval: RCE via OpenAPI path -\> unescaped request-URL template literal (backtick breakout) | introduced 0, fixed 8.21.0 | 8.21.0 | 2026-09-03 |
| [GHSA-88f2-fpv8-89q2](https://github.com/advisories/GHSA-88f2-fpv8-89q2) (CVE-2026-62682) | CRITICAL | Orval: RCE via servers\[\].url -\> unescaped request-URL template literal (with getBaseUrlFromSpecification) | introduced 0, fixed 8.21.0 | 8.21.0 | 2026-09-03 |
| [GHSA-w727-8j6c-2rj4](https://github.com/advisories/GHSA-w727-8j6c-2rj4) (CVE-2026-72717) | CRITICAL | Orval: Import-time RCE via schema default -\> zod module-level template literal | introduced 0, fixed 8.21.0 | 8.21.0 | 2026-09-03 |
| [GHSA-2h9g-j24r-h63g](https://github.com/advisories/GHSA-2h9g-j24r-h63g) (CVE-2026-71869) | CRITICAL | Orval: Import-time RCE via array-items default -\> zod module-level template literal | introduced 0, fixed 8.21.0 | 8.21.0 | 2026-09-03 |
| [GHSA-8j6p-r8jg-mxqh](https://github.com/advisories/GHSA-8j6p-r8jg-mxqh) (CVE-2026-71871) | CRITICAL | Orval: Import-time RCE via header-parameter default -\> zod module-level template literal | introduced 0, fixed 8.21.0 | 8.21.0 | 2026-09-03 |
| [GHSA-2w86-xfrc-g85r](https://github.com/advisories/GHSA-2w86-xfrc-g85r) (CVE-2026-71867) | CRITICAL | Orval: RCE via schema property name -\> computed-property-key injection in the MSW mock generator | introduced 0, fixed 8.21.0 | 8.21.0 | 2026-09-03 |
| [GHSA-3575-w9fc-c2j6](https://github.com/advisories/GHSA-3575-w9fc-c2j6) (CVE-2026-71868) | CRITICAL | Orval: Import-time RCE via enum-typed default -\> zod module-level template literal | introduced 0, fixed 8.21.0 | 8.21.0 | 2026-09-03 |
| [GHSA-653q-5476-x79g](https://github.com/advisories/GHSA-653q-5476-x79g) (CVE-2026-71865) | CRITICAL | Orval: Import-time RCE via query parameter name -\> computed-property-key injection in the zod cli | introduced 0, fixed 8.21.0 | 8.21.0 | 2026-09-03 |
| [GHSA-6437-gxhq-pqv8](https://github.com/advisories/GHSA-6437-gxhq-pqv8) (CVE-2026-71864) | CRITICAL | Orval: Import-time RCE via header parameter name -\> computed-property-key injection in the zod client | introduced 0, fixed 8.21.0 | 8.21.0 | 2026-09-03 |
| [GHSA-cxq5-97v7-87j8](https://github.com/advisories/GHSA-cxq5-97v7-87j8) (CVE-2026-62680) | HIGH | Orval: Generation-time SSRF + remote/local file inclusion via unrestricted \$ref | introduced 0, fixed 8.22.0 | 8.22.0 | 2026-09-02 |
| [GHSA-p4cg-3328-rvfg](https://github.com/advisories/GHSA-p4cg-3328-rvfg) (CVE-2026-72716) | CRITICAL | Orval: Import-time RCE via query-parameter default -\> zod module-level template literal | introduced 0, fixed 8.21.0 | 8.21.0 | 2026-09-02 |
| [GHSA-6mr6-jvcr-2f25](https://github.com/advisories/GHSA-6mr6-jvcr-2f25) (CVE-2026-71866) | CRITICAL | Orval: Import-time RCE via schema property name -\> computed-property-key injection in the zod client | introduced 0, fixed 8.21.0 | 8.21.0 | 2026-09-02 |
