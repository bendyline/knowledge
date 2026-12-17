---
id: "ghsa-package-npm-apostrophe"
title: "apostrophe"
aliases:
  - "npm/apostrophe"
  - "apostrophe (npm)"
  - "pkg:npm/apostrophe"
ghsaPackage:
  ecosystem: "npm"
  name: "apostrophe"
  advisories: 35
  moderate: 20
  high: 9
  low: 4
  critical: 2
  latest: "2026-10-21"
---

# apostrophe

Security advisories reviewed by GitHub for the npm package apostrophe: 35 advisories (2 critical, 9 high, 20 moderate, 4 low), most recently published 2026-10-21. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=apostrophe>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f66c-mpj2-3r8h](https://github.com/advisories/GHSA-f66c-mpj2-3r8h) (CVE-2026-112952) | MODERATE | ApostropheCMS: POST /api/v1/@apostrophecms/doc/slugTaken discloses existence of private/admin-only content to any authenticated user | introduced 0, fixed 4.34.0 | 4.34.0 | 2026-10-21 |
| [GHSA-vh56-5m88-39rq](https://github.com/advisories/GHSA-vh56-5m88-39rq) (CVE-2026-112957) | MODERATE | ApostropheCMS: GET /api/v1/@apostrophecms/page/\:id bypasses viewRole restriction and exposes viewPermission-gated fields to lower-privileged users | introduced 0, fixed 4.34.0 | 4.34.0 | 2026-10-21 |
| [GHSA-7jg5-frgc-c67w](https://github.com/advisories/GHSA-7jg5-frgc-c67w) (CVE-2026-112958) | MODERATE | ApostropheCMS: Stored XSS via Unescaped Widget Style Attribute Serialization | introduced 0, fixed 4.34.0 | 4.34.0 | 2026-10-21 |
| [GHSA-rqgm-cfrp-4hx8](https://github.com/advisories/GHSA-rqgm-cfrp-4hx8) (CVE-2026-112954) | MODERATE | ApostropheCMS: Unauthenticated publicApiProjection bypass via search and sort query builders in the public REST API | introduced 0, fixed 4.34.0 | 4.34.0 | 2026-10-21 |
| [GHSA-vmgj-9cwm-cf3h](https://github.com/advisories/GHSA-vmgj-9cwm-cf3h) (CVE-2026-112951) | MODERATE | ApostropheCMS: Color field validation bypass allows stored XSS via HTML appended after rgb()/hsl() prefix | introduced 0, fixed 4.34.0 | 4.34.0 | 2026-10-21 |
| [GHSA-5m22-7pfq-vp65](https://github.com/advisories/GHSA-5m22-7pfq-vp65) (CVE-2026-113649) | MODERATE | ApostropheCMS: Import API bypasses publication roles for protected content | introduced 0, fixed 4.34.0 | 4.34.0 | 2026-10-21 |
| [GHSA-86wm-68pq-5jwq](../../2026/10/GHSA-86wm-68pq-5jwq.md) (CVE-2026-113711) | HIGH | ApostropheCMS: Unauthenticated resource exhaustion via pre-auth aposBigUpload processing in @apostrophecms/import-export | introduced 0, fixed 4.33.0 | 4.33.0 | 2026-10-21 |
| [GHSA-xf6w-q65w-4f2w](https://github.com/advisories/GHSA-xf6w-q65w-4f2w) (CVE-2026-113653) | MODERATE | ApostropheCMS: The general public can access @apostrophecms/user objects via a relationship (viewRole is not applied to the general public) | introduced 0, fixed 4.33.0 | 4.33.0 | 2026-10-20 |
| [GHSA-vwwx-px9w-crrc](https://github.com/advisories/GHSA-vwwx-px9w-crrc) (CVE-2026-113665) | LOW | ApostropheCMS: Missing Authorization on Notification PATCH/DELETE Endpoints | introduced 0, fixed 4.33.0 | 4.33.0 | 2026-10-20 |
| [GHSA-vmxh-77cw-65j7](https://github.com/advisories/GHSA-vmxh-77cw-65j7) (CVE-2026-113660) | MODERATE | ApostropheCMS: Authenticated Object-Level Authorization Bypass in exist-in-locale Reveals Restricted Localized Draft Identifiers | introduced 0, fixed 4.33.0 | 4.33.0 | 2026-10-20 |
| [GHSA-m2m5-rw3w-cwmj](https://github.com/advisories/GHSA-m2m5-rw3w-cwmj) (CVE-2026-113659) | MODERATE | ApostropheCMS: Client-side Prototype Pollution in apos.http.parseQuery leading to DOM-based XSS against authenticated users | introduced 0, fixed 4.33.0 | 4.33.0 | 2026-10-20 |
| [GHSA-653j-g8j7-gh54](https://github.com/advisories/GHSA-653j-g8j7-gh54) (CVE-2026-113710) | MODERATE | ApostropheCMS: No Attempt Throttling on Authenticated Password-Change Endpoint Enables Unlimited Current-Password Guessing | introduced 0, fixed 4.33.0 | 4.33.0 | 2026-10-20 |
| [GHSA-gqh3-7856-rjjg](https://github.com/advisories/GHSA-gqh3-7856-rjjg) (CVE-2026-113668) | MODERATE | ApostropheCMS: :\_id/locales REST route omits the public-API authorization gate its sibling read routes enforce (unauthenticated doc-existence + locale metadata disclosure) | introduced 0, fixed 4.33.0 | 4.33.0 | 2026-10-20 |
| [GHSA-2j32-q6rx-h844](https://github.com/advisories/GHSA-2j32-q6rx-h844) (CVE-2026-113670) | MODERATE | ApostropheCMS: Page REST API authorization bypass | introduced 0, fixed 4.33.0 | 4.33.0 | 2026-10-20 |
| [GHSA-qhcq-9pm2-c9w9](../../2026/10/GHSA-qhcq-9pm2-c9w9.md) (CVE-2026-113658) | HIGH | ApostropheCMS: Unauthenticated CSV import requests leave rejected uploads in the system temporary directory | introduced 0, fixed 4.33.0 | 4.33.0 | 2026-10-20 |
| [GHSA-hhvr-8m24-qqr3](https://github.com/advisories/GHSA-hhvr-8m24-qqr3) (CVE-2026-113669) | MODERATE | ApostropheCMS: Cross-domain session token in URL confers session takeover | introduced 0, fixed 4.33.0 | 4.33.0 | 2026-10-20 |
| [GHSA-2jrp-qc93-h2j8](https://github.com/advisories/GHSA-2jrp-qc93-h2j8) (CVE-2026-113655) | MODERATE | ApostropheCMS: Same-parent page reorder in @apostrophecms/page move() re-ranks a restricted parent's children without create authorization | introduced 0, fixed 4.33.0 | 4.33.0 | 2026-10-20 |
| [GHSA-j5rq-xfvr-p969](../../2026/10/GHSA-j5rq-xfvr-p969.md) (CVE-2026-113666) | HIGH | ApostropheCMS: Authenticated projection-exclusion prototype-member deletion in @apostrophecms/db-connect causes process-wide denial of service | introduced 0, fixed 4.33.0 | 4.33.0 | 2026-10-20 |
| [GHSA-wr5r-wqp2-x4fh](https://github.com/advisories/GHSA-wr5r-wqp2-x4fh) (CVE-2026-63669) | MODERATE | ApostropheCMS: Missing destination-parent authorization in page \`move()\` allows a low-privileged editor to move and re-rank pages inside a restricted subtree | introduced 0, fixed 4.32.0 | 4.32.0 | 2026-09-03 |
| [GHSA-vmg4-6gfg-83qx](https://github.com/advisories/GHSA-vmg4-6gfg-83qx) (CVE-2026-71553) | HIGH | ApostropheCMS: 2nd-order prototype pollution via PATCH leading to single-request persistent DoS | introduced 0, fixed 4.32.1 | 4.32.1 | 2026-09-02 |
| [GHSA-34pj-2622-jvxq](https://github.com/advisories/GHSA-34pj-2622-jvxq) (CVE-2026-53607) | LOW | @apostrophecms/file pretty-URL Vulnerable to Unauthenticated SSRF via Host header | introduced 0, fixed 4.31.0 | 4.31.0 | 2026-07-31 |
| [GHSA-6h5j-32cf-4253](https://github.com/advisories/GHSA-6h5j-32cf-4253) (CVE-2026-53609) | CRITICAL | Apostrophe has Server-Side Prototype Pollution in apos.util.set via patch operators that leads to process-wide authorization bypass | introduced 0, fixed 4.31.0 | 4.31.0 | 2026-07-31 |
| [GHSA-5f64-7vfc-rcx6](https://github.com/advisories/GHSA-5f64-7vfc-rcx6) (CVE-2026-45011) | HIGH | Apostrophe has stored XSS via javascript: URL in Image Widget Link | versions 4.29.0 |  | 2026-05-14 |
| [GHSA-gf43-24g3-5hw2](https://github.com/advisories/GHSA-gf43-24g3-5hw2) (CVE-2026-45013) | HIGH | Apostrophe has a Weak Password Recovery Mechanism for Forgotten Password and Improper Input Validation | introduced 0, last_affected 4.29.0 |  | 2026-05-14 |
| [GHSA-pr28-mf3q-qpg6](https://github.com/advisories/GHSA-pr28-mf3q-qpg6) (CVE-2026-45012) | HIGH | Apostrophe has authenticated SSRF in rich-text widget import via @apostrophecms/area/validate-widget | introduced 0, last_affected 4.29.0 |  | 2026-05-14 |
| [GHSA-c276-fj82-f2pq](https://github.com/advisories/GHSA-c276-fj82-f2pq) (CVE-2026-39857) | MODERATE | ApostropheCMS: Information Disclosure via choices/counts Query Parameters Bypassing publicApiProjection Field Restrictions | introduced 0, fixed 4.29.0 | 4.29.0 | 2026-04-16 |
| [GHSA-855c-r2vq-c292](https://github.com/advisories/GHSA-855c-r2vq-c292) (CVE-2026-35569) | HIGH | Stored XSS in SEO Fields Leads to Authenticated API Data Exposure in ApostropheCMS | introduced 0, fixed 4.29.0 | 4.29.0 | 2026-04-16 |
| [GHSA-97v6-998m-fp4g](https://github.com/advisories/GHSA-97v6-998m-fp4g) (CVE-2026-33889) | MODERATE | ApostropheCMS: Stored XSS via CSS Custom Property Injection in @apostrophecms/color-field Escaping Style Tag Context | introduced 0, fixed 4.29.0 | 4.29.0 | 2026-04-16 |
| [GHSA-xhq9-58fw-859p](https://github.com/advisories/GHSA-xhq9-58fw-859p) (CVE-2026-33888) | MODERATE | ApostropheCMS: publicApiProjection Bypass via project Query Builder in Piece-Type REST API | introduced 0, fixed 4.29.0 | 4.29.0 | 2026-04-16 |
| [GHSA-mj7r-x3h3-7rmr](https://github.com/advisories/GHSA-mj7r-x3h3-7rmr) (CVE-2026-33877) | LOW | ApostropheCMS: User Enumeration via Timing Side Channel in Password Reset Endpoint | introduced 0, fixed 4.29.0 | 4.29.0 | 2026-04-16 |
| [GHSA-v9xm-ffx2-7h35](https://github.com/advisories/GHSA-v9xm-ffx2-7h35) (CVE-2026-32730) | HIGH | ApostropheCMS MFA/TOTP Bypass via Incorrect MongoDB Query in Bearer Token Middleware | introduced 0, fixed 4.28.0 | 4.28.0 | 2026-03-18 |
| [GHSA-9j9m-8wjc-ff96](https://github.com/advisories/GHSA-9j9m-8wjc-ff96) (CVE-2021-25979) | CRITICAL | Apostrophe CMS Insufficient Session Expiration vulnerability | introduced 2.63.0, fixed 3.4.0 | 3.4.0 | 2021-11-10 |
| [GHSA-4r9c-jghc-cx5m](https://github.com/advisories/GHSA-4r9c-jghc-cx5m) (CVE-2021-25978) | MODERATE | Cross-site Scripting in apostrophe | introduced 2.63.0, fixed 3.4.0 | 3.4.0 | 2021-11-10 |
| [GHSA-pv6r-vchh-cxg9](https://github.com/advisories/GHSA-pv6r-vchh-cxg9) | LOW | Denial of Service in apostrophe | introduced 0, fixed 2.97.1 | 2.97.1 | 2020-09-03 |
| [GHSA-h97g-4mx7-5p2p](https://github.com/advisories/GHSA-h97g-4mx7-5p2p) | MODERATE | Open Redirect in apostrophe | introduced 0, fixed 2.92.0 | 2.92.0 | 2020-09-03 |
