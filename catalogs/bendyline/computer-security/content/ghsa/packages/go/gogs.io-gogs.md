---
id: "ghsa-package-go-gogs.io-gogs"
title: "gogs.io/gogs"
aliases:
  - "Go/gogs.io/gogs"
  - "gogs.io/gogs (Go)"
  - "pkg:golang/gogs.io/gogs"
  - "gogs"
ghsaPackage:
  ecosystem: "Go"
  name: "gogs.io/gogs"
  advisories: 79
  critical: 17
  moderate: 28
  high: 32
  low: 2
  latest: "2026-12-08"
---

# gogs.io/gogs

Security advisories reviewed by GitHub for the Go package gogs.io/gogs: 79 advisories (17 critical, 32 high, 28 moderate, 2 low), most recently published 2026-12-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=gogs.io%2Fgogs>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2grc-qr7q-6m36](../../2026/12/GHSA-2grc-qr7q-6m36.md) (CVE-2026-82401) | CRITICAL | Gogs: Arbitrary file write via git diff --output argument injection in DiffBinary | introduced 0, fixed 0.14.4 | 0.14.4 | 2026-12-08 |
| [GHSA-mxrh-2rxr-6mqc](https://github.com/advisories/GHSA-mxrh-2rxr-6mqc) (CVE-2026-84362) | MODERATE | Gogs repository API revision argument injection exposes internal details to logs | introduced 0, fixed 0.14.4 | 0.14.4 | 2026-12-08 |
| [GHSA-3w28-36p9-w929](https://github.com/advisories/GHSA-3w28-36p9-w929) (CVE-2026-52816) | MODERATE | Gogs's Unauthenticated Jupyter Notebook (ipynb) Sanitizer allows arbitrary data: URIs leading to XSS | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-744x-3838-5r56](https://github.com/advisories/GHSA-744x-3838-5r56) (CVE-2026-52815) | MODERATE | Gogs Vulnerable to Unauthenticated Organization Teams Information Disclosure via API | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-xp79-5mx3-jx52](https://github.com/advisories/GHSA-xp79-5mx3-jx52) (CVE-2026-52814) | MODERATE | Gogs has Unauthenticated Asymmetric Denial of Service (DoS) via SSH Handshake Stall (File Descriptor Exhaustion) | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-c39w-43gm-34h5](https://github.com/advisories/GHSA-c39w-43gm-34h5) (CVE-2026-52813) | CRITICAL | Gogs has Path Traversal in organization name that results in RCE through Git hooks | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-6p9m-q3jp-47h4](https://github.com/advisories/GHSA-6p9m-q3jp-47h4) (CVE-2026-52812) | HIGH | Gogs: LFS dedupe path leaks private repo content across tenants | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-89mr-xqfv-758m](https://github.com/advisories/GHSA-89mr-xqfv-758m) (CVE-2026-52811) | CRITICAL | Gogs: UploadRepoFiles writes outside repo working tree via committed parent sym | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-wmfg-5p4h-5fw3](https://github.com/advisories/GHSA-wmfg-5p4h-5fw3) (CVE-2026-52810) | HIGH | Gogs allows users to write to readonly repositories using receive-pack + service=git-upload-pack confusion | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-5c3f-6486-3g7g](https://github.com/advisories/GHSA-5c3f-6486-3g7g) (CVE-2026-52809) | MODERATE | Gogs's password-reset tokens use account-activation lifetime, ignoring RESET_PASSWORD_CODE_LIVES | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-268j-37xf-pp52](https://github.com/advisories/GHSA-268j-37xf-pp52) (CVE-2026-52808) | HIGH | Gogs's write-level collaborators can mutate admin-only repository settings via API | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-vcm5-gvmp-78mp](https://github.com/advisories/GHSA-vcm5-gvmp-78mp) (CVE-2026-52807) | MODERATE | Gogs has DOM-based XSS via Milestone Name on New Issue Page | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-qf6p-p7ww-cwr9](https://github.com/advisories/GHSA-qf6p-p7ww-cwr9) (CVE-2026-52806) | CRITICAL | Gogs vulnerable to RCE via git rebase --exec argument injection in pull request merge | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-g2f5-gjr4-qjvm](https://github.com/advisories/GHSA-g2f5-gjr4-qjvm) (CVE-2026-52805) | HIGH | Gogs has a Migration Redirect Bypass that Leads to Internal Repository Theft | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-4565-r4x7-hg8j](https://github.com/advisories/GHSA-4565-r4x7-hg8j) (CVE-2026-52804) | MODERATE | Gogs Vulnerable to Privilege Escalation via Collaboration Access Mode Validation | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-xxhq-69mf-w8cr](https://github.com/advisories/GHSA-xxhq-69mf-w8cr) (CVE-2026-52802) | MODERATE | Gogs has an Open Redirect via redirect_to | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-wv27-2vqp-j7g5](https://github.com/advisories/GHSA-wv27-2vqp-j7g5) (CVE-2026-52801) | HIGH | Gogs has the ability to import local repositories via Mirror Settings | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-pwx3-qcgw-vh7h](https://github.com/advisories/GHSA-pwx3-qcgw-vh7h) (CVE-2026-52800) | HIGH | Gogs Vulnerable to CSRF Leading to Organization Owner Takeover | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-23 |
| [GHSA-p9f5-h3rx-j5qw](https://github.com/advisories/GHSA-p9f5-h3rx-j5qw) (CVE-2026-52799) | HIGH | Gogs Missing Authorization in Attachment Download | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-22 |
| [GHSA-jq8v-rmf6-65jw](https://github.com/advisories/GHSA-jq8v-rmf6-65jw) (CVE-2026-52798) | HIGH | Gogs has Stored XSS in \`.ipynb\` Preview | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-22 |
| [GHSA-4j89-2c4f-44c6](https://github.com/advisories/GHSA-4j89-2c4f-44c6) (CVE-2026-52796) | LOW | Gogs has DoS in rendering issue index pattern | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-22 |
| [GHSA-c4v7-xg93-qf8g](https://github.com/advisories/GHSA-c4v7-xg93-qf8g) (CVE-2026-47267) | HIGH | Gogs has SSRF in webhook deliveries | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-22 |
| [GHSA-w6j9-vw59-27wv](https://github.com/advisories/GHSA-w6j9-vw59-27wv) (CVE-2026-25119) | HIGH | Gogs has an Authentication Bypass via Unvalidated Reverse Proxy Headers | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-22 |
| [GHSA-3qq3-668m-v9mj](https://github.com/advisories/GHSA-3qq3-668m-v9mj) (CVE-2025-64719) | MODERATE | Gogs has a Denial of Service in repository/wiki file listing web pages | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-22 |
| [GHSA-6vxv-wg6j-5qwp](https://github.com/advisories/GHSA-6vxv-wg6j-5qwp) | HIGH | Gogs: XSS in .ipynb files renderer due to outdated notebookjs | introduced 0, fixed 0.14.3 | 0.14.3 | 2026-06-19 |
| [GHSA-pm6v-2h4w-4rp2](https://github.com/advisories/GHSA-pm6v-2h4w-4rp2) (CVE-2026-52797) | HIGH | Gogs: Overwriting critical files results in a denial of service | introduced 0, fixed 0.14.0 | 0.14.0 | 2026-06-16 |
| [GHSA-vgjm-2cpf-4g7c](https://github.com/advisories/GHSA-vgjm-2cpf-4g7c) (CVE-2026-26276) | HIGH | Gogs: DOM-based XSS via milestone selection | introduced 0, last_affected 0.13.3 |  | 2026-03-05 |
| [GHSA-x9p5-w45c-7ffc](https://github.com/advisories/GHSA-x9p5-w45c-7ffc) (CVE-2026-26196) | MODERATE | Gogs: Access tokens get exposed through URL params in API requests | introduced 0, last_affected 0.13.3 |  | 2026-03-05 |
| [GHSA-vgvf-m4fw-938j](https://github.com/advisories/GHSA-vgvf-m4fw-938j) (CVE-2026-26195) | MODERATE | Gogs: Stored XSS in branch and wiki views through author and committer names | introduced 0, last_affected 0.13.3 |  | 2026-03-05 |
| [GHSA-v9vm-r24h-6rqm](https://github.com/advisories/GHSA-v9vm-r24h-6rqm) (CVE-2026-26194) | HIGH | Gogs: Release tag option injection in release deletion | introduced 0, fixed 0.14.2 | 0.14.2 | 2026-03-05 |
| [GHSA-xrcr-gmf5-2r8j](https://github.com/advisories/GHSA-xrcr-gmf5-2r8j) (CVE-2026-26022) | HIGH | Gogs: Stored XSS via data URI in issue comments | introduced 0, fixed 0.14.2 | 0.14.2 | 2026-03-05 |
| [GHSA-cj4v-437j-jq4c](https://github.com/advisories/GHSA-cj4v-437j-jq4c) (CVE-2026-25921) | CRITICAL | Gogs: Cross-repository LFS object overwrite via missing content hash verification | introduced 0, fixed 0.14.2 | 0.14.2 | 2026-03-05 |
| [GHSA-fc3h-92p8-h36f](https://github.com/advisories/GHSA-fc3h-92p8-h36f) (CVE-2026-25242) | MODERATE | Unauthenticated File Upload in Gogs | introduced 0, fixed 0.14.1 | 0.14.1 | 2026-02-17 |
| [GHSA-2c6v-8r3v-gh6p](https://github.com/advisories/GHSA-2c6v-8r3v-gh6p) (CVE-2026-25232) | HIGH | Gogs has a Protected Branch Deletion Bypass in Web Interface | introduced 0, fixed 0.14.1 | 0.14.1 | 2026-02-17 |
| [GHSA-cv22-72px-f4gh](https://github.com/advisories/GHSA-cv22-72px-f4gh) (CVE-2026-25229) | MODERATE | Gogs has an Authorization Bypass Allows Cross-Repository Label Modification in Gogs | introduced 0, fixed 0.14.0 | 0.14.0 | 2026-02-17 |
| [GHSA-jj5m-h57j-5gv7](https://github.com/advisories/GHSA-jj5m-h57j-5gv7) (CVE-2026-25120) | MODERATE | Gogs Allows Cross-Repository Comment Deletion via DeleteComment | introduced 0, fixed 0.14.0 | 0.14.0 | 2026-02-17 |
| [GHSA-rjv5-9px2-fqw6](https://github.com/advisories/GHSA-rjv5-9px2-fqw6) (CVE-2025-65852) | MODERATE | Gogs has authorization bypass in repository deletion API | introduced 0, fixed 0.13.4 | 0.13.4 | 2026-02-06 |
| [GHSA-26gq-grmh-6xm6](https://github.com/advisories/GHSA-26gq-grmh-6xm6) | HIGH | Gogs vulnerable to Stored XSS via Mermaid diagrams | introduced 0, fixed 0.13.4 | 0.13.4 | 2026-02-06 |
| [GHSA-jp7c-wj6q-3qf2](https://github.com/advisories/GHSA-jp7c-wj6q-3qf2) (CVE-2026-24135) | HIGH | Gogs vulnerable to arbitrary file deletion via Path Traversal in wiki page update | introduced 0, fixed 0.13.4 | 0.13.4 | 2026-02-06 |
| [GHSA-mrph-w4hh-gx3g](https://github.com/advisories/GHSA-mrph-w4hh-gx3g) (CVE-2026-23633) | MODERATE | Gogs has arbitrary file read/write via Path Traversal in Git hook editing | introduced 0, fixed 0.13.4 | 0.13.4 | 2026-02-06 |
| [GHSA-5qhx-gwfj-6jqr](https://github.com/advisories/GHSA-5qhx-gwfj-6jqr) (CVE-2026-23632) | MODERATE | Gogs user can update repository content with read-only permission | introduced 0, fixed 0.13.4 | 0.13.4 | 2026-02-06 |
| [GHSA-cr88-6mqm-4g57](https://github.com/advisories/GHSA-cr88-6mqm-4g57) (CVE-2026-22592) | MODERATE | Gogs has a Denial of Service issue | introduced 0, fixed 0.13.4 | 0.13.4 | 2026-02-06 |
| [GHSA-p6x6-9mx6-26wj](https://github.com/advisories/GHSA-p6x6-9mx6-26wj) (CVE-2025-64175) | HIGH | Gogs Vulnerable to 2FA Bypass via Recovery Code | introduced 0.11.19, fixed 0.13.4 | 0.13.4 | 2026-02-06 |
| [GHSA-gg64-xxr9-qhjp](https://github.com/advisories/GHSA-gg64-xxr9-qhjp) (CVE-2025-64111) | CRITICAL | Gogs's update .git/config file allows remote command execution | introduced 0, fixed 0.13.4 | 0.13.4 | 2026-02-06 |
| [GHSA-mq8m-42gh-wq7r](https://github.com/advisories/GHSA-mq8m-42gh-wq7r) (CVE-2025-8110) (known exploited: [CVE-2025-8110](../../../kev/2026/CVE-2025-8110.md)) | HIGH | Gogs vulnerable to a bypass of CVE-2024-55947 | introduced 0, last_affected 0.13.3 |  | 2025-12-10 |
| [GHSA-xh32-cx6c-cp4v](https://github.com/advisories/GHSA-xh32-cx6c-cp4v) (CVE-2025-47943) | MODERATE | Gogs XSS allowed by stored call in PDF renderer | introduced 0, fixed 0.13.3-0.20250608224432-110117b2e5e5 | 0.13.3-0.20250608224432-110117b2e5e5 | 2025-06-26 |
| [GHSA-wj44-9vcg-wjq7](https://github.com/advisories/GHSA-wj44-9vcg-wjq7) (CVE-2024-56731) | CRITICAL | Gogs allows deletion of internal files which leads to remote command execution | introduced 0, fixed 0.13.3 | 0.13.3 | 2025-06-24 |
| [GHSA-vm62-9jw3-c8w3](https://github.com/advisories/GHSA-vm62-9jw3-c8w3) (CVE-2024-39930) | CRITICAL | Gogs has an argument Injection in the built-in SSH server | introduced 0, fixed 0.13.1 | 0.13.1 | 2024-12-23 |
| [GHSA-9pp6-wq8c-3w2c](https://github.com/advisories/GHSA-9pp6-wq8c-3w2c) (CVE-2024-39932) | CRITICAL | Gogs allows argument injection during the previewing of changes | introduced 0, fixed 0.13.1 | 0.13.1 | 2024-12-23 |
| [GHSA-ccqv-43vm-4f3w](https://github.com/advisories/GHSA-ccqv-43vm-4f3w) (CVE-2024-39931) | CRITICAL | Gogs allows deletion of internal files | introduced 0, fixed 0.13.1 | 0.13.1 | 2024-12-23 |
| [GHSA-m27m-h5gj-wwmg](https://github.com/advisories/GHSA-m27m-h5gj-wwmg) (CVE-2024-39933) | HIGH | Gogs allows argument Injection when tagging new releases | introduced 0, fixed 0.13.1 | 0.13.1 | 2024-12-23 |
| [GHSA-qf5v-rp47-55gg](https://github.com/advisories/GHSA-qf5v-rp47-55gg) (CVE-2024-55947) | HIGH | Path Traversal in file update API in gogs | introduced 0, fixed 0.13.1 | 0.13.1 | 2024-12-23 |
| [GHSA-r7j8-5h9c-f6fx](https://github.com/advisories/GHSA-r7j8-5h9c-f6fx) (CVE-2024-54148) | HIGH | Remote Command Execution in file editing in gogs | introduced 0, fixed 0.13.1 | 0.13.1 | 2024-12-23 |
| [GHSA-phm4-wf3h-pc3r](https://github.com/advisories/GHSA-phm4-wf3h-pc3r) (CVE-2024-44625) | HIGH | Remote Code Execution in Gogs | introduced 0, fixed 0.13.2 | 0.13.2 | 2024-11-15 |
| [GHSA-pfvh-p8qp-9ww9](https://github.com/advisories/GHSA-pfvh-p8qp-9ww9) (CVE-2022-2024) | CRITICAL | Gogs OS Command Injection vulnerability | introduced 0, fixed 0.12.11 | 0.12.11 | 2023-02-28 |
| [GHSA-mcjj-2fvq-mc3r](https://github.com/advisories/GHSA-mcjj-2fvq-mc3r) (CVE-2022-32174) | CRITICAL | Gogs vulnerable to Cross-site Scripting | introduced 0.6.5, last_affected 0.12.10 |  | 2022-10-11 |
| [GHSA-6vcc-v9vw-g2x5](https://github.com/advisories/GHSA-6vcc-v9vw-g2x5) (CVE-2022-1993) | HIGH | Path Traversal in Git HTTP endpoints in Gogs | introduced 0, fixed 0.12.9 | 0.12.9 | 2022-06-08 |
| [GHSA-67mx-jc2f-jgjm](https://github.com/advisories/GHSA-67mx-jc2f-jgjm) (CVE-2022-1986) | CRITICAL | OS Command Injection in file editor in Gogs | introduced 0, fixed 0.12.9 | 0.12.9 | 2022-06-08 |
| [GHSA-xq4v-vrp9-vcf2](https://github.com/advisories/GHSA-xq4v-vrp9-vcf2) (CVE-2022-31038) | MODERATE | Cross-site Scripting vulnerability in repository issue list in Gogs | introduced 0, fixed 0.12.9 | 0.12.9 | 2022-06-08 |
| [GHSA-994f-7g86-qr56](https://github.com/advisories/GHSA-994f-7g86-qr56) (CVE-2022-1992) | CRITICAL | Path Traversal in file editor on Windows in Gogs | introduced 0, fixed 0.12.9 | 0.12.9 | 2022-06-08 |
| [GHSA-w689-557m-2cvq](https://github.com/advisories/GHSA-w689-557m-2cvq) (CVE-2022-1285) | HIGH | Server-Side Request Forgery in gogs webhook | introduced 0, fixed 0.12.8 | 0.12.8 | 2022-06-03 |
| [GHSA-56j7-2pm8-rgmx](https://github.com/advisories/GHSA-56j7-2pm8-rgmx) (CVE-2021-32546) | CRITICAL | OS Command Injection in gogs | introduced 0, fixed 0.12.8 | 0.12.8 | 2022-06-02 |
| [GHSA-958j-443g-7mm7](https://github.com/advisories/GHSA-958j-443g-7mm7) (CVE-2022-1884) | CRITICAL | OS Command Injection in gogs | introduced 0, fixed 0.12.8 | 0.12.8 | 2022-06-02 |
| [GHSA-pj96-4jhv-v792](https://github.com/advisories/GHSA-pj96-4jhv-v792) | LOW | Cross site scripting via cookies in gogs | introduced 0, fixed 0.12.8 | 0.12.8 | 2022-06-02 |
| [GHSA-ff28-f46g-r9g8](https://github.com/advisories/GHSA-ff28-f46g-r9g8) (CVE-2022-1464) | MODERATE | Cross-site Scripting in Gogs | introduced 0, fixed 0.12.7 | 0.12.7 | 2022-05-24 |
| [GHSA-fg3x-rwq9-74cw](https://github.com/advisories/GHSA-fg3x-rwq9-74cw) (CVE-2018-15192) | HIGH | Gogs and Gitea SSRF Vulnerability | introduced 0, fixed 0.12.0 | 0.12.0 | 2022-05-14 |
| [GHSA-px5r-fqj6-r2f8](https://github.com/advisories/GHSA-px5r-fqj6-r2f8) (CVE-2018-17031) | MODERATE | Gogs XSS Vulnerability | introduced 0, fixed 0.12.0 | 0.12.0 | 2022-05-14 |
| [GHSA-9hxg-w7qf-hh93](https://github.com/advisories/GHSA-9hxg-w7qf-hh93) (CVE-2018-20303) | HIGH | Gogs Directory Traversal | introduced 0, fixed 0.11.80-0.20181218063808-ff93d9dbda5c | 0.11.80-0.20181218063808-ff93d9dbda5c | 2022-05-14 |
| [GHSA-5gjh-5j4f-cpwv](https://github.com/advisories/GHSA-5gjh-5j4f-cpwv) (CVE-2022-0415) | HIGH | Unrestricted Upload of File with Dangerous Type in Gogs | introduced 0, fixed 0.12.6 | 0.12.6 | 2022-03-28 |
| [GHSA-gw5h-h6hj-f56g](https://github.com/advisories/GHSA-gw5h-h6hj-f56g) (CVE-2022-0871) | HIGH | Gogs vulnerable to improper PAM authorization handling | introduced 0, fixed 0.12.5 | 0.12.5 | 2022-03-14 |
| [GHSA-q347-cg56-pcq4](https://github.com/advisories/GHSA-q347-cg56-pcq4) | MODERATE | SSRF in repository migration | introduced 0, fixed 0.12.5 | 0.12.5 | 2022-03-14 |
| [GHSA-65f3-3278-7m65](https://github.com/advisories/GHSA-65f3-3278-7m65) (withdrawn) | HIGH | Duplicate Advisory: Improper Authorization in Gogs | introduced 0, fixed 0.12.5 | 0.12.5 | 2022-03-12 |
| [GHSA-7v5r-r995-q2x2](https://github.com/advisories/GHSA-7v5r-r995-q2x2) (CVE-2022-0870) | MODERATE | SSRF in repository migration | introduced 0, fixed 0.12.5 | 0.12.5 | 2022-03-12 |
| [GHSA-9hx4-qm7h-x84j](https://github.com/advisories/GHSA-9hx4-qm7h-x84j) (CVE-2014-8683) | MODERATE | Cross-site Scripting in Gogs | introduced 0.3.1, fixed 0.5.8 | 0.5.8 | 2021-06-29 |
| [GHSA-g6xv-8q23-w2q3](https://github.com/advisories/GHSA-g6xv-8q23-w2q3) (CVE-2014-8682) | HIGH | SQL Injection in Gogs | introduced 0.3.1, fixed 0.5.8 | 0.5.8 | 2021-06-29 |
| [GHSA-mr6h-chqp-p9g2](https://github.com/advisories/GHSA-mr6h-chqp-p9g2) (CVE-2014-8681) | MODERATE | SQL Injection in gogs.io/gogs | introduced 0.3.1, fixed 0.5.8 | 0.5.8 | 2021-06-29 |
| [GHSA-cpgw-2wxr-pww3](https://github.com/advisories/GHSA-cpgw-2wxr-pww3) (CVE-2018-15178) | MODERATE | Open Redirect | introduced 0, fixed 0.12.0 | 0.12.0 | 2021-06-29 |
| [GHSA-4c7m-vv47-7c69](https://github.com/advisories/GHSA-4c7m-vv47-7c69) (CVE-2020-14958) | MODERATE | Insecure Permissions in Gogs | introduced 0, fixed 0.12.0 | 0.12.0 | 2021-05-18 |
| [GHSA-5r2v-6gm6-vpvh](https://github.com/advisories/GHSA-5r2v-6gm6-vpvh) (CVE-2019-14544) | CRITICAL | Insecure Permissions in Gogs | introduced 0, fixed 0.11.91 | 0.11.91 | 2021-05-18 |
