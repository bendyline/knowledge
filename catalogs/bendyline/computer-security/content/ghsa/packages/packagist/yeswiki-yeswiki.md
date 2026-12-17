---
id: "ghsa-package-packagist-yeswiki-yeswiki"
title: "yeswiki/yeswiki"
aliases:
  - "Packagist/yeswiki/yeswiki"
  - "yeswiki/yeswiki (Packagist)"
  - "pkg:composer/yeswiki/yeswiki"
  - "yeswiki"
ghsaPackage:
  ecosystem: "Packagist"
  name: "yeswiki/yeswiki"
  advisories: 31
  critical: 5
  high: 16
  moderate: 8
  low: 2
  latest: "2026-07-09"
---

# yeswiki/yeswiki

Security advisories reviewed by GitHub for the Packagist package yeswiki/yeswiki: 31 advisories (5 critical, 16 high, 8 moderate, 2 low), most recently published 2026-07-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=yeswiki%2Fyeswiki>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-px5m-h76g-p7p8](https://github.com/advisories/GHSA-px5m-h76g-p7p8) (CVE-2026-52778) | CRITICAL | YesWiki has Unsafe eval() in its Formula Calculato, Leading to Remote Code Execution & Denial of Service | introduced 0, fixed 4.6.6 | 4.6.6 | 2026-07-09 |
| [GHSA-9369-69wj-7m2f](https://github.com/advisories/GHSA-9369-69wj-7m2f) (CVE-2026-52777) | CRITICAL | YesWiki Vulnerable to Authenticated PHP Object Injection in BazarImportAction via unserialize | introduced 0, fixed 4.6.6 | 4.6.6 | 2026-07-09 |
| [GHSA-4pf7-cc4r-g63h](https://github.com/advisories/GHSA-4pf7-cc4r-g63h) (CVE-2026-52775) | HIGH | YesWiki has Authenticated SQL Injection via ReactionManager | introduced 0, fixed 4.6.6 | 4.6.6 | 2026-07-09 |
| [GHSA-r5xw-gcgw-hwp5](https://github.com/advisories/GHSA-r5xw-gcgw-hwp5) (CVE-2026-52774) | MODERATE | YesWiki Vulnerable to Reflected XSS via Unescaped \`id\` Parameter in Bazar Widget HTML Attributes | introduced 0, fixed 4.6.6 | 4.6.6 | 2026-07-09 |
| [GHSA-35f3-pg38-486f](https://github.com/advisories/GHSA-35f3-pg38-486f) (CVE-2026-52773) | MODERATE | YesWiki Vulnerable to Reflected XSS via Unescaped Archived-Revision \`time\` Parameter in \`handlers/page/show.php\` | introduced 4.1.0, fixed 4.6.6 | 4.6.6 | 2026-07-09 |
| [GHSA-xc7j-3g8q-9vh4](https://github.com/advisories/GHSA-xc7j-3g8q-9vh4) (CVE-2026-52772) | MODERATE | YesWiki has stored XSS in Bazar form-field templates via unescaped field.label / field.hint (\|raw('html')) | introduced 0, fixed 4.6.6 | 4.6.6 | 2026-07-09 |
| [GHSA-8f2v-2qhj-gfwg](https://github.com/advisories/GHSA-8f2v-2qhj-gfwg) (CVE-2026-52771) | HIGH | YesWiki: Second-Order SQL Injection in Page Delete API via Unescaped Page Tag (\`ApiController:\:deletePage\`) | introduced 4.2.0, fixed 4.6.6 | 4.6.6 | 2026-07-09 |
| [GHSA-qg78-vmvc-fhjw](https://github.com/advisories/GHSA-qg78-vmvc-fhjw) (CVE-2026-52770) | HIGH | YesWiki: SQL Injection possible through public Bazar entry-listing APIs via numeric \`query\`/\`queries\` filters | introduced 0, fixed 4.6.6 | 4.6.6 | 2026-07-09 |
| [GHSA-vw42-752g-5mrp](https://github.com/advisories/GHSA-vw42-752g-5mrp) (CVE-2026-52769) | HIGH | YesWiki has Unauthenticated Server-Side Request Forgery via ActivityPub \`Signature.keyId\` | introduced 4.6.2, fixed 4.6.6 | 4.6.6 | 2026-07-09 |
| [GHSA-mv28-wj57-f57g](https://github.com/advisories/GHSA-mv28-wj57-f57g) (CVE-2026-52767) | HIGH | YesWiki Vulnerable to Unauthenticated ActivityPub Signature-Verification Bypass via \`!openssl_verify(...)\` accepting \`int(-1)\` | introduced 4.6.2, fixed 4.6.6 | 4.6.6 | 2026-07-09 |
| [GHSA-6x7x-gcmf-7r8x](https://github.com/advisories/GHSA-6x7x-gcmf-7r8x) (CVE-2026-52766) | CRITICAL | YesWiki vulnerable to unauthenticated arbitrary page deletion via \`\{\{erasespamedcomments\}\}\` action | introduced 0, fixed 4.6.6 | 4.6.6 | 2026-07-09 |
| [GHSA-89v6-j5x6-cmj3](https://github.com/advisories/GHSA-89v6-j5x6-cmj3) (CVE-2026-52763) | MODERATE | YesWiki: SQL injection via the \`recentchanges\` action \`period\` argument leads to arbitrary DB read | introduced 0, fixed 4.6.6 | 4.6.6 | 2026-07-09 |
| [GHSA-65p8-9433-jpcp](https://github.com/advisories/GHSA-65p8-9433-jpcp) (CVE-2026-52762) | HIGH | YesWiki: Authenticated (Admin) Server-Side Template Injection to Remote Code Execution via Bazar Semantic Templates | introduced 0, fixed 4.6.6 | 4.6.6 | 2026-07-09 |
| [GHSA-jwvv-qr7q-cv8j](https://github.com/advisories/GHSA-jwvv-qr7q-cv8j) (CVE-2026-46670) | CRITICAL | YesWiki: Unauthenticated SQL Injection | introduced 0, fixed 4.6.4 | 4.6.4 | 2026-05-22 |
| [GHSA-f58v-p6j9-24c2](https://github.com/advisories/GHSA-f58v-p6j9-24c2) (CVE-2026-41143) | HIGH | YesWiki vulnerable to authenticated SQL Injection via id_fiche in EntryManager:\:formatDataBeforeSave() | introduced 0, fixed 4.6.1 | 4.6.1 | 2026-04-18 |
| [GHSA-5724-x3rh-5qqq](https://github.com/advisories/GHSA-5724-x3rh-5qqq) | MODERATE | YesWiki has Multiple Reflected Cross-site Scripting Vulnerabilities | introduced 0, fixed 4.6.0 | 4.6.0 | 2026-04-01 |
| [GHSA-37fq-47qj-6j5j](https://github.com/advisories/GHSA-37fq-47qj-6j5j) (CVE-2026-34598) | HIGH | YesWiki has Persistent Blind XSS at "/?BazaR&vue=consulter" | introduced 0, fixed 4.6.0 | 4.6.0 | 2026-04-01 |
| [GHSA-29cj-cxw4-v4j2](https://github.com/advisories/GHSA-29cj-cxw4-v4j2) (CVE-2025-52277) | MODERATE | YesWiki Cross Site Scripting vulnerability | introduced 0, last_affected 4.5.4 |  | 2025-09-09 |
| [GHSA-59x8-cvxh-3mm4](https://github.com/advisories/GHSA-59x8-cvxh-3mm4) (CVE-2025-46346) | LOW | YesWiki Stored XSS Vulnerability in Comments | introduced 0, fixed 4.5.4 | 4.5.4 | 2025-04-29 |
| [GHSA-88xg-v53p-fpvf](https://github.com/advisories/GHSA-88xg-v53p-fpvf) (CVE-2025-46347) | HIGH | YesWiki Remote Code Execution via Arbitrary PHP File Write and Execution | introduced 0, fixed 4.5.4 | 4.5.4 | 2025-04-29 |
| [GHSA-wc9g-6j9w-hr95](https://github.com/advisories/GHSA-wc9g-6j9w-hr95) (CVE-2025-46348) | CRITICAL | YesWiki Vulnerable to Unauthenticated Site Backup Creation and Download | introduced 0, fixed 4.5.4 | 4.5.4 | 2025-04-29 |
| [GHSA-2f8p-qqx2-gwr2](https://github.com/advisories/GHSA-2f8p-qqx2-gwr2) (CVE-2025-46349) | HIGH | YesWiki Vulnerable to Unauthenticated Reflected Cross-site Scripting | introduced 0, last_affected 4.5.3 |  | 2025-04-29 |
| [GHSA-cg4f-cq8h-3ch8](https://github.com/advisories/GHSA-cg4f-cq8h-3ch8) (CVE-2025-46350) | LOW | Yeswiki Vulnerable to Authenticated Reflected Cross-site Scripting | introduced 0, fixed 4.5.4 | 4.5.4 | 2025-04-29 |
| [GHSA-ggqx-43h2-55jp](https://github.com/advisories/GHSA-ggqx-43h2-55jp) (CVE-2025-46550) | MODERATE | Yeswiki Vulnerable to Unauthenticated Reflected Cross-site Scripting | introduced 0, fixed 4.5.4 | 4.5.4 | 2025-04-29 |
| [GHSA-r9gv-qffm-xw6f](https://github.com/advisories/GHSA-r9gv-qffm-xw6f) (CVE-2025-46549) | MODERATE | Yeswiki Vulnerable to Unauthenticated Reflected Cross-site Scripting | introduced 0, fixed 4.5.4 | 4.5.4 | 2025-04-29 |
| [GHSA-w34w-fvp3-68xm](https://github.com/advisories/GHSA-w34w-fvp3-68xm) (CVE-2025-31131) | HIGH | Yeswiki Path Traversal vulnerability allows arbitrary read of files | introduced 0, fixed 4.5.2 | 4.5.2 | 2025-04-01 |
| [GHSA-43c9-gw4x-pcx6](https://github.com/advisories/GHSA-43c9-gw4x-pcx6) (CVE-2025-24019) | HIGH | Authenticated arbitrary file deletion in YesWiki | introduced 0, fixed 4.5.0 | 4.5.0 | 2025-01-21 |
| [GHSA-w59h-3x3q-3p6j](https://github.com/advisories/GHSA-w59h-3x3q-3p6j) (CVE-2025-24018) | HIGH | Authenticated Stored XSS in YesWiki | introduced 0, fixed 4.5.0 | 4.5.0 | 2025-01-21 |
| [GHSA-wphc-5f2j-jhvg](https://github.com/advisories/GHSA-wphc-5f2j-jhvg) (CVE-2025-24017) | HIGH | Unauthenticated DOM Based XSS in YesWiki | introduced 0, fixed 4.5.0 | 4.5.0 | 2025-01-21 |
| [GHSA-4fvx-h823-38v3](https://github.com/advisories/GHSA-4fvx-h823-38v3) (CVE-2024-51478) | HIGH | YesWiki Uses a Broken or Risky Cryptographic Algorithm | introduced 0, fixed 4.4.5 | 4.4.5 | 2024-10-31 |
| [GHSA-xgx2-332h-9x6q](https://github.com/advisories/GHSA-xgx2-332h-9x6q) (CVE-2021-43091) | HIGH | SQL Injection in Yeswiki | introduced 0, fixed 4.1.0 | 4.1.0 | 2022-03-26 |
