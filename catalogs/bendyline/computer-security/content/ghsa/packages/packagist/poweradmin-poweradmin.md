---
id: "ghsa-package-packagist-poweradmin-poweradmin"
title: "poweradmin/poweradmin"
aliases:
  - "Packagist/poweradmin/poweradmin"
  - "poweradmin/poweradmin (Packagist)"
  - "pkg:composer/poweradmin/poweradmin"
  - "poweradmin"
ghsaPackage:
  ecosystem: "Packagist"
  name: "poweradmin/poweradmin"
  advisories: 14
  high: 10
  critical: 2
  moderate: 2
  latest: "2026-11-20"
---

# poweradmin/poweradmin

Security advisories reviewed by GitHub for the Packagist package poweradmin/poweradmin: 14 advisories (2 critical, 10 high, 2 moderate), most recently published 2026-11-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=poweradmin%2Fpoweradmin>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-9657-8vc2-7g2p](../../2026/11/GHSA-9657-8vc2-7g2p.md) (CVE-2026-115463) | HIGH | Poweradmin: The email second factor is an mt_rand() six-digit code verified with no attempt limit or lockout, so an attacker holding the password can brute-force it within the validity window | introduced 4.0.0, fixed 4.2.6 | 4.2.6 | 2026-11-20 |
| [GHSA-9657-8vc2-7g2p](../../2026/11/GHSA-9657-8vc2-7g2p.md) (CVE-2026-115463) | HIGH | Poweradmin: The email second factor is an mt_rand() six-digit code verified with no attempt limit or lockout, so an attacker holding the password can brute-force it within the validity window | introduced 4.3.0, fixed 4.3.5 | 4.3.5 | 2026-11-20 |
| [GHSA-9657-8vc2-7g2p](../../2026/11/GHSA-9657-8vc2-7g2p.md) (CVE-2026-115463) | HIGH | Poweradmin: The email second factor is an mt_rand() six-digit code verified with no attempt limit or lockout, so an attacker holding the password can brute-force it within the validity window | introduced 4.4.0, fixed 4.4.1 | 4.4.1 | 2026-11-20 |
| [GHSA-3735-5339-xfwx](https://github.com/advisories/GHSA-3735-5339-xfwx) (CVE-2026-54588) | CRITICAL | Poweradmin has Host Header Injection in OIDC redirect_uri, SAML ACS/SLO URL, and Logout Redirect Construction. | introduced 0, fixed 4.2.4 | 4.2.4 | 2026-07-28 |
| [GHSA-3735-5339-xfwx](https://github.com/advisories/GHSA-3735-5339-xfwx) (CVE-2026-54588) | CRITICAL | Poweradmin has Host Header Injection in OIDC redirect_uri, SAML ACS/SLO URL, and Logout Redirect Construction. | introduced 4.3.0, fixed 4.3.3 | 4.3.3 | 2026-07-28 |
| [GHSA-cmwh-g2h8-c222](https://github.com/advisories/GHSA-cmwh-g2h8-c222) | HIGH | Poweradmin: OIDC \`sub\` collation bypass in Poweradmin leading to account takeover | introduced 4.1.0, fixed 4.2.5 | 4.2.5 | 2026-07-24 |
| [GHSA-cmwh-g2h8-c222](https://github.com/advisories/GHSA-cmwh-g2h8-c222) | HIGH | Poweradmin: OIDC \`sub\` collation bypass in Poweradmin leading to account takeover | introduced 4.3.0, fixed 4.3.4 | 4.3.4 | 2026-07-24 |
| [GHSA-rm67-g9ch-vxff](https://github.com/advisories/GHSA-rm67-g9ch-vxff) | HIGH | Poweradmin: Broken access control (IDOR): any zone owner can modify DNS records in zones they do not own | introduced 3.0.0, fixed 3.9.11 | 3.9.11 | 2026-07-24 |
| [GHSA-rm67-g9ch-vxff](https://github.com/advisories/GHSA-rm67-g9ch-vxff) | HIGH | Poweradmin: Broken access control (IDOR): any zone owner can modify DNS records in zones they do not own | introduced 4.0.0, fixed 4.2.5 | 4.2.5 | 2026-07-24 |
| [GHSA-rm67-g9ch-vxff](https://github.com/advisories/GHSA-rm67-g9ch-vxff) | HIGH | Poweradmin: Broken access control (IDOR): any zone owner can modify DNS records in zones they do not own | introduced 4.3.0, fixed 4.3.4 | 4.3.4 | 2026-07-24 |
| [GHSA-h4hf-v6w5-897x](https://github.com/advisories/GHSA-h4hf-v6w5-897x) | HIGH | Poweradmin: API user-update endpoint leads to a non-admin reset any user's password and take over the superuser account | introduced 4.0.0, fixed 4.2.5 | 4.2.5 | 2026-07-24 |
| [GHSA-h4hf-v6w5-897x](https://github.com/advisories/GHSA-h4hf-v6w5-897x) | HIGH | Poweradmin: API user-update endpoint leads to a non-admin reset any user's password and take over the superuser account | introduced 4.3.0, fixed 4.3.4 | 4.3.4 | 2026-07-24 |
| [GHSA-3h6h-67x3-cv5x](https://github.com/advisories/GHSA-3h6h-67x3-cv5x) (CVE-2026-47693) | MODERATE | Poweradmin: CSV Injection in log export endpoints allows formula execution in spreadsheet applications | introduced 0, fixed 4.2.4 | 4.2.4 | 2026-06-08 |
| [GHSA-3h6h-67x3-cv5x](https://github.com/advisories/GHSA-3h6h-67x3-cv5x) (CVE-2026-47693) | MODERATE | Poweradmin: CSV Injection in log export endpoints allows formula execution in spreadsheet applications | introduced 4.3.0, fixed 4.3.3 | 4.3.3 | 2026-06-08 |
