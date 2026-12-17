---
id: "ghsa-package-go-code.vikunja.io-api"
title: "code.vikunja.io/api"
aliases:
  - "Go/code.vikunja.io/api"
  - "code.vikunja.io/api (Go)"
  - "pkg:golang/code.vikunja.io/api"
  - "api"
ghsaPackage:
  ecosystem: "Go"
  name: "code.vikunja.io/api"
  advisories: 81
  high: 32
  moderate: 43
  low: 1
  critical: 5
  latest: "2026-10-09"
---

# code.vikunja.io/api

Security advisories reviewed by GitHub for the Go package code.vikunja.io/api: 81 advisories (5 critical, 32 high, 43 moderate, 1 low), most recently published 2026-10-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=code.vikunja.io%2Fapi>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-m687-p538-r5hp](../../2026/10/GHSA-m687-p538-r5hp.md) | HIGH | Vikunja: Permissive Cross-domain Security Policy trusts every localhost origin which should not be trusted | introduced 2.2.0, last_affected 2.6.0 |  | 2026-10-09 |
| [GHSA-fmmf-xq98-g327](https://github.com/advisories/GHSA-fmmf-xq98-g327) | MODERATE | Vikunja: Write-level project members can delete admin-tier link shares through an unloaded permission check | introduced 0.13.0, fixed 2.7.0 | 2.7.0 | 2026-10-09 |
| [GHSA-pjr3-86v4-5p7w](https://github.com/advisories/GHSA-pjr3-86v4-5p7w) | MODERATE | Vikunja: Explicit lower-permission share on a sub-project is silently overridden by an inherited parent permission (broken access control / privilege-management regression in v2.6.0) | introduced 2.6.0, fixed 2.7.0; versions 2.6.0 | 2.7.0 | 2026-10-09 |
| [GHSA-hjx8-qv73-f7cm](https://github.com/advisories/GHSA-hjx8-qv73-f7cm) | MODERATE | Vikunja: Webhooks and link shares survive every revocation path, so a removed collaborator keeps a live feed | introduced 0.22.0, last_affected 2.6.0 |  | 2026-10-09 |
| [GHSA-fprf-r6rv-xg99](https://github.com/advisories/GHSA-fprf-r6rv-xg99) | MODERATE | Vikunja: Saved filter creation with an empty filter string recalculates task positions across all tenants | introduced 1.0.0-rc0, fixed 2.7.0 | 2.7.0 | 2026-10-09 |
| [GHSA-4hv6-xc92-j86g](https://github.com/advisories/GHSA-4hv6-xc92-j86g) | MODERATE | Vikunja: WebSocket authentication ignores server-side session state, so revoked sessions keep receiving live pushes | introduced 2.3.0, fixed 2.7.0 | 2.7.0 | 2026-10-09 |
| [GHSA-w2ch-4xgr-22ww](https://github.com/advisories/GHSA-w2ch-4xgr-22ww) | LOW | Vikunja: Task relation deletion does not check read access to the other task, allowing cross-project relation removal | introduced 0.9, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-8wvg-r2j4-3737](https://github.com/advisories/GHSA-8wvg-r2j4-3737) | MODERATE | Vikunja: Assignee email addresses disclosed to read-only project members via the task assignees endpoint | introduced 0, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-3hc7-r24j-rpwc](https://github.com/advisories/GHSA-3hc7-r24j-rpwc) | MODERATE | Vikunja: Cross-project task disclosure through subtask expansion | introduced 0, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-g38j-7v97-x298](https://github.com/advisories/GHSA-g38j-7v97-x298) | MODERATE | Vikunja: CalDAV relation creation bypasses TaskRelation.CanCreate, allowing an unauthorized write into any task by known UID | introduced 0, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-wq92-8x3r-fm38](../../2026/10/GHSA-wq92-8x3r-fm38.md) (CVE-2026-91970) | HIGH | Vikunja: Planka migration retains an unbounded aggregate of attacker-served attachments and can OOM the API | introduced 2.5.0, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-pqf9-h8g4-8gmh](../../2026/10/GHSA-pqf9-h8g4-8gmh.md) (CVE-2026-91969) | HIGH | Vikunja: Unbounded CSV row cardinality permits API process termination | introduced 2.5.0, fixed 2.6.0; versions 2.5.0 | 2.6.0 | 2026-10-09 |
| [GHSA-xxc3-xpmc-vmvr](../../2026/10/GHSA-xxc3-xpmc-vmvr.md) (CVE-2026-91968) | HIGH | Vikunja: Unbounded nested task-filter recursion permits API process termination | introduced 2.5.0, fixed 2.6.0; versions 2.5.0 | 2.6.0 | 2026-10-09 |
| [GHSA-w7jp-mf2v-8342](../../2026/10/GHSA-w7jp-mf2v-8342.md) (CVE-2026-91979) | HIGH | Vikunja: Denial of service via decompression bomb in the data import | introduced 0, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-vfxw-3x8p-2vjr](https://github.com/advisories/GHSA-vfxw-3x8p-2vjr) (CVE-2026-91981) | MODERATE | Vikunja: Link-share token can enumerate users through the v2 API | introduced 0, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-39p5-2wrr-xh29](https://github.com/advisories/GHSA-39p5-2wrr-xh29) (CVE-2026-91980) | MODERATE | Vikunja: Any user can enumerate every team and its members by attaching arbitrary teams to a throwaway project | introduced 0, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-4vh2-39rq-rq8j](../../2026/10/GHSA-4vh2-39rq-rq8j.md) (CVE-2026-91971) | HIGH | Vikunja: Unbounded image decode on avatar and project-background uploads enables decode/resize amplification | introduced 0, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-m469-88xx-8rx2](https://github.com/advisories/GHSA-m469-88xx-8rx2) (CVE-2026-91973) | MODERATE | Vikunja: CalDAV and feeds BasicAuth endpoints have no rate limit, bypassing the anti-brute-force floor on account passwords | introduced 0, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-9rg3-v78m-26q8](https://github.com/advisories/GHSA-9rg3-v78m-26q8) (CVE-2026-91983) | MODERATE | Vikunja: API token scopes bypassed via task expand parameter (comments, reactions, time entry counts) | introduced 1.0.0, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-w39f-h553-h2mx](https://github.com/advisories/GHSA-w39f-h553-h2mx) (CVE-2026-91984) | MODERATE | Vikunja: Cross-tenant task-position rows can be injected into arbitrary project views via the unvalidated project_view_id in the task position endpoint (v1 and v2) | introduced 0, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-qfwc-vx6f-3g6g](../../2026/10/GHSA-qfwc-vx6f-3g6g.md) (CVE-2026-91985) | HIGH | Vikunja: Read-only project members can obtain any link share's access hash via the single-share read endpoint (v1 and v2) and escalate to the share's permission level | introduced 0, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-88f6-4rjv-x774](https://github.com/advisories/GHSA-88f6-4rjv-x774) (CVE-2026-91982) | MODERATE | Vikunja: TOTP secret is readable after enrollment, no step-up auth | introduced 0, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-6rvj-qwjf-3m4q](../../2026/10/GHSA-6rvj-qwjf-3m4q.md) (CVE-2026-91972) | HIGH | Vikunja: Every /api/v2 pre-auth endpoint is unthrottled on a stock install while its /api/v1 twin is rate limited | introduced 0, fixed 2.6.0 | 2.6.0 | 2026-10-09 |
| [GHSA-r6w9-259g-gwrv](../../2026/10/GHSA-r6w9-259g-gwrv.md) (CVE-2026-62376) | HIGH | Vikunja: Plaintext storage of password-reset/email-confirm tokens in database enables account takeover on DB read access | introduced 0, fixed 2.4.0 | 2.4.0 | 2026-10-09 |
| [GHSA-xv7q-fvmc-jx96](../../2026/10/GHSA-xv7q-fvmc-jx96.md) (CVE-2026-62367) | HIGH | Vikunja: OIDC email-fallback account linking ignores email_verified, enabling local-account takeover | introduced 1.0.0, fixed 2.4.0 | 2.4.0 | 2026-10-09 |
| [GHSA-32r8-5843-4qw2](../../2026/10/GHSA-32r8-5843-4qw2.md) (CVE-2026-76216) | HIGH | Vikunja: Link-share principal-type confusion enables cross-account team removal, bot takeover, and roster disclosure | introduced 0, fixed 2.5.0 | 2.5.0 | 2026-10-09 |
| [GHSA-rj9j-8772-4h6c](../../2026/10/GHSA-rj9j-8772-4h6c.md) (CVE-2026-68582) | CRITICAL | Vikunja: Link-share token reads any tenant's kanban buckets and enumerates usernames/IDs instance-wide (BOLA) | introduced 0.24.0, fixed 2.4.0 | 2.4.0 | 2026-10-09 |
| [GHSA-vvcv-vpph-h844](../../2026/10/GHSA-vvcv-vpph-h844.md) (CVE-2026-68581) | HIGH | Vikunja: Link-share principal ID collision allows cross-account API token issuance and management | introduced 0.22.0, fixed 2.4.0 | 2.4.0 | 2026-10-09 |
| [GHSA-v3p6-34mc-hj7v](../../2026/10/GHSA-v3p6-34mc-hj7v.md) (CVE-2026-57458) | HIGH | Vikunja: Scoped API token can mint unrestricted OAuth session credentials | introduced 2.3.0, fixed 2.4.0; versions 2.3.0 | 2.4.0 | 2026-10-09 |
| [GHSA-2922-qgfj-pr7v](https://github.com/advisories/GHSA-2922-qgfj-pr7v) (withdrawn) | MODERATE | Duplicate Advisory: Vikunja: Any user can enumerate every team and its members by attaching arbitrary teams to a throwaway project | introduced 0, last_affected 2.5.0 |  | 2026-09-15 |
| [GHSA-37rx-7pj5-p885](https://github.com/advisories/GHSA-37rx-7pj5-p885) (withdrawn) | HIGH | Duplicate Advisory: Vikunja: Read-only project members can obtain any link share's access hash via the single-share read endpoint (v1 and v2) and escalate to the share's permission level | introduced 0, last_affected 2.5.0 |  | 2026-09-15 |
| [GHSA-55p4-8j34-jv53](https://github.com/advisories/GHSA-55p4-8j34-jv53) (withdrawn) | HIGH | Duplicate Advisory: Vikunja: Unbounded CSV row cardinality permits API process termination | versions 2.5.0 |  | 2026-09-15 |
| [GHSA-69rj-q3v9-vffp](https://github.com/advisories/GHSA-69rj-q3v9-vffp) (withdrawn) | HIGH | Duplicate Advisory: Vikunja: Unbounded image decode on avatar and project-background uploads enables decode/resize amplification | introduced 0, last_affected 2.5.0 |  | 2026-09-15 |
| [GHSA-c2g7-39fr-cp8q](https://github.com/advisories/GHSA-c2g7-39fr-cp8q) (withdrawn) | HIGH | Duplicate Advisory: Vikunja: Planka migration retains an unbounded aggregate of attacker-served attachments and can OOM the API | introduced 2.5.0 |  | 2026-09-15 |
| [GHSA-ccgq-fx7h-2v4c](https://github.com/advisories/GHSA-ccgq-fx7h-2v4c) (withdrawn) | MODERATE | Duplicate Advisory: Vikunja: Cross-tenant task-position rows can be injected into arbitrary project views via the unvalidated project_view_id in the task position endpoint (v1 and v2) | introduced 0, last_affected 2.5.0 |  | 2026-09-15 |
| [GHSA-jfw3-2gcf-23r5](https://github.com/advisories/GHSA-jfw3-2gcf-23r5) (withdrawn) | HIGH | Duplicate Advisory: Vikunja: Unbounded nested task-filter recursion permits API process termination | versions 2.5.0 |  | 2026-09-15 |
| [GHSA-jmr8-r558-3jhx](https://github.com/advisories/GHSA-jmr8-r558-3jhx) (withdrawn) | MODERATE | Duplicate Advisory: Vikunja: TOTP secret is readable after enrollment, no step-up auth | introduced 0, last_affected 2.5.0 |  | 2026-09-15 |
| [GHSA-p2vv-wrh8-x466](https://github.com/advisories/GHSA-p2vv-wrh8-x466) (withdrawn) | HIGH | Duplicate Advisory: Vikunja: CalDAV and feeds BasicAuth endpoints have no rate limit, bypassing the anti-brute-force floor on account passwords | introduced 0, last_affected 2.5.0 |  | 2026-09-15 |
| [GHSA-phph-c358-5mwm](https://github.com/advisories/GHSA-phph-c358-5mwm) (withdrawn) | MODERATE | Duplicate Advisory: Vikunja: API token scopes bypassed via task expand parameter (comments, reactions, time entry counts) | introduced 1.0.0, last_affected 2.5.0 |  | 2026-09-15 |
| [GHSA-vcgv-7rvm-m3vp](https://github.com/advisories/GHSA-vcgv-7rvm-m3vp) (withdrawn) | MODERATE | Duplicate Advisory: Vikunja: Link-share token can enumerate users through the v2 API | introduced 0, last_affected 2.5.0 |  | 2026-09-15 |
| [GHSA-569v-q83c-3j3g](https://github.com/advisories/GHSA-569v-q83c-3j3g) (CVE-2026-55067) | MODERATE | Vikunja vulnerable to authenticated cross-tenant kanban-bucket relocation via \`project_view_id\` mass-assignment | introduced 0, fixed 2.4.0 | 2.4.0 | 2026-08-28 |
| [GHSA-5pg6-m483-7vrg](https://github.com/advisories/GHSA-5pg6-m483-7vrg) (CVE-2026-55066) | HIGH | Vikunja has cross-tenant IDOR in kanban move-task endpoint via unauthorized body task_id | introduced 0, fixed 2.4.0 | 2.4.0 | 2026-08-28 |
| [GHSA-gg93-x632-9ccv](https://github.com/advisories/GHSA-gg93-x632-9ccv) (CVE-2026-55065) | HIGH | Vikunja vulnerable to Improper Authorization and Authorization Bypass Through User-Controlled Key | introduced 0.24.6, fixed 2.4.0 | 2.4.0 | 2026-08-28 |
| [GHSA-44v6-7fxq-vgf4](https://github.com/advisories/GHSA-44v6-7fxq-vgf4) (CVE-2026-55064) | MODERATE | Vikunja has an incomplete fix for CVE-2026-35595: Write-only user can detach shared project from parent hierarchy via parent_project_id=0 | introduced 2.3.0, fixed 2.4.0 | 2.4.0 | 2026-08-28 |
| [GHSA-f27p-pw2p-9pr4](https://github.com/advisories/GHSA-f27p-pw2p-9pr4) (CVE-2026-54766) | MODERATE | Vikunja has a project duplication bypasses write-permission check on the target parent project | introduced 0.21.0, fixed 2.4.0 | 2.4.0 | 2026-08-28 |
| [GHSA-9xwc-vwww-qqmw](https://github.com/advisories/GHSA-9xwc-vwww-qqmw) (withdrawn) | HIGH | Duplicate Advisory: Vikunja: Link-share principal-type confusion enables cross-account team removal, bot takeover, and roster disclosure | introduced 0, last_affected 2.4.0 |  | 2026-08-19 |
| [GHSA-9jrx-vmh8-c6xw](https://github.com/advisories/GHSA-9jrx-vmh8-c6xw) (withdrawn) | HIGH | Duplicate Advisory: Vikunja: Link-share principal ID collision allows cross-account API token issuance and management | introduced 0.22.0, last_affected 2.3.0 |  | 2026-08-02 |
| [GHSA-p4r4-8cxw-pjx7](https://github.com/advisories/GHSA-p4r4-8cxw-pjx7) (withdrawn) | CRITICAL | Duplicate Advisory: Vikunja: Link-share token reads any tenant's kanban buckets and enumerates usernames/IDs instance-wide (BOLA) | introduced 0.24.0, last_affected 2.3.0 |  | 2026-08-02 |
| [GHSA-v479-vf79-mg83](https://github.com/advisories/GHSA-v479-vf79-mg83) (CVE-2026-40103) | MODERATE | Vikunja: Scoped API tokens with projects.background permission can delete project backgrounds | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-04-10 |
| [GHSA-qh78-rvg3-cv54](https://github.com/advisories/GHSA-qh78-rvg3-cv54) (CVE-2026-35602) | MODERATE | Vikunja has File Size Limit Bypass via Vikunja Import | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-04-10 |
| [GHSA-2g7h-7rqr-9p4r](https://github.com/advisories/GHSA-2g7h-7rqr-9p4r) (CVE-2026-35601) | MODERATE | Vikunja has iCalendar Property Injection via CRLF in CalDAV Task Output | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-04-10 |
| [GHSA-45q4-x4r9-8fqj](https://github.com/advisories/GHSA-45q4-x4r9-8fqj) (CVE-2026-35600) | MODERATE | Vikunja has HTML Injection via Task Titles in Overdue Email Notifications | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-04-10 |
| [GHSA-r4fg-73rc-hhh7](https://github.com/advisories/GHSA-r4fg-73rc-hhh7) (CVE-2026-35599) | MODERATE | Vikunja has Algorithmic Complexity DoS in Repeating Task Handler | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-04-10 |
| [GHSA-48ch-p4gq-x46x](https://github.com/advisories/GHSA-48ch-p4gq-x46x) (CVE-2026-35598) | MODERATE | Vikunja Missing Authorization on CalDAV Task Read | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-04-10 |
| [GHSA-fgfv-pv97-6cmj](https://github.com/advisories/GHSA-fgfv-pv97-6cmj) (CVE-2026-35597) | MODERATE | Vikunja Vulnerable to TOTP Brute-Force Due to Non-Functional Account Lockout | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-04-10 |
| [GHSA-hj5c-mhh2-g7jq](https://github.com/advisories/GHSA-hj5c-mhh2-g7jq) (CVE-2026-35596) | MODERATE | Vikunja has Broken Access Control on Label Read via SQL Operator Precedence Bug | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-04-10 |
| [GHSA-2vq4-854f-5c72](https://github.com/advisories/GHSA-2vq4-854f-5c72) (CVE-2026-35595) | HIGH | Vikunja vulnerable to Privilege Escalation via Project Reparenting | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-04-10 |
| [GHSA-96q5-xm3p-7m84](https://github.com/advisories/GHSA-96q5-xm3p-7m84) (CVE-2026-35594) | MODERATE | Vikunja: Link Share JWT tokens remain valid for 72 hours after share deletion or permission downgrade | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-04-10 |
| [GHSA-8jvc-mcx6-r4cg](https://github.com/advisories/GHSA-8jvc-mcx6-r4cg) (CVE-2026-34727) | HIGH | Vikunja has TOTP Two-Factor Authentication Bypass via OIDC Login Path | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-04-10 |
| [GHSA-2pv8-4c52-mf8j](https://github.com/advisories/GHSA-2pv8-4c52-mf8j) | CRITICAL | Vikunja: Unauthenticated Instance-Wide Data Breach via Link Share Hash Disclosure Chained with Cross-Project Attachment IDOR | introduced 0, fixed 2.2.1 | 2.2.1 | 2026-03-26 |
| [GHSA-f95f-77jx-fcjc](https://github.com/advisories/GHSA-f95f-77jx-fcjc) (CVE-2026-33700) | MODERATE | Vikunja has a Link Share Delete IDOR — Missing Project Ownership Check Allows Cross-Project Link Share Deletion | introduced 0, fixed 2.2.1 | 2.2.1 | 2026-03-25 |
| [GHSA-8hp8-9fhr-pfm9](https://github.com/advisories/GHSA-8hp8-9fhr-pfm9) (CVE-2026-33680) | HIGH | Vikjuna: Link Share Hash Disclosure via ReadAll Endpoint Enables Permission Escalation | introduced 0, fixed 2.2.2 | 2.2.2 | 2026-03-25 |
| [GHSA-g9xj-752q-xh63](https://github.com/advisories/GHSA-g9xj-752q-xh63) (CVE-2026-33679) | MODERATE | Vikjuna Bypasses Webhook SSRF Protections During OpenID Connect Avatar Download | introduced 0, fixed 2.2.1 | 2.2.1 | 2026-03-25 |
| [GHSA-jfmm-mjcp-8wq2](https://github.com/advisories/GHSA-jfmm-mjcp-8wq2) (CVE-2026-33678) | HIGH | Vikjuna: IDOR in Task Attachment ReadOne Allows Cross-Project File Access and Deletion | introduced 0, fixed 2.2.1 | 2.2.1 | 2026-03-25 |
| [GHSA-7c2g-p23p-4jg3](https://github.com/advisories/GHSA-7c2g-p23p-4jg3) (CVE-2026-33677) | MODERATE | Vikjuna: Webhook BasicAuth Credentials Exposed to Read-Only Project Collaborators via API | introduced 0, fixed 2.2.1 | 2.2.1 | 2026-03-25 |
| [GHSA-8cmm-j6c4-rr8v](https://github.com/advisories/GHSA-8cmm-j6c4-rr8v) (CVE-2026-33676) | MODERATE | Vikunja has Cross-Project Information Disclosure via Task Relations — Missing Authorization Check on Related Task Read | introduced 0, fixed 2.2.1 | 2.2.1 | 2026-03-25 |
| [GHSA-g66v-54v9-52pr](https://github.com/advisories/GHSA-g66v-54v9-52pr) (CVE-2026-33675) | MODERATE | Vikunja has SSRF via Todoist/Trello Migration File Attachment URLs that Allows Reading Internal Network Resources | introduced 0, fixed 2.2.1 | 2.2.1 | 2026-03-25 |
| [GHSA-94xm-jj8x-3cr4](https://github.com/advisories/GHSA-94xm-jj8x-3cr4) (CVE-2026-33668) | HIGH | Vikunja Allows Disabled/Locked User Accounts to Authenticate via API Tokens, CalDAV, and OpenID Connect | introduced 0.18.0, fixed 2.2.1 | 2.2.1 | 2026-03-25 |
| [GHSA-wc83-79hj-hpmq](https://github.com/advisories/GHSA-wc83-79hj-hpmq) (CVE-2026-33474) | MODERATE | Vikunja Affected by DoS via Image Preview Generation | introduced 1.0.0-rc0, fixed 2.2.0 | 2.2.0 | 2026-03-20 |
| [GHSA-p747-qc5p-773r](https://github.com/advisories/GHSA-p747-qc5p-773r) (CVE-2026-33473) | MODERATE | Vikunja has TOTP Reuse During Validity Window | introduced 0.13 |  | 2026-03-20 |
| [GHSA-vq4q-79hh-q767](https://github.com/advisories/GHSA-vq4q-79hh-q767) (CVE-2026-33316) | HIGH | Vikunja’s Improper Access Control Enables Bypass of Administrator-Imposed Account Disablement | introduced 0, last_affected 2.1.0 |  | 2026-03-20 |
| [GHSA-47cr-f226-r4pq](https://github.com/advisories/GHSA-47cr-f226-r4pq) (CVE-2026-33315) | MODERATE | Vikunja has a 2FA Bypass via Caldav Basic Auth | introduced 0, last_affected 2.1.0 |  | 2026-03-20 |
| [GHSA-mr3j-p26x-72x4](https://github.com/advisories/GHSA-mr3j-p26x-72x4) (CVE-2026-33313) | MODERATE | Vikunja has an IDOR in Task Comments Allows Reading Arbitrary Comments | introduced 0, last_affected 2.1.0 |  | 2026-03-20 |
| [GHSA-564f-wx8x-878h](https://github.com/advisories/GHSA-564f-wx8x-878h) (CVE-2026-33312) | MODERATE | Vikunja read-only users can delete project background images via broken object-level authorization | introduced 0.20.2, fixed 2.2.0 | 2.2.0 | 2026-03-20 |
| [GHSA-m547-hp4w-j6jx](https://github.com/advisories/GHSA-m547-hp4w-j6jx) (CVE-2026-29794) | MODERATE | Vikunja has a Rate-Limit Bypass for Unauthenticated Users via Spoofed Headers | introduced 0.8, fixed 2.2.0 | 2.2.0 | 2026-03-20 |
| [GHSA-rfjg-6m84-crj2](https://github.com/advisories/GHSA-rfjg-6m84-crj2) (CVE-2026-28268) | CRITICAL | Vikunja Vulnerable to Account Takeover via Password Reset Token Reuse | introduced 0, last_affected 0.24.6 |  | 2026-02-28 |
| [GHSA-42wg-38gx-85rh](https://github.com/advisories/GHSA-42wg-38gx-85rh) (CVE-2026-27819) | HIGH | Vikunja has Path Traversal in CLI Restore | introduced 0, last_affected 0.24.6 |  | 2026-02-26 |
| [GHSA-7jp5-298q-jg98](https://github.com/advisories/GHSA-7jp5-298q-jg98) (CVE-2026-27616) | HIGH | Vikunja: Stored XSS via Unsanitized SVG Attachment Upload Leads to Token Exposure | introduced 0, last_affected 0.24.6 |  | 2026-02-25 |
| [GHSA-3ccg-x393-96v8](https://github.com/advisories/GHSA-3ccg-x393-96v8) (CVE-2026-27575) | CRITICAL | Vijkunja has Weak Password Policy Combined with Persistent Sessions After Password Change | introduced 0, last_affected 0.24.6 |  | 2026-02-25 |
| [GHSA-4qgr-4h56-8895](https://github.com/advisories/GHSA-4qgr-4h56-8895) (CVE-2026-27116) | MODERATE | Vikunja has Reflected HTML Injection via filter Parameter in its Projects Module | introduced 0, last_affected 0.24.6 |  | 2026-02-25 |
| [GHSA-m4g2-2q66-vc9v](https://github.com/advisories/GHSA-m4g2-2q66-vc9v) (CVE-2026-25935) | HIGH | Vikunja Vulnerable to XSS Via Task Preview | introduced 0, last_affected 0.24.6 |  | 2026-02-11 |
