---
id: "ghsa-package-packagist-redaxo-source"
title: "redaxo/source"
aliases:
  - "Packagist/redaxo/source"
  - "redaxo/source (Packagist)"
  - "pkg:composer/redaxo/source"
  - "source"
ghsaPackage:
  ecosystem: "Packagist"
  name: "redaxo/source"
  advisories: 18
  moderate: 11
  high: 4
  low: 3
  latest: "2026-09-24"
---

# redaxo/source

Security advisories reviewed by GitHub for the Packagist package redaxo/source: 18 advisories (4 high, 11 moderate, 3 low), most recently published 2026-09-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=redaxo%2Fsource>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-4f5f-j737-pm58](https://github.com/advisories/GHSA-4f5f-j737-pm58) (CVE-2026-62998) | MODERATE | REDAXO: Unwhitelisted ORDER BY Column in rex_list Allows Authenticated Column Enumeration | introduced 0, fixed 5.21.2 | 5.21.2 | 2026-09-24 |
| [GHSA-m8r3-22v6-g877](https://github.com/advisories/GHSA-m8r3-22v6-g877) (CVE-2026-63000) | MODERATE | REDAXO: Missing CSRF Protection on Package Update Action Allows Forced Addon Updates | introduced 0, fixed 5.21.2 | 5.21.2 | 2026-09-23 |
| [GHSA-w998-qmw9-mf4m](https://github.com/advisories/GHSA-w998-qmw9-mf4m) (CVE-2026-63002) | MODERATE | REDAXO: Stored XSS in Mediapool Sync Page via Unescaped Filesystem Filenames | introduced 0, fixed 5.21.2 | 5.21.2 | 2026-09-23 |
| [GHSA-mf2p-wjp4-99pq](https://github.com/advisories/GHSA-mf2p-wjp4-99pq) (CVE-2026-63001) | MODERATE | REDAXO: Stored XSS via Unescaped Media Manager Type Name in \`mediaIsInUse()\` | introduced 0, fixed 5.21.2 | 5.21.2 | 2026-09-23 |
| [GHSA-98pp-vccm-qm25](https://github.com/advisories/GHSA-98pp-vccm-qm25) (CVE-2026-53599) | HIGH | Redaxo has a Mediapool isAllowedExtension bypass via multi-segment filename that leads to authenticated RCE on Apache mod_php multi-extension handlers | introduced 5.18.2, fixed 5.21.1 | 5.21.1 | 2026-07-31 |
| [GHSA-xq4j-g85q-wf97](https://github.com/advisories/GHSA-xq4j-g85q-wf97) | LOW | REDAXO has reflected XSS backend packages API via function parameter (CSRF token required) | introduced 0, fixed 5.21.0 | 5.21.0 | 2026-04-10 |
| [GHSA-m662-8jrj-cw6v](https://github.com/advisories/GHSA-m662-8jrj-cw6v) | LOW | REDAXO has reflected XSS in backend Metainfo API via type parameter (CSRF token required) | introduced 0, fixed 5.21.0 | 5.21.0 | 2026-04-10 |
| [GHSA-824x-88xg-cwrv](https://github.com/advisories/GHSA-824x-88xg-cwrv) (CVE-2026-21857) | HIGH | Redaxo has Path Traversal in Backup Addon Leading to Arbitrary File Read | introduced 0, fixed 5.20.2 | 5.20.2 | 2026-01-05 |
| [GHSA-x6vr-q3vf-vqgq](https://github.com/advisories/GHSA-x6vr-q3vf-vqgq) (CVE-2025-66026) | MODERATE | REDAXO CMS is vulnerable to Reflected XSS in Mediapool Info Banner via args\[types\] | introduced 0, fixed 5.20.1 | 5.20.1 | 2025-11-25 |
| [GHSA-vqc7-7fj4-3fm3](https://github.com/advisories/GHSA-vqc7-7fj4-3fm3) (CVE-2025-64049) | MODERATE | REDAXO CMS is vulnerable to XSS through its module management component | introduced 0, fixed 5.20.1 | 5.20.1 | 2025-11-25 |
| [GHSA-xj9j-gjxg-7jvq](https://github.com/advisories/GHSA-xj9j-gjxg-7jvq) (CVE-2025-64050) | HIGH | REDAXO CMS is vulnerable to RCE attack through its template management component | introduced 0, fixed 5.20.1 | 5.20.1 | 2025-11-25 |
| [GHSA-8366-xmgf-334f](https://github.com/advisories/GHSA-8366-xmgf-334f) (CVE-2025-27412) | MODERATE | REDAXO allows Authenticated Reflected Cross Site Scripting - packages installation | introduced 5.0.0, fixed 5.18.3 | 5.18.3 | 2025-03-05 |
| [GHSA-wppf-gqj5-fc4f](https://github.com/advisories/GHSA-wppf-gqj5-fc4f) (CVE-2025-27411) | MODERATE | REDAXO allows Arbitrary File Upload in the mediapool page | introduced 0, fixed 5.18.3 | 5.18.3 | 2025-03-05 |
| [GHSA-7wj8-856p-qc9m](https://github.com/advisories/GHSA-7wj8-856p-qc9m) (CVE-2024-13209) | MODERATE | Stored XSS in REDAXO | introduced 5.12.0-beta1, fixed 5.18.2 | 5.18.2 | 2025-02-10 |
| [GHSA-2p95-8xvm-2pjx](https://github.com/advisories/GHSA-2p95-8xvm-2pjx) (CVE-2024-46209) | LOW | REDAXO CMS Cross-site Scripting vulnerability | introduced 0, last_affected 5.17.1 |  | 2025-01-06 |
| [GHSA-m5vv-7jxc-8p6x](https://github.com/advisories/GHSA-m5vv-7jxc-8p6x) (CVE-2024-50803) | MODERATE | Redaxo Core CMS Cross Site Scripting (XSS) | introduced 0, fixed 5.18.0 | 5.18.0 | 2024-11-19 |
| [GHSA-37gm-h5wr-pf25](https://github.com/advisories/GHSA-37gm-h5wr-pf25) (CVE-2024-46212) | MODERATE | Path traversal in redaxo | introduced 0, last_affected 5.17.1 |  | 2024-10-16 |
| [GHSA-7f2v-5877-rx3x](https://github.com/advisories/GHSA-7f2v-5877-rx3x) (CVE-2024-25298) | HIGH | Code injection in REDAXO | introduced 0, last_affected 5.15.1 |  | 2024-02-17 |
