---
id: "ghsa-package-packagist-wwbn-avideo-ddce4bce"
title: "WWBN/AVideo"
aliases:
  - "Packagist/WWBN/AVideo"
  - "WWBN/AVideo (Packagist)"
  - "pkg:composer/WWBN/AVideo"
  - "AVideo"
ghsaPackage:
  ecosystem: "Packagist"
  name: "WWBN/AVideo"
  advisories: 16
  critical: 1
  moderate: 10
  high: 5
  latest: "2026-06-04"
---

# WWBN/AVideo

Security advisories reviewed by GitHub for the Packagist package WWBN/AVideo: 16 advisories (1 critical, 5 high, 10 moderate), most recently published 2026-06-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=WWBN%2FAVideo>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8whc-2wmv-ww35](https://github.com/advisories/GHSA-8whc-2wmv-ww35) (CVE-2026-54458) | CRITICAL | WWBN AVideo: Unauthenticated Stored DOM Cross-Site Scripting via Per-Client Metadata Broadcast in YPTSocket Plugin | introduced 0, fixed 29.1.0 | 29.1.0 | 2026-06-04 |
| [GHSA-66q5-cj5g-wrfx](https://github.com/advisories/GHSA-66q5-cj5g-wrfx) (CVE-2026-50183) | MODERATE | WWBN AVideo: Stored XSS via Hostile YouTube Video Title in AVideo YouTubeAPI Gallery Section | introduced 0, last_affected 29.0 |  | 2026-06-04 |
| [GHSA-hgjh-6wj8-gcgf](https://github.com/advisories/GHSA-hgjh-6wj8-gcgf) (CVE-2026-50182) | MODERATE | WWBN AVideo: Unauthenticated Reflected XSS via \$\_GET\['search'\] in AVideo YouTubeAPI Gallery Pagination | introduced 0, last_affected 29.0 |  | 2026-06-04 |
| [GHSA-9392-pj54-qqf8](https://github.com/advisories/GHSA-9392-pj54-qqf8) (CVE-2026-47696) | HIGH | WWBN AVideo: Authenticated wallet credit bypass in AuthorizeNet processPayment endpoint | introduced 0, last_affected 29.0 |  | 2026-06-04 |
| [GHSA-c8h8-vq34-9fw2](https://github.com/advisories/GHSA-c8h8-vq34-9fw2) (CVE-2026-47694) | MODERATE | WWBN AVideo: Stored XSS via unescaped Gallery category description | introduced 0, last_affected 29.0 |  | 2026-06-04 |
| [GHSA-w4qq-74h6-58wq](https://github.com/advisories/GHSA-w4qq-74h6-58wq) (CVE-2026-46337) | MODERATE | AVideo: Unauthenticated Arbitrary Image Read via Path Traversal in \`view/img/image404Raw.php\` | introduced 0, last_affected 29.0 |  | 2026-05-19 |
| [GHSA-3mjv-375j-6h92](https://github.com/advisories/GHSA-3mjv-375j-6h92) (CVE-2026-45731) | MODERATE | AVideo: Authenticated Arbitrary File Read in view/update.php | introduced 0, last_affected 29.0 |  | 2026-05-18 |
| [GHSA-vpfx-pxqw-2w79](https://github.com/advisories/GHSA-vpfx-pxqw-2w79) (CVE-2026-45620) | MODERATE | AVideo CVE-2026-43881 incomplete fix - \`objects/mention.json.php:17\` is an unauthenticated user enumeration sibling that survives \`d9cdc7024\` | introduced 0, last_affected 29.0 |  | 2026-05-18 |
| [GHSA-c3ch-22rq-xfwr](https://github.com/advisories/GHSA-c3ch-22rq-xfwr) (CVE-2026-45619) | MODERATE | AVideo CVE-2026-43884 incomplete fix - six (or more) \`isSSRFSafeURL()\` call sites still discard the \`\$resolvedIP\` out-param at master HEAD post-\`603e7bf\` | introduced 0, last_affected 29.0 |  | 2026-05-15 |
| [GHSA-3mv2-vmwh-rwfx](https://github.com/advisories/GHSA-3mv2-vmwh-rwfx) (CVE-2026-45610) | MODERATE | AVideo: 2FA toggle endpoint has no CSRF protection, letting an attacker page silently disable a logged-in victim's 2FA | introduced 0, last_affected 29.0 |  | 2026-05-15 |
| [GHSA-m5j4-7r85-2cj2](https://github.com/advisories/GHSA-m5j4-7r85-2cj2) (CVE-2026-45580) | MODERATE | AVideo: stored XSS via unescaped stream key in modeYoutubeLive.php class attribute | introduced 0, last_affected 29.0 |  | 2026-05-15 |
| [GHSA-xw67-cg5f-4m2r](https://github.com/advisories/GHSA-xw67-cg5f-4m2r) (CVE-2026-45578) | HIGH | AVideo: OS command injection in on_publish.php execAsync via unescaped m3u8 URL | introduced 0, last_affected 29.0 |  | 2026-05-15 |
| [GHSA-qxvm-r42f-5p8j](https://github.com/advisories/GHSA-qxvm-r42f-5p8j) | HIGH | AVideo's Meet plugin: \`uploadRecordedVideo.json.php\` derives \`users_id\` from the uploaded filename and calls passwordless \`User-\>login()\`, allowing any caller with the Meet shared secret to obtain a session as arbitrary users including admin | introduced 0, last_affected 29.0 |  | 2026-05-15 |
| [GHSA-cmcr-q4jf-p6q9](https://github.com/advisories/GHSA-cmcr-q4jf-p6q9) (CVE-2026-39370) | HIGH | WWBN AVideo has an Allowlisted downloadURL media extensions bypass SSRF protection and enable internal response exfiltration (Incomplete fix for CVE-2026-27732) | introduced 0, last_affected 26.0 |  | 2026-04-08 |
| [GHSA-f4f9-627c-jh33](https://github.com/advisories/GHSA-f4f9-627c-jh33) (CVE-2026-39369) | HIGH | WWBN AVideo's GIF poster fetch bypasses traversal scrubbing and exposes local files through public media URLs | introduced 0, last_affected 26.0 |  | 2026-04-08 |
| [GHSA-q4x6-6mm2-crg9](https://github.com/advisories/GHSA-q4x6-6mm2-crg9) (CVE-2026-39368) | MODERATE | WWBN AVideo has a Live restream log callback flow enabling stored SSRF to internal services | introduced 0, last_affected 26.0 |  | 2026-04-08 |
