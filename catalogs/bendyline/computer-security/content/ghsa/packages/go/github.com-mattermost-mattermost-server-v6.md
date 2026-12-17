---
id: "ghsa-package-go-github.com-mattermost-mattermost-server-v6"
title: "github.com/mattermost/mattermost-server/v6"
aliases:
  - "Go/github.com/mattermost/mattermost-server/v6"
  - "github.com/mattermost/mattermost-server/v6 (Go)"
  - "pkg:golang/github.com/mattermost/mattermost-server/v6"
  - "mattermost-server"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/mattermost/mattermost-server/v6"
  advisories: 69
  moderate: 53
  low: 10
  high: 6
  latest: "2025-11-14"
---

# github.com/mattermost/mattermost-server/v6

Security advisories reviewed by GitHub for the Go package github.com/mattermost/mattermost-server/v6: 69 advisories (6 high, 53 moderate, 10 low), most recently published 2025-11-14. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fmattermost%2Fmattermost-server%2Fv6>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-j6gg-r5jc-47cm](https://github.com/advisories/GHSA-j6gg-r5jc-47cm) (CVE-2025-11776) | MODERATE | Mattermost fails to properly restrict access to archived channel search API | introduced 0, fixed 5.3.2-0.20250815165020-c8d66301415d | 5.3.2-0.20250815165020-c8d66301415d | 2025-11-14 |
| [GHSA-mqcj-8c2g-h97q](https://github.com/advisories/GHSA-mqcj-8c2g-h97q) (CVE-2025-11777) | LOW | Mattermost Incorrect Authorization vulnerability | introduced 0, fixed 5.3.2-0.20250905150616-ba86dfc5876b | 5.3.2-0.20250905150616-ba86dfc5876b | 2025-11-13 |
| [GHSA-h469-4fcf-p23h](https://github.com/advisories/GHSA-h469-4fcf-p23h) (CVE-2025-8402) | MODERATE | Mattermost has Potential Server Crash due to Unvalidated Import Data | introduced 0, last_affected 6.7.2 |  | 2025-08-21 |
| [GHSA-x67c-v8jr-p29r](https://github.com/advisories/GHSA-x67c-v8jr-p29r) (CVE-2025-8023) | MODERATE | Mattermost Fails to Sanitize Path Traversal Sequences | introduced 0, last_affected 6.7.2 |  | 2025-08-21 |
| [GHSA-4276-cm8c-788h](https://github.com/advisories/GHSA-4276-cm8c-788h) (CVE-2025-53971) | LOW | Mattermost Fails to Properly Validate Team Role Modification | introduced 0, last_affected 6.7.2 |  | 2025-08-21 |
| [GHSA-gq3r-5833-5532](https://github.com/advisories/GHSA-gq3r-5833-5532) (CVE-2025-36530) | MODERATE | Mattermost Fails to Validate File Paths | introduced 0, last_affected 6.7.2 |  | 2025-08-21 |
| [GHSA-q453-638c-h4mr](https://github.com/advisories/GHSA-q453-638c-h4mr) (CVE-2025-49222) | MODERATE | Mattermost Fails to Validate Remote Cluster Upload Sessions | introduced 0, last_affected 5.7.2 |  | 2025-08-21 |
| [GHSA-qj47-w9f2-qg44](https://github.com/advisories/GHSA-qj47-w9f2-qg44) (CVE-2025-47870) | MODERATE | Mattermost Does Not Sanitize the Team Invite ID | introduced 0, last_affected 6.7.2 |  | 2025-08-21 |
| [GHSA-vvpg-55p7-5h8w](https://github.com/advisories/GHSA-vvpg-55p7-5h8w) (CVE-2024-39837) | LOW | Mattermost did not properly restrict channel creation | introduced 0, fixed 6.0.0-20240626164322-c758cecaf30c | 6.0.0-20240626164322-c758cecaf30c | 2024-08-01 |
| [GHSA-qqc8-rv37-79q5](https://github.com/advisories/GHSA-qqc8-rv37-79q5) (CVE-2024-28053) | LOW | Mattermost Server Resource Exhaustion | introduced 0, fixed 0.0.0-20240209181221-674f549daf0e | 0.0.0-20240209181221-674f549daf0e | 2024-03-15 |
| [GHSA-q7rx-w656-fwmv](https://github.com/advisories/GHSA-q7rx-w656-fwmv) (CVE-2023-48732) | MODERATE | Mattermost notified all users in the channel when using WebSockets to respond individually | introduced 0, fixed 8.1.7 | 8.1.7 | 2024-01-02 |
| [GHSA-w88v-pjr8-cmv2](https://github.com/advisories/GHSA-w88v-pjr8-cmv2) (CVE-2023-47858) | MODERATE | Mattermost viewing archived public channels permissions vulnerability | introduced 0, fixed 7.8.10 | 7.8.10 | 2024-01-02 |
| [GHSA-63cv-4pc2-4fcf](https://github.com/advisories/GHSA-63cv-4pc2-4fcf) (CVE-2023-6459) | MODERATE | Mattermost Exposure of Sensitive Information to an Unauthorized Actor vulnerability | introduced 0, fixed 7.8.14 | 7.8.14 | 2023-12-06 |
| [GHSA-7664-hcp7-f497](https://github.com/advisories/GHSA-7664-hcp7-f497) (CVE-2023-6458) | HIGH | Mattermost Injection vulnerability | introduced 0, fixed 7.8.14 | 7.8.14 | 2023-12-06 |
| [GHSA-3487-3j7c-7gwj](https://github.com/advisories/GHSA-3487-3j7c-7gwj) (CVE-2023-48369) | MODERATE | Mattermost Uncontrolled Resource Consumption vulnerability | introduced 0, fixed 7.8.13 | 7.8.13 | 2023-11-27 |
| [GHSA-85jj-c9jr-9jhx](https://github.com/advisories/GHSA-85jj-c9jr-9jhx) (CVE-2023-6202) | MODERATE | Mattermost Improper Access Control vulnerability | introduced 0, fixed 7.8.13 | 7.8.13 | 2023-11-27 |
| [GHSA-4ghx-8jw8-p76q](https://github.com/advisories/GHSA-4ghx-8jw8-p76q) (CVE-2023-47168) | MODERATE | Mattermost Open Redirect vulnerability | introduced 0, fixed 7.8.13 | 7.8.13 | 2023-11-27 |
| [GHSA-c37r-v8jx-7cv2](https://github.com/advisories/GHSA-c37r-v8jx-7cv2) (CVE-2023-40703) | MODERATE | Mattermost Uncontrolled Resource Consumption vulnerability | introduced 0, fixed 7.8.13 | 7.8.13 | 2023-11-27 |
| [GHSA-j4c3-3h73-74m9](https://github.com/advisories/GHSA-j4c3-3h73-74m9) (CVE-2023-48268) | MODERATE | Mattermost Uncontrolled Resource Consumption vulnerability | introduced 0, fixed 7.8.13 | 7.8.13 | 2023-11-27 |
| [GHSA-jcgv-3pfq-j4hr](https://github.com/advisories/GHSA-jcgv-3pfq-j4hr) (CVE-2023-35075) | LOW | Mattermost Injection vulnerability | introduced 0, fixed 7.8.13 | 7.8.13 | 2023-11-27 |
| [GHSA-jj46-9cgh-qmfx](https://github.com/advisories/GHSA-jj46-9cgh-qmfx) (CVE-2023-47865) | MODERATE | Mattermost Improper Access Control vulnerability | introduced 0, fixed 7.8.13 | 7.8.13 | 2023-11-27 |
| [GHSA-jjr7-372r-cx7x](https://github.com/advisories/GHSA-jjr7-372r-cx7x) (CVE-2023-43754) | MODERATE | Mattermost Exposure of Sensitive Information to an Unauthorized Actor vulnerability | introduced 0, fixed 7.8.13 | 7.8.13 | 2023-11-27 |
| [GHSA-p5pr-vm3j-jxxf](https://github.com/advisories/GHSA-p5pr-vm3j-jxxf) (CVE-2023-45223) | MODERATE | Mattermost Exposure of Sensitive Information to an Unauthorized Actor vulnerability | introduced 0, fixed 7.8.13 | 7.8.13 | 2023-11-27 |
| [GHSA-r67m-mf7v-qp7j](https://github.com/advisories/GHSA-r67m-mf7v-qp7j) (CVE-2023-5968) | MODERATE | Mattermost password hash disclosure vulnerability | introduced 5.4.0-rc1, fixed 7.8.12 | 7.8.12 | 2023-11-06 |
| [GHSA-r67m-mf7v-qp7j](https://github.com/advisories/GHSA-r67m-mf7v-qp7j) (CVE-2023-5968) | MODERATE | Mattermost password hash disclosure vulnerability | introduced 0, fixed 5.3.2-0.20230825233148-f787fd63368a | 5.3.2-0.20230825233148-f787fd63368a | 2023-11-06 |
| [GHSA-w496-f5qq-m58j](https://github.com/advisories/GHSA-w496-f5qq-m58j) (CVE-2023-5969) | MODERATE | Mattermost vulnerable to excessive memory consumption | introduced 0, fixed 7.8.12 | 7.8.12 | 2023-11-06 |
| [GHSA-xvq6-h898-wcj8](https://github.com/advisories/GHSA-xvq6-h898-wcj8) (CVE-2023-5967) | MODERATE | Mattermost denial of service vulnerability | introduced 0, fixed 7.8.12 | 7.8.12 | 2023-11-06 |
| [GHSA-33r7-wjfc-7w98](https://github.com/advisories/GHSA-33r7-wjfc-7w98) (CVE-2023-5196) | MODERATE | Mattermost Uncontrolled Resource Consumption vulnerability | introduced 0, fixed 7.8.10 | 7.8.10 | 2023-09-29 |
| [GHSA-9hwp-cj7m-wjw4](https://github.com/advisories/GHSA-9hwp-cj7m-wjw4) (CVE-2023-5195) | MODERATE | Mattermost Incorrect Authorization vulnerability | introduced 0, fixed 7.8.10 | 7.8.10 | 2023-09-29 |
| [GHSA-h69v-mvh9-hfrq](https://github.com/advisories/GHSA-h69v-mvh9-hfrq) (CVE-2023-5194) | MODERATE | Mattermost Incorrect Authorization vulnerability | introduced 0, fixed 7.8.10 | 7.8.10 | 2023-09-29 |
| [GHSA-h8wh-f7gw-fwpr](https://github.com/advisories/GHSA-h8wh-f7gw-fwpr) (CVE-2023-5193) | LOW | Mattermost Incorrect Authorization vulnerability | introduced 0, fixed 7.8.10 | 7.8.10 | 2023-09-29 |
| [GHSA-rp65-jpc7-8h8p](https://github.com/advisories/GHSA-rp65-jpc7-8h8p) (CVE-2023-5159) | LOW | Mattermost Incorrect Authorization vulnerability | introduced 0, fixed 7.8.10 | 7.8.10 | 2023-09-29 |
| [GHSA-6xjj-v76v-fwpj](https://github.com/advisories/GHSA-6xjj-v76v-fwpj) (CVE-2023-4107) | MODERATE | Mattermost does not validate requesting user permissions before updating admin details | introduced 0, fixed 7.8.8 | 7.8.8 | 2023-08-11 |
| [GHSA-6xjj-v76v-fwpj](https://github.com/advisories/GHSA-6xjj-v76v-fwpj) (CVE-2023-4107) | MODERATE | Mattermost does not validate requesting user permissions before updating admin details | introduced 7.9.0, fixed 7.9.6 | 7.9.6 | 2023-08-11 |
| [GHSA-6xjj-v76v-fwpj](https://github.com/advisories/GHSA-6xjj-v76v-fwpj) (CVE-2023-4107) | MODERATE | Mattermost does not validate requesting user permissions before updating admin details | introduced 7.10.0, fixed 7.10.4 | 7.10.4 | 2023-08-11 |
| [GHSA-9rww-66w7-7vjx](https://github.com/advisories/GHSA-9rww-66w7-7vjx) (CVE-2023-4108) | MODERATE | Mattermost fails to sanitize post metadata | introduced 0, fixed 7.8.8 | 7.8.8 | 2023-08-11 |
| [GHSA-9rww-66w7-7vjx](https://github.com/advisories/GHSA-9rww-66w7-7vjx) (CVE-2023-4108) | MODERATE | Mattermost fails to sanitize post metadata | introduced 7.9.0, fixed 7.9.6 | 7.9.6 | 2023-08-11 |
| [GHSA-9rww-66w7-7vjx](https://github.com/advisories/GHSA-9rww-66w7-7vjx) (CVE-2023-4108) | MODERATE | Mattermost fails to sanitize post metadata | introduced 7.10.0, fixed 7.10.4 | 7.10.4 | 2023-08-11 |
| [GHSA-g3v6-r8p9-wxg9](https://github.com/advisories/GHSA-g3v6-r8p9-wxg9) (CVE-2023-4105) | LOW | Mattermost fails to correctly delete attachments | introduced 7.9.0, fixed 7.9.6 | 7.9.6 | 2023-08-11 |
| [GHSA-g3v6-r8p9-wxg9](https://github.com/advisories/GHSA-g3v6-r8p9-wxg9) (CVE-2023-4105) | LOW | Mattermost fails to correctly delete attachments | introduced 7.10.0, fixed 7.10.4 | 7.10.4 | 2023-08-11 |
| [GHSA-g3v6-r8p9-wxg9](https://github.com/advisories/GHSA-g3v6-r8p9-wxg9) (CVE-2023-4105) | LOW | Mattermost fails to correctly delete attachments | introduced 0, fixed 7.8.8 | 7.8.8 | 2023-08-11 |
| [GHSA-p267-jjfq-pphf](https://github.com/advisories/GHSA-p267-jjfq-pphf) (CVE-2023-4106) | MODERATE | Mattermost fails to check if user is a guest before performing actions on public playbooks | introduced 7.9.0, fixed 7.9.6 | 7.9.6 | 2023-08-11 |
| [GHSA-p267-jjfq-pphf](https://github.com/advisories/GHSA-p267-jjfq-pphf) (CVE-2023-4106) | MODERATE | Mattermost fails to check if user is a guest before performing actions on public playbooks | introduced 7.10.0, fixed 7.10.4 | 7.10.4 | 2023-08-11 |
| [GHSA-p267-jjfq-pphf](https://github.com/advisories/GHSA-p267-jjfq-pphf) (CVE-2023-4106) | MODERATE | Mattermost fails to check if user is a guest before performing actions on public playbooks | introduced 0, fixed 7.8.8 | 7.8.8 | 2023-08-11 |
| [GHSA-455c-vqrf-mghr](https://github.com/advisories/GHSA-455c-vqrf-mghr) (CVE-2023-2783) | MODERATE | Mattermost Server Missing Authorization vulnerability | introduced 7.10.0, fixed 7.10.1; versions 7.10.0 | 7.10.1 | 2023-06-16 |
| [GHSA-455c-vqrf-mghr](https://github.com/advisories/GHSA-455c-vqrf-mghr) (CVE-2023-2783) | MODERATE | Mattermost Server Missing Authorization vulnerability | introduced 7.9.0, fixed 7.9.4 | 7.9.4 | 2023-06-16 |
| [GHSA-455c-vqrf-mghr](https://github.com/advisories/GHSA-455c-vqrf-mghr) (CVE-2023-2783) | MODERATE | Mattermost Server Missing Authorization vulnerability | introduced 6.0.0, fixed 7.8.5 | 7.8.5 | 2023-06-16 |
| [GHSA-455c-vqrf-mghr](https://github.com/advisories/GHSA-455c-vqrf-mghr) (CVE-2023-2783) | MODERATE | Mattermost Server Missing Authorization vulnerability | introduced 0, fixed 6.0.0-20230511130429-1629a6ca7fed | 6.0.0-20230511130429-1629a6ca7fed | 2023-06-16 |
| [GHSA-7g2v-2frm-rg94](https://github.com/advisories/GHSA-7g2v-2frm-rg94) (CVE-2023-2515) | HIGH | Mattermost Incorrect Authorization vulnerability | introduced 0, fixed 7.1.8 | 7.1.8 | 2023-05-12 |
| [GHSA-7g2v-2frm-rg94](https://github.com/advisories/GHSA-7g2v-2frm-rg94) (CVE-2023-2515) | HIGH | Mattermost Incorrect Authorization vulnerability | introduced 7.2.0, fixed 7.7.4 | 7.7.4 | 2023-05-12 |
| [GHSA-7g2v-2frm-rg94](https://github.com/advisories/GHSA-7g2v-2frm-rg94) (CVE-2023-2515) | HIGH | Mattermost Incorrect Authorization vulnerability | introduced 7.8.0, fixed 7.8.3 | 7.8.3 | 2023-05-12 |
| [GHSA-7g2v-2frm-rg94](https://github.com/advisories/GHSA-7g2v-2frm-rg94) (CVE-2023-2515) | HIGH | Mattermost Incorrect Authorization vulnerability | introduced 7.9.0, fixed 7.9.2 | 7.9.2 | 2023-05-12 |
| [GHSA-3wq5-3f56-v5xc](https://github.com/advisories/GHSA-3wq5-3f56-v5xc) (CVE-2023-1777) | MODERATE | Mattermost vulnerable to information disclosure | introduced 6.3.0, fixed 7.1.6 | 7.1.6 | 2023-03-31 |
| [GHSA-3wq5-3f56-v5xc](https://github.com/advisories/GHSA-3wq5-3f56-v5xc) (CVE-2023-1777) | MODERATE | Mattermost vulnerable to information disclosure | introduced 6.0.0-20211025164829-f7a8147b825c, fixed 6.0.0-20230301145909-10be118d99a5 | 6.0.0-20230301145909-10be118d99a5 | 2023-03-31 |
| [GHSA-63f2-6959-2pxj](https://github.com/advisories/GHSA-63f2-6959-2pxj) (CVE-2023-1776) | MODERATE | Mattermost vulnerable to cross-site scripting (XSS) | introduced 6.0.0, fixed 7.1.6 | 7.1.6 | 2023-03-31 |
| [GHSA-63f2-6959-2pxj](https://github.com/advisories/GHSA-63f2-6959-2pxj) (CVE-2023-1776) | MODERATE | Mattermost vulnerable to cross-site scripting (XSS) | introduced 3.3.0, fixed 7.1.6 | 7.1.6 | 2023-03-31 |
| [GHSA-8jhh-3jf2-pfwr](https://github.com/advisories/GHSA-8jhh-3jf2-pfwr) (CVE-2023-1775) | MODERATE | Mattermost vulnerable to information disclosure | introduced 6.0.0, fixed 7.1.6 | 7.1.6 | 2023-03-31 |
| [GHSA-9hj7-v56g-rhf6](https://github.com/advisories/GHSA-9hj7-v56g-rhf6) (CVE-2023-1774) | MODERATE | Mattermost fails to properly authentication inviter's permissions to private channel | introduced 6.0.0, fixed 7.1.6 | 7.1.6 | 2023-03-31 |
| [GHSA-m7w4-q5vg-5xfp](https://github.com/advisories/GHSA-m7w4-q5vg-5xfp) (CVE-2022-3257) | MODERATE | Mattermost subject to Denial of Service via upload of special GIF | introduced 7.1.0, fixed 7.2.0 | 7.2.0 | 2022-09-25 |
| [GHSA-7ggc-5r84-xf54](https://github.com/advisories/GHSA-7ggc-5r84-xf54) (CVE-2022-2401) | MODERATE | Mattermost users could access some sensitive information via API call | introduced 0, fixed 6.3.9 | 6.3.9 | 2022-07-15 |
| [GHSA-7ggc-5r84-xf54](https://github.com/advisories/GHSA-7ggc-5r84-xf54) (CVE-2022-2401) | MODERATE | Mattermost users could access some sensitive information via API call | introduced 6.4.0, fixed 6.5.2 | 6.5.2 | 2022-07-15 |
| [GHSA-7ggc-5r84-xf54](https://github.com/advisories/GHSA-7ggc-5r84-xf54) (CVE-2022-2401) | MODERATE | Mattermost users could access some sensitive information via API call | introduced 6.6.0, fixed 6.6.2 | 6.6.2 | 2022-07-15 |
| [GHSA-7ggc-5r84-xf54](https://github.com/advisories/GHSA-7ggc-5r84-xf54) (CVE-2022-2401) | MODERATE | Mattermost users could access some sensitive information via API call | introduced 6.7.0, fixed 6.7.1; versions 6.7.0 | 6.7.1 | 2022-07-15 |
| [GHSA-32rp-q37p-jg6w](https://github.com/advisories/GHSA-32rp-q37p-jg6w) (CVE-2022-1384) | HIGH | Insecure plugin handling in Mattermost | introduced 6.4.0, fixed 6.5.0 | 6.5.0 | 2022-04-20 |
| [GHSA-fxwj-v664-wv5g](https://github.com/advisories/GHSA-fxwj-v664-wv5g) (CVE-2022-1385) | MODERATE | Improper Control of a Resource Through its Lifetime in Mattermost | introduced 0, fixed 6.5.0 | 6.5.0 | 2022-04-20 |
| [GHSA-f37q-q7p2-ccfc](https://github.com/advisories/GHSA-f37q-q7p2-ccfc) (CVE-2022-1337) | MODERATE | Resource exhaustion in Mattermost | introduced 0, fixed 6.4.2 | 6.4.2 | 2022-04-14 |
| [GHSA-qggc-pj29-j27m](https://github.com/advisories/GHSA-qggc-pj29-j27m) (CVE-2022-1332) | MODERATE | Improper Privilege Management in Mattermost | introduced 6.4.0, fixed 6.4.2 | 6.4.2 | 2022-04-14 |
| [GHSA-qggc-pj29-j27m](https://github.com/advisories/GHSA-qggc-pj29-j27m) (CVE-2022-1332) | MODERATE | Improper Privilege Management in Mattermost | introduced 6.3.0, fixed 6.3.5 | 6.3.5 | 2022-04-14 |
| [GHSA-qggc-pj29-j27m](https://github.com/advisories/GHSA-qggc-pj29-j27m) (CVE-2022-1332) | MODERATE | Improper Privilege Management in Mattermost | introduced 6.0.0, fixed 6.2.5 | 6.2.5 | 2022-04-14 |
