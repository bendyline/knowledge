---
id: "ghsa-package-go-code.gitea.io-gitea"
title: "code.gitea.io/gitea"
aliases:
  - "Go/code.gitea.io/gitea"
  - "code.gitea.io/gitea (Go)"
  - "pkg:golang/code.gitea.io/gitea"
  - "gitea"
ghsaPackage:
  ecosystem: "Go"
  name: "code.gitea.io/gitea"
  advisories: 110
  critical: 17
  high: 37
  moderate: 47
  low: 9
  latest: "2026-09-08"
---

# code.gitea.io/gitea

Security advisories reviewed by GitHub for the Go package code.gitea.io/gitea: 110 advisories (17 critical, 37 high, 47 moderate, 9 low), most recently published 2026-09-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=code.gitea.io%2Fgitea>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rcr6-4jqh-j84m](https://github.com/advisories/GHSA-rcr6-4jqh-j84m) (CVE-2026-60004) (known exploited: [CVE-2026-60004](../../../kev/2026/CVE-2026-60004.md)) | CRITICAL | Gitea: Remote Code Execution via diffpatch Git Hook Installation | introduced 1.17.0, fixed 1.27.1 | 1.27.1 | 2026-09-08 |
| [GHSA-gx3v-q759-g323](https://github.com/advisories/GHSA-gx3v-q759-g323) (CVE-2026-20779) | HIGH | Gitea: TOTP TOCTOU race on web 2FA paths + missing replay check on Basic-Auth \`X-Gitea-OTP\` surface | introduced 1.5.0, fixed 1.26.3 | 1.26.3 | 2026-07-21 |
| [GHSA-fq2p-5p22-8g6j](https://github.com/advisories/GHSA-fq2p-5p22-8g6j) (CVE-2026-58429) | MODERATE | Gitea: Public-Only Personal access tokens scope bypass in Organization and Permission Endpoints | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-2wm4-vwp6-v7xc](https://github.com/advisories/GHSA-2wm4-vwp6-v7xc) (CVE-2026-59765) | MODERATE | Gitea: SSRF via Migration Asset Downloads Bypasses hostmatcher — Reads Internal Files and Cloud Metadata | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-3r5c-2xxx-h872](https://github.com/advisories/GHSA-3r5c-2xxx-h872) (CVE-2026-58511) | LOW | Gitea: Webhook Authorization Header Returned in Plaintext via API | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-frpw-3h2q-4jj6](https://github.com/advisories/GHSA-frpw-3h2q-4jj6) (CVE-2026-57897) | MODERATE | Gitea: Cross-Repo Information Disclosure via Org-Level Actions Run/Job APIs | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-q423-49rw-g9mh](https://github.com/advisories/GHSA-q423-49rw-g9mh) (CVE-2026-58510) | MODERATE | Gitea: GHSA-8fwc-qjw5-rvgp ClearRepoWatches fix not applied to API EditRepo path — sister code path retains stale watches on public-\>private | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-g9g6-qhrc-p3qc](https://github.com/advisories/GHSA-g9g6-qhrc-p3qc) (CVE-2026-58422) | HIGH | Gitea: Improper authorization on OAuth sign-in callback silently re-enables administrator-disabled accounts | introduced 0, fixed 1.26.4 | 1.26.4 | 2026-07-21 |
| [GHSA-44qc-pgvp-wx7v](https://github.com/advisories/GHSA-44qc-pgvp-wx7v) (CVE-2026-58419) | HIGH | Gitea: Notification API leaks private issue metadata after access revocation | introduced 0, fixed 1.26.4 | 1.26.4 | 2026-07-21 |
| [GHSA-v73x-hx65-6pf4](https://github.com/advisories/GHSA-v73x-hx65-6pf4) (CVE-2026-25038) | HIGH | Gitea: Unauthorized Access to Labels of Private Organizations | introduced 0, fixed 1.26.3 | 1.26.3 | 2026-07-21 |
| [GHSA-649p-mmhf-85c7](https://github.com/advisories/GHSA-649p-mmhf-85c7) (CVE-2026-27775) | HIGH | Gitea: Cached Per-Branch Permission Check in Pre-Receive Hook Allows Full Repository Write | introduced 0, fixed 1.26.3 | 1.26.3 | 2026-07-21 |
| [GHSA-wrf9-r3h7-7x5v](https://github.com/advisories/GHSA-wrf9-r3h7-7x5v) (CVE-2026-24451) | HIGH | Gitea: Fork Synchronization Continues After Parent Repository Changes from Public to Private | introduced 0, fixed 1.26.3 | 1.26.3 | 2026-07-21 |
| [GHSA-2fcr-jfvc-vgg2](https://github.com/advisories/GHSA-2fcr-jfvc-vgg2) (CVE-2026-58314) | HIGH | Gitea: Two SSRF findings | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-fw57-jgch-pgf3](https://github.com/advisories/GHSA-fw57-jgch-pgf3) (CVE-2026-58436) | HIGH | Gitea: ParseAcceptLanguage quadratic-time DoS via Locale middleware on unauthenticated requests | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-4xjf-493q-98p3](https://github.com/advisories/GHSA-4xjf-493q-98p3) (CVE-2026-56657) | MODERATE | Gitea SSH Key Parser Denial of Service | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-8p9h-49rc-qgxj](https://github.com/advisories/GHSA-8p9h-49rc-qgxj) (CVE-2026-58437) | HIGH | Gitea: Repository Visibility Manipulation via Git Push Options | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-vrhc-jjfc-m3m3](https://github.com/advisories/GHSA-vrhc-jjfc-m3m3) (CVE-2026-55987) | HIGH | Gitea: OAuth2 sign-in reactivates an administrator-deactivated account on auth sources without refresh tokens (incomplete fix of #38009) | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-rh79-75qm-gwjr](https://github.com/advisories/GHSA-rh79-75qm-gwjr) (CVE-2026-58435) | MODERATE | Gitea LFS Deploy-Key Privilege Escalation | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-m932-crvm-gcp5](https://github.com/advisories/GHSA-m932-crvm-gcp5) (CVE-2026-55984) | LOW | Gitea: Null Pointer Dereference in AddTime API Causes Authenticated Denial of Service | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-mg4f-x9v4-6h2p](https://github.com/advisories/GHSA-mg4f-x9v4-6h2p) (CVE-2026-55982) | MODERATE | Gitea: OIDC userinfo Endpoint Returns Identity Claims Without Enforcing API Token Scopes | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-j2w3-9c3r-g83q](https://github.com/advisories/GHSA-j2w3-9c3r-g83q) (CVE-2026-58434) | LOW | Gitea: Private Repository Metadata Remains Accessible After Access Revocation | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-94v3-77j7-vm48](https://github.com/advisories/GHSA-94v3-77j7-vm48) (CVE-2026-54481) | HIGH | Gitea: Internal API HTTP client hardcodes InsecureSkipVerify\:true with no config override | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-6cqf-375w-639g](https://github.com/advisories/GHSA-6cqf-375w-639g) (CVE-2026-50105) | MODERATE | Gitea: RSS/Atom feed handlers bypass API-token scope & public-only confinement (incomplete fix of #37698) | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-wwqq-x6w4-frm2](https://github.com/advisories/GHSA-wwqq-x6w4-frm2) (CVE-2026-42931) | MODERATE | Gitea: Denial of Service via Unbounded io.ReadAll in NPM Package Tag Endpoint | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-pgqf-926r-548m](https://github.com/advisories/GHSA-pgqf-926r-548m) (CVE-2026-58445) | LOW | Gitea: Cross-repository label-ID enumeration oracle via unscoped DeleteIssueLabel API | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-cp3q-vrj2-ghhh](https://github.com/advisories/GHSA-cp3q-vrj2-ghhh) (CVE-2026-58444) | MODERATE | Gitea: Personal access token scope enforcement bypass on the repository home page (\`GET /\{owner\}/\{repo\}\`) discloses private repository contents | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-xxjv-752h-3vp2](https://github.com/advisories/GHSA-xxjv-752h-3vp2) (CVE-2026-58443) | CRITICAL | Gitea: Public-only repository tokens can update private PR head branches | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-h2x6-g7q6-344v](https://github.com/advisories/GHSA-h2x6-g7q6-344v) (CVE-2026-58442) | MODERATE | Gitea: Repository migration SSRF via multi-answer DNS allow-list bypass | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-xmj7-xj85-hfc3](https://github.com/advisories/GHSA-xmj7-xj85-hfc3) (CVE-2026-58441) | MODERATE | Gitea: SSRF in restore-repo via unsanitized pull_request.yml Head.CloneURL | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-hg5r-vq93-9fv6](https://github.com/advisories/GHSA-hg5r-vq93-9fv6) (CVE-2026-58426) | CRITICAL | Gitea Actions Artifacts V4 signed URL HMAC ambiguity allows cross-repository artifact read and cross-task upload-state write | introduced 1.22.0, fixed 1.26.2 | 1.26.2 | 2026-07-21 |
| [GHSA-777r-4v59-6486](https://github.com/advisories/GHSA-777r-4v59-6486) (CVE-2026-58424) | HIGH | Gitea: Permanent Fork PR Workflow Approval Gate Bypass | introduced 0, fixed 1.26.3 | 1.26.3 | 2026-07-21 |
| [GHSA-7wvc-rvp7-w99x](https://github.com/advisories/GHSA-7wvc-rvp7-w99x) (CVE-2026-58423) | HIGH | Gitea: LFS authentication bypass via malformed SSH sub-verb allows unauthorized read access to private repositories | introduced 1.23.0, fixed 1.26.3 | 1.26.3 | 2026-07-21 |
| [GHSA-v96j-25gv-g2w9](https://github.com/advisories/GHSA-v96j-25gv-g2w9) (CVE-2026-58421) | HIGH | Gitea: Unauthenticated ReDoS via CODEOWNERS pattern matching allows denial of service | introduced 0, fixed 1.26.4 | 1.26.4 | 2026-07-21 |
| [GHSA-rqhx-647v-wx32](https://github.com/advisories/GHSA-rqhx-647v-wx32) (CVE-2026-58418) | MODERATE | Gitea: SSRF via HTTP Redirect in Repository Migration | introduced 0, fixed 1.26.4 | 1.26.4 | 2026-07-21 |
| [GHSA-3pww-vcvm-3gmj](https://github.com/advisories/GHSA-3pww-vcvm-3gmj) (CVE-2026-27761) | MODERATE | Gitea: API access token scope enforcement bypass on repository RSS/Atom feed endpoints leaks private repository commit data | introduced 0, fixed 1.26.3 | 1.26.3 | 2026-07-21 |
| [GHSA-f75j-4cw6-rmx4](https://github.com/advisories/GHSA-f75j-4cw6-rmx4) (CVE-2026-20896) | CRITICAL | Gitea Docker image: \`REVERSE_PROXY_TRUSTED_PROXIES = \*\` default lets any source IP impersonate any user via \`X-WEBAUTH-USER\` | introduced 0, fixed 1.26.3 | 1.26.3 | 2026-07-21 |
| [GHSA-2r5c-gw76-rh3w](https://github.com/advisories/GHSA-2r5c-gw76-rh3w) (CVE-2026-22874) | CRITICAL | Gitea: Incomplete SSRF Protection in Webhook and Migration Allow-list Default Filter | introduced 0, fixed 1.26.3 | 1.26.3 | 2026-07-21 |
| [GHSA-rjvx-x5h2-6px5](https://github.com/advisories/GHSA-rjvx-x5h2-6px5) | MODERATE | Gitea: API Fork Endpoint Authorization Bypass Allows Organization Members to Bypass Repository Creation Restrictions | introduced 0, fixed 1.26.0 | 1.26.0 | 2026-07-21 |
| [GHSA-683j-3ff6-hh2x](https://github.com/advisories/GHSA-683j-3ff6-hh2x) (CVE-2026-56654) | HIGH | Gitea: Privilege Escalation via Access Token Scope Escalation in API | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-6hm7-3pwj-22rm](https://github.com/advisories/GHSA-6hm7-3pwj-22rm) (CVE-2026-56755) | HIGH | Gitea: Denial of Service (CPU & Memory Exhaustion) via O(N^2) String Concatenation in Debian Package Upload | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-p4mj-98mv-xq26](https://github.com/advisories/GHSA-p4mj-98mv-xq26) (CVE-2026-58507) | MODERATE | Gitea: Private Repository Existence Disclosure via go-get Meta Endpoint | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-6c6r-5xr4-cr5m](https://github.com/advisories/GHSA-6c6r-5xr4-cr5m) (CVE-2026-57886) | MODERATE | Gitea: Cross-repository issue/comment attachment re-linking can expose private attachment content | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-x77v-q46j-393g](https://github.com/advisories/GHSA-x77v-q46j-393g) (CVE-2026-23603) | LOW | Gitea: Blind SSRF in OAuth2 avatar synchronization via unvalidated OIDC picture claim | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-vxv2-8j6r-pcpg](https://github.com/advisories/GHSA-vxv2-8j6r-pcpg) (CVE-2026-58425) | MODERATE | Gitea: OAuth token introspection returns metadata of tokens issued to other clients (RFC 7662 section 4 violation) | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-9mq6-mqjj-c2c5](https://github.com/advisories/GHSA-9mq6-mqjj-c2c5) (CVE-2026-59763) | MODERATE | Gitea: Unbounded Arch package file metadata can cause resource amplification in Gitea package uploads | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-rgv6-xp99-6mgj](https://github.com/advisories/GHSA-rgv6-xp99-6mgj) (CVE-2026-56750) | CRITICAL | Gitea Remember-Me Token Theft Not Invalidating Attacker Session | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-q9pg-jj6x-j9p6](https://github.com/advisories/GHSA-q9pg-jj6x-j9p6) (CVE-2026-58432) | MODERATE | Gitea: draft release attachment disclosure via missing web authorization | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-25gq-j9jx-43pg](https://github.com/advisories/GHSA-25gq-j9jx-43pg) (CVE-2026-58428) | MODERATE | Gitea: Release attachment extension allowlist bypass via web release edit form (variant of CVE-2025-68939) | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-7p4h-3gxq-x3h3](https://github.com/advisories/GHSA-7p4h-3gxq-x3h3) (CVE-2026-56443) | MODERATE | Gitea: Token public-only scope bypassed on Limited-visibility owners (Repository + Package categories) — residual after CVE-2026-25714 / PR #37118 | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-w5pg-649r-p6gg](https://github.com/advisories/GHSA-w5pg-649r-p6gg) (CVE-2026-58439) | HIGH | Gitea: Branch Protection Bypass via PR Retargeting Preserves Stale \`official\` Approval Flag | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-qf2f-qh6p-7v89](https://github.com/advisories/GHSA-qf2f-qh6p-7v89) (CVE-2026-59766) | MODERATE | Gitea CVE-2026-20800 sibling endpoints not covered: revoked user still reads private repo objects via \`/api/v1/user/starred\` and private issue titles via \`/api/v1/user/times\` | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-82f7-87hm-852x](https://github.com/advisories/GHSA-82f7-87hm-852x) (CVE-2026-57894) | HIGH | Gitea: Repository Migration Follows Git HTTP Redirects After URL Allow/Block Validation, Enabling Internal Git Repository Exfiltration | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-8qw8-rq86-9pc2](https://github.com/advisories/GHSA-8qw8-rq86-9pc2) (CVE-2026-27771) | HIGH | Gitea has insufficient permission checks for Composer package source links | introduced 0, fixed 1.26.2 | 1.26.2 | 2026-07-17 |
| [GHSA-7jvx-g65v-r899](https://github.com/advisories/GHSA-7jvx-g65v-r899) (CVE-2026-28705) | MODERATE | Gitea release asset dumps permit path traversal through crafted names | introduced 0, fixed 1.25.5 | 1.25.5 | 2026-07-03 |
| [GHSA-v8f2-2ghq-9whv](https://github.com/advisories/GHSA-v8f2-2ghq-9whv) (CVE-2026-27779) | HIGH | Gitea forwarded-proto validation allows canonical URL spoofing | introduced 0, fixed 1.25.5 | 1.25.5 | 2026-07-03 |
| [GHSA-vhq7-fwwh-7hjf](https://github.com/advisories/GHSA-vhq7-fwwh-7hjf) (CVE-2026-27780) | CRITICAL | Gitea pre-receive hook scanner errors allow branch-protection bypass | introduced 0, fixed 1.26.0 | 1.26.0 | 2026-07-03 |
| [GHSA-37w2-86g3-h4qh](https://github.com/advisories/GHSA-37w2-86g3-h4qh) (CVE-2026-25712) | HIGH | Gitea organization permission APIs expose hidden membership and private organization data | introduced 0, fixed 1.25.5 | 1.25.5 | 2026-07-03 |
| [GHSA-47rq-xp99-92mx](https://github.com/advisories/GHSA-47rq-xp99-92mx) (CVE-2026-24690) | HIGH | Gitea pull request branch permission checks allow unauthorized updates and rebases | introduced 0, fixed 1.25.5 | 1.25.5 | 2026-07-03 |
| [GHSA-4c8f-3m6h-m56r](https://github.com/advisories/GHSA-4c8f-3m6h-m56r) (CVE-2026-27657) | HIGH | Gitea primary email ownership bypass allows cross-user email changes | introduced 0, fixed 1.25.5 | 1.25.5 | 2026-07-03 |
| [GHSA-5v69-g2m3-3hq3](https://github.com/advisories/GHSA-5v69-g2m3-3hq3) (CVE-2026-26232) | CRITICAL | Gitea OAuth2 authorization codes can be reused after expiry | introduced 0, fixed 1.25.5 | 1.25.5 | 2026-07-03 |
| [GHSA-922f-hfwp-p56f](https://github.com/advisories/GHSA-922f-hfwp-p56f) (CVE-2026-22547) | CRITICAL | Gitea repository creation accepts insufficiently validated fields | introduced 0, fixed 1.25.5 | 1.25.5 | 2026-07-03 |
| [GHSA-fhq3-p242-2qpf](https://github.com/advisories/GHSA-fhq3-p242-2qpf) (CVE-2026-20909) | MODERATE | Gitea exposes tracked time entries without repository authorization | introduced 0, fixed 1.25.5 | 1.25.5 | 2026-07-03 |
| [GHSA-h697-89cp-24q8](https://github.com/advisories/GHSA-h697-89cp-24q8) (CVE-2026-25718) | CRITICAL | Gitea template repository generation follows unsafe filesystem paths | introduced 0, fixed 1.25.5 | 1.25.5 | 2026-07-03 |
| [GHSA-h9c5-x7g8-4q7f](https://github.com/advisories/GHSA-h9c5-x7g8-4q7f) (CVE-2026-26307) | HIGH | Gitea git grep searches allow server resource exhaustion | introduced 0, fixed 1.25.5 | 1.25.5 | 2026-07-03 |
| [GHSA-m5ch-ppfx-xv3v](https://github.com/advisories/GHSA-m5ch-ppfx-xv3v) (CVE-2026-26247) | CRITICAL | Gitea OAuth2 PKCE S256 verifier bypass | introduced 0, fixed 1.25.5 | 1.25.5 | 2026-07-03 |
| [GHSA-qm72-8prh-g92x](https://github.com/advisories/GHSA-qm72-8prh-g92x) (CVE-2026-25782) | MODERATE | Gitea tracked-time deletion is not scoped to the requested issue | introduced 0, fixed 1.25.5 | 1.25.5 | 2026-07-03 |
| [GHSA-rc56-rj3f-xggf](https://github.com/advisories/GHSA-rc56-rj3f-xggf) (CVE-2026-26292) | CRITICAL | Gitea LFS mirror operations bypass migration HTTP transport protections | introduced 0, fixed 1.25.5 | 1.25.5 | 2026-07-03 |
| [GHSA-x92v-f5gc-r34v](https://github.com/advisories/GHSA-x92v-f5gc-r34v) (CVE-2026-27660) | HIGH | Gitea draft releases and attachments are exposed without write permission | introduced 0, fixed 1.25.5 | 1.25.5 | 2026-07-03 |
| [GHSA-9cpj-qc93-vw8v](https://github.com/advisories/GHSA-9cpj-qc93-vw8v) (CVE-2026-28737) | HIGH | Gitea: Stored XSS via glTF \`extensionsRequired\` in Gitea 3D File Viewer | introduced 1.25.0, fixed 1.26.0 | 1.26.0 | 2026-06-17 |
| [GHSA-wrr5-99h5-gq57](https://github.com/advisories/GHSA-wrr5-99h5-gq57) (CVE-2026-24791) | HIGH | Gitea: Public-only tokens bypass private-resource restrictions on \`/api/v1/user\` self routes | introduced 1.22.3, fixed 1.26.2 | 1.26.2 | 2026-06-17 |
| [GHSA-fhx7-m96w-mv29](https://github.com/advisories/GHSA-fhx7-m96w-mv29) (CVE-2026-22555) | HIGH | Gitea: API Fork Missing CanCreateOrgRepo Check Allows Org Secret Exfiltration | introduced 0, fixed 1.26.0 | 1.26.0 | 2026-06-17 |
| [GHSA-cr4g-f395-h25h](https://github.com/advisories/GHSA-cr4g-f395-h25h) (CVE-2026-20706) | MODERATE | Gitea: Token scope bypass on web archive download endpoint | introduced 0, fixed 1.26.2 | 1.26.2 | 2026-06-16 |
| [GHSA-3fwp-p5rj-2pxf](https://github.com/advisories/GHSA-3fwp-p5rj-2pxf) (CVE-2026-27783) | MODERATE | Gitea: Missing repository-unit authorization on issue-template API endpoints | introduced 0, fixed 1.26.2 | 1.26.2 | 2026-06-16 |
| [GHSA-8629-vc8r-5p58](https://github.com/advisories/GHSA-8629-vc8r-5p58) (CVE-2026-25714) | MODERATE | Gitea: Incomplete CVE-2025-68941 fix: /user/orgs missing checkTokenPublicOnly + switch-case logic flaw | introduced 0, fixed 1.26.2 | 1.26.2 | 2026-06-16 |
| [GHSA-mm7c-rhg6-qr4r](https://github.com/advisories/GHSA-mm7c-rhg6-qr4r) (CVE-2026-26231) | HIGH | Gitea: Authorization Bypass via "Allow edits from maintainers" allows unauthorized commits to any readable repo | introduced 0, fixed 1.26.2 | 1.26.2 | 2026-06-16 |
| [GHSA-9r5x-wg6m-x2rc](https://github.com/advisories/GHSA-9r5x-wg6m-x2rc) (CVE-2026-28699) | HIGH | Gitea: OAuth2 access token scope enforcement bypass via HTTP Basic authentication | introduced 0, fixed 1.26.2 | 1.26.2 | 2026-06-16 |
| [GHSA-cc8w-r4qh-3v65](https://github.com/advisories/GHSA-cc8w-r4qh-3v65) (CVE-2026-28744) | HIGH | Gitea: Git Smart HTTP Skips Repository Token Scopes for Bearer Tokens | introduced 0, fixed 1.26.2 | 1.26.2 | 2026-06-16 |
| [GHSA-3m6q-h5gj-7mrw](https://github.com/advisories/GHSA-3m6q-h5gj-7mrw) | MODERATE | Gitea has insecure default SSH settings | introduced 0, fixed 1.25.0 | 1.25.0 | 2026-04-22 |
| [GHSA-8fwc-qjw5-rvgp](https://github.com/advisories/GHSA-8fwc-qjw5-rvgp) (CVE-2026-0798) | LOW | Gitea may send release notification emails for private repositories to users whose access has been revoked | introduced 0, fixed 1.25.4 | 1.25.4 | 2026-01-23 |
| [GHSA-hgr3-x44x-33hx](https://github.com/advisories/GHSA-hgr3-x44x-33hx) (CVE-2026-20736) | LOW | Gitea has improper access control for uploaded attachments | introduced 0, fixed 1.25.4 | 1.25.4 | 2026-01-23 |
| [GHSA-pc73-rj2c-wvf9](https://github.com/advisories/GHSA-pc73-rj2c-wvf9) (CVE-2025-69413) | MODERATE | Gitea's /api/v1/user endpoint has different responses for failed authentication depending on whether a username exists | introduced 0, fixed 1.25.2 | 1.25.2 | 2026-01-01 |
| [GHSA-7xq4-mwcp-q8fx](https://github.com/advisories/GHSA-7xq4-mwcp-q8fx) (CVE-2025-68945) | MODERATE | Gitea: anonymous user can visit private user's project | introduced 0, fixed 1.21.2 | 1.21.2 | 2025-12-26 |
| [GHSA-f85h-c7m6-cfpm](https://github.com/advisories/GHSA-f85h-c7m6-cfpm) (CVE-2025-68944) | MODERATE | Gitea sometimes mishandles propagation of token scope for access control within one of its own package registries | introduced 0, fixed 1.22.2 | 1.22.2 | 2025-12-26 |
| [GHSA-hq57-c72x-4774](https://github.com/advisories/GHSA-hq57-c72x-4774) (CVE-2025-68946) | MODERATE | Gitea vulnerable to Cross-site Scripting | introduced 0, fixed 1.20.1 | 1.20.1 | 2025-12-26 |
| [GHSA-jhx5-4vr4-f327](https://github.com/advisories/GHSA-jhx5-4vr4-f327) (CVE-2025-68943) | MODERATE | Gitea inadvertently discloses users' login times by allowing (for example) the lastlogintime explore/users sort order | introduced 0, fixed 1.21.8 | 1.21.8 | 2025-12-26 |
| [GHSA-898p-hh3p-hf9r](https://github.com/advisories/GHSA-898p-hh3p-hf9r) (CVE-2025-68942) | MODERATE | Gitea allows XSS because the search input box (for creating tags and branches) is v-html instead of v-text | introduced 0, fixed 1.22.2 | 1.22.2 | 2025-12-26 |
| [GHSA-263q-5cv3-xq9g](https://github.com/advisories/GHSA-263q-5cv3-xq9g) (CVE-2025-68939) | HIGH | Gitea allows attackers to add attachments with forbidden file extensions | introduced 0, fixed 1.23.0-rc0 | 1.23.0-rc0 | 2025-12-26 |
| [GHSA-cm54-pfmc-xrwx](https://github.com/advisories/GHSA-cm54-pfmc-xrwx) (CVE-2025-68938) | MODERATE | Gitea mishandles authorization for deletion of releases | introduced 0, fixed 1.25.2 | 1.25.2 | 2025-12-26 |
| [GHSA-rrcw-5rjv-vj26](https://github.com/advisories/GHSA-rrcw-5rjv-vj26) (CVE-2025-68940) | LOW | Gitea doesn't adequately enforce branch deletion permissions after merging a pull request. | introduced 0, fixed 1.22.5 | 1.22.5 | 2025-12-26 |
| [GHSA-xfq3-qj7j-4565](https://github.com/advisories/GHSA-xfq3-qj7j-4565) (CVE-2025-68941) | MODERATE | Gitea mishandles access to a private resource upon receiving an API token with scope limited to public resources | introduced 0, fixed 1.22.3 | 1.22.3 | 2025-12-26 |
| [GHSA-4h4p-553m-46qh](https://github.com/advisories/GHSA-4h4p-553m-46qh) (CVE-2024-6886) | CRITICAL | Gitea Cross-site Scripting Vulnerability | introduced 0, fixed 1.22.1 | 1.22.1 | 2024-08-06 |
| [GHSA-3h6c-c475-jm7v](https://github.com/advisories/GHSA-3h6c-c475-jm7v) (CVE-2020-14144) | HIGH | Arbitrary Code Execution in Gitea | introduced 1.1.0, fixed 1.12.6 | 1.12.6 | 2024-04-22 |
| [GHSA-8j3v-68w3-3848](https://github.com/advisories/GHSA-8j3v-68w3-3848) (CVE-2022-38795) | MODERATE | Gitea erroneous repo clones | introduced 0, fixed 1.17.2 | 1.17.2 | 2023-08-07 |
| [GHSA-cf6v-9j57-v6r6](https://github.com/advisories/GHSA-cf6v-9j57-v6r6) (CVE-2023-3515) | LOW | code.gitea.io/gitea Open Redirect vulnerability | introduced 0, fixed 1.19.4 | 1.19.4 | 2023-07-05 |
| [GHSA-fhv8-m4j4-cww2](https://github.com/advisories/GHSA-fhv8-m4j4-cww2) (CVE-2022-38183) | MODERATE | Gitea allowed assignment of private issues | introduced 0, fixed 1.16.9 | 1.16.9 | 2022-08-13 |
| [GHSA-ph3w-2843-72mx](https://github.com/advisories/GHSA-ph3w-2843-72mx) (CVE-2022-1928) | MODERATE | Stored Cross-site Scripting in gitea | introduced 0, fixed 1.16.9 | 1.16.9 | 2022-05-30 |
| [GHSA-5rh7-6gfj-mc87](https://github.com/advisories/GHSA-5rh7-6gfj-mc87) (CVE-2019-1010261) | MODERATE | Gitea XSS Vulnerability | introduced 0, fixed 1.7.1 | 1.7.1 | 2022-05-24 |
| [GHSA-hqx2-j33x-9fc4](https://github.com/advisories/GHSA-hqx2-j33x-9fc4) (CVE-2019-1010314) | MODERATE | Gitea XSS Vulnerability in Repository Description | introduced 1.7.2, fixed 1.7.4 | 1.7.4 | 2022-05-24 |
| [GHSA-3393-r4p5-vhqh](https://github.com/advisories/GHSA-3393-r4p5-vhqh) (CVE-2019-11576) | CRITICAL | Gitea Allows 1FA Even for 2FA-Enrolled Accounts | introduced 0, fixed 1.8.0 | 1.8.0 | 2022-05-24 |
| [GHSA-p5f9-c9j9-g8qx](https://github.com/advisories/GHSA-p5f9-c9j9-g8qx) (CVE-2022-30781) | HIGH | Shell command injection in gitea | introduced 0, fixed 1.16.7 | 1.16.7 | 2022-05-17 |
| [GHSA-fg3x-rwq9-74cw](https://github.com/advisories/GHSA-fg3x-rwq9-74cw) (CVE-2018-15192) | HIGH | Gogs and Gitea SSRF Vulnerability | introduced 0, fixed 1.16.0-rc1 | 1.16.0-rc1 | 2022-05-14 |
| [GHSA-j99q-rwp6-498g](https://github.com/advisories/GHSA-j99q-rwp6-498g) (CVE-2019-1000002) | MODERATE | Gitea Arbitrary File Delete Vulnerability | introduced 0, fixed 1.6.3 | 1.6.3 | 2022-05-13 |
| [GHSA-g7p7-x6w7-w6qg](https://github.com/advisories/GHSA-g7p7-x6w7-w6qg) (CVE-2022-27313) | HIGH | Arbitrary file deletion in gitea | introduced 0, fixed 1.16.4 | 1.16.4 | 2022-05-04 |
| [GHSA-4rqq-rxvc-v2rc](https://github.com/advisories/GHSA-4rqq-rxvc-v2rc) (CVE-2022-1058) | MODERATE | Gitea Open Redirect | introduced 0, fixed 1.16.5 | 1.16.5 | 2022-03-25 |
| [GHSA-h3q4-vmw4-cpr5](https://github.com/advisories/GHSA-h3q4-vmw4-cpr5) (CVE-2021-29134) | MODERATE | Path Traversal in Gitea | introduced 0, fixed 1.13.6 | 1.13.6 | 2022-03-16 |
| [GHSA-jr9c-h74f-2v28](https://github.com/advisories/GHSA-jr9c-h74f-2v28) (CVE-2022-0905) | HIGH | Gitea Missing Authorization vulnerability | introduced 0, fixed 1.16.4 | 1.16.4 | 2022-03-11 |
| [GHSA-hf6f-jq25-8gq9](https://github.com/advisories/GHSA-hf6f-jq25-8gq9) (CVE-2018-18926) | CRITICAL | Gitea Remote Code Execution (RCE) | introduced 0, fixed 1.5.2 | 1.5.2 | 2022-02-15 |
| [GHSA-hfmf-q69j-6m5p](https://github.com/advisories/GHSA-hfmf-q69j-6m5p) (CVE-2021-45331) | CRITICAL | Reuse of one time passwords allowed in Gitea | introduced 0, fixed 1.5.0 | 1.5.0 | 2022-02-10 |
| [GHSA-pg38-r834-g45j](https://github.com/advisories/GHSA-pg38-r834-g45j) (CVE-2021-45330) | CRITICAL | Improper Privilege Management in Gitea | introduced 0, fixed 1.6.0 | 1.6.0 | 2022-02-10 |
| [GHSA-g95p-88p4-76cm](https://github.com/advisories/GHSA-g95p-88p4-76cm) (CVE-2021-28378) | MODERATE | Cross-site Scripting in Gitea | introduced 0, fixed 1.13.4 | 1.13.4 | 2021-09-27 |
