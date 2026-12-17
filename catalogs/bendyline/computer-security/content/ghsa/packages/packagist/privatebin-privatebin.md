---
id: "ghsa-package-packagist-privatebin-privatebin"
title: "privatebin/privatebin"
aliases:
  - "Packagist/privatebin/privatebin"
  - "privatebin/privatebin (Packagist)"
  - "pkg:composer/privatebin/privatebin"
  - "privatebin"
ghsaPackage:
  ecosystem: "Packagist"
  name: "privatebin/privatebin"
  advisories: 9
  low: 2
  moderate: 6
  high: 1
  latest: "2026-08-28"
---

# privatebin/privatebin

Security advisories reviewed by GitHub for the Packagist package privatebin/privatebin: 9 advisories (1 high, 6 moderate, 2 low), most recently published 2026-08-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=privatebin%2Fprivatebin>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-xrjc-c68j-hp7w](https://github.com/advisories/GHSA-xrjc-c68j-hp7w) (CVE-2026-55891) | LOW | PrivateBin has reflected JSON injection in backend responses via unescaped REQUEST_URI | introduced 0, fixed 2.0.5 | 2.0.5 | 2026-08-28 |
| [GHSA-f2xf-7x3g-4272](https://github.com/advisories/GHSA-f2xf-7x3g-4272) (CVE-2026-55696) | MODERATE | PrivateBin has stored Cross-Side-Scripting (XSS) vulnerability in attachment download link via dangerous MIME types with required user-interaction | introduced 0, fixed 2.0.5 | 2.0.5 | 2026-08-28 |
| [GHSA-r9x7-7ggj-fx9f](https://github.com/advisories/GHSA-r9x7-7ggj-fx9f) (CVE-2025-64711) | LOW | PrivateBin vulnerable to malicious filename use for self-XSS / HTML injection locally for users | introduced 1.7.7, fixed 2.0.3 | 2.0.3 | 2025-11-14 |
| [GHSA-g2j9-g8r5-rg82](https://github.com/advisories/GHSA-g2j9-g8r5-rg82) (CVE-2025-64714) | MODERATE | PrivateBin's template-switching feature allows arbitrary local file inclusion through path traversal | introduced 1.7.7, fixed 2.0.3 | 2.0.3 | 2025-11-14 |
| [GHSA-867c-p784-5q6g](https://github.com/advisories/GHSA-867c-p784-5q6g) (CVE-2025-62796) | MODERATE | PrivateBin is missing HTML sanitization of attached filename in file size hint | introduced 1.7.7, fixed 2.0.2 | 2.0.2 | 2025-10-28 |
| [GHSA-mqqj-fx8h-437j](https://github.com/advisories/GHSA-mqqj-fx8h-437j) (CVE-2024-39899) | MODERATE | PrivateBin allows shortening of URLs for other domains | introduced 1.5.0, fixed 1.7.4 | 1.7.4 | 2024-07-10 |
| [GHSA-cqcc-mm6x-vmvw](https://github.com/advisories/GHSA-cqcc-mm6x-vmvw) (CVE-2022-24833) | HIGH | Persistent Cross-site Scripting vulnerability in PrivateBin | introduced 0.21, fixed 1.4.0 | 1.4.0 | 2022-04-12 |
| [GHSA-8j72-p2wm-6738](https://github.com/advisories/GHSA-8j72-p2wm-6738) (CVE-2020-5223) | MODERATE | Persistent XSS vulnerability in filename of attached file in PrivateBin | introduced 0, fixed 1.2.2 | 1.2.2 | 2020-01-14 |
| [GHSA-8j72-p2wm-6738](https://github.com/advisories/GHSA-8j72-p2wm-6738) (CVE-2020-5223) | MODERATE | Persistent XSS vulnerability in filename of attached file in PrivateBin | introduced 1.3.0, fixed 1.3.2 | 1.3.2 | 2020-01-14 |
