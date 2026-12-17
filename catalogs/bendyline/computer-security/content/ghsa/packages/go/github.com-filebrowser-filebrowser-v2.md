---
id: "ghsa-package-go-github.com-filebrowser-filebrowser-v2"
title: "github.com/filebrowser/filebrowser/v2"
aliases:
  - "Go/github.com/filebrowser/filebrowser/v2"
  - "github.com/filebrowser/filebrowser/v2 (Go)"
  - "pkg:golang/github.com/filebrowser/filebrowser/v2"
  - "filebrowser"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/filebrowser/filebrowser/v2"
  advisories: 45
  low: 3
  high: 22
  moderate: 15
  critical: 5
  latest: "2026-11-13"
---

# github.com/filebrowser/filebrowser/v2

Security advisories reviewed by GitHub for the Go package github.com/filebrowser/filebrowser/v2: 45 advisories (5 critical, 22 high, 15 moderate, 3 low), most recently published 2026-11-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ffilebrowser%2Ffilebrowser%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-pp88-jhwj-5qh5](https://github.com/advisories/GHSA-pp88-jhwj-5qh5) (CVE-2026-62683) | LOW | File Browser: Trailing-slash directory deletion leaves public shares active for recreated paths | introduced 0, fixed 2.63.17 | 2.63.17 | 2026-11-13 |
| [GHSA-7rc3-g7h6-22m7](https://github.com/advisories/GHSA-7rc3-g7h6-22m7) (CVE-2026-62685) | HIGH | File Browser: Colliding username normalization gives two users the same home directory | introduced 0, fixed 2.63.17 | 2.63.17 | 2026-07-20 |
| [GHSA-833g-cqhp-h72j](https://github.com/advisories/GHSA-833g-cqhp-h72j) (CVE-2026-62684) | LOW | File Browser: Share API exposes the password hash and bypass token | introduced 0, fixed 2.63.17 | 2.63.17 | 2026-07-20 |
| [GHSA-83xp-526h-j3ww](https://github.com/advisories/GHSA-83xp-526h-j3ww) (CVE-2026-62843) | MODERATE | File Browser: Archive builder turns backslash filenames into path traversal (zip-slip) | introduced 2.63.6, fixed 2.63.17 | 2.63.17 | 2026-07-20 |
| [GHSA-8wc8-hf36-mjh9](https://github.com/advisories/GHSA-8wc8-hf36-mjh9) (CVE-2026-55668) | MODERATE | File Browser: ScopedFs follows a dangling symlink on write, letting a scoped user create files outside their scope | introduced 0, fixed 2.63.16 | 2.63.16 | 2026-07-20 |
| [GHSA-fmm7-x4gx-8jhr](https://github.com/advisories/GHSA-fmm7-x4gx-8jhr) (CVE-2026-55667) | HIGH | File Browser: Out-of-scope file deletion by a Create-only scoped user via symlink-following RemoveAll in upload failure-cleanup | introduced 0, fixed 2.63.16 | 2.63.16 | 2026-07-20 |
| [GHSA-m93h-4hw7-5qcm](https://github.com/advisories/GHSA-m93h-4hw7-5qcm) (CVE-2026-54088) | CRITICAL | File Browser: Command Injection via Authentication Hook Shell Substitution (Pre-Authentication RCE) | introduced 0, fixed 2.63.6 | 2.63.6 | 2026-07-10 |
| [GHSA-xqp3-jq6g-x3qm](https://github.com/advisories/GHSA-xqp3-jq6g-x3qm) (CVE-2026-54089) | CRITICAL | File Browser: Authentication Bypass via Proxy Auth Header Forgery | introduced 2.0.0-rc.1, last_affected 2.63.18 |  | 2026-07-10 |
| [GHSA-8c9q-7855-wfxq](https://github.com/advisories/GHSA-8c9q-7855-wfxq) (CVE-2026-54090) | HIGH | File Browser has a Command Execution Allowlist Bypass via Shell Metacharacter Injection | introduced 0, fixed 2.33.8 | 2.33.8 | 2026-06-12 |
| [GHSA-j9jx-hp4c-ghhh](https://github.com/advisories/GHSA-j9jx-hp4c-ghhh) (CVE-2026-54091) | HIGH | File Browser has incorrect access control for public directory shares via rule path rebasing | introduced 0, fixed 2.63.6 | 2.63.6 | 2026-06-12 |
| [GHSA-gxjx-7m74-hcq8](https://github.com/advisories/GHSA-gxjx-7m74-hcq8) (CVE-2026-54093) | MODERATE | File Browser: FilePath traversal in download-as-zip/tar via Windows-style backslash separators in stored filenames | introduced 0, fixed 2.63.6 | 2.63.6 | 2026-06-12 |
| [GHSA-239w-m3h6-ch8v](https://github.com/advisories/GHSA-239w-m3h6-ch8v) (CVE-2026-54094) | MODERATE | File Browser: Symlink following lets scoped users read, overwrite, and share files outside their filebrowser scope | introduced 0, fixed 2.63.14 | 2.63.14 | 2026-06-12 |
| [GHSA-w5fm-68j4-fpc4](https://github.com/advisories/GHSA-w5fm-68j4-fpc4) (CVE-2026-54092) | HIGH | File Browser has a DoS Vulnerability via Public Login API | introduced 0, fixed 2.63.6 | 2.63.6 | 2026-06-12 |
| [GHSA-3q2p-72cj-682c](https://github.com/advisories/GHSA-3q2p-72cj-682c) (CVE-2026-54096) | HIGH | File Browser: Improper Access Control Occurs via Pre-Created Public Share for a Non-existent Path | introduced 0, fixed 2.63.7 | 2.63.7 | 2026-06-12 |
| [GHSA-5ww9-jg6q-38r7](https://github.com/advisories/GHSA-5ww9-jg6q-38r7) (CVE-2026-54097) | HIGH | File Browser: Cross-user unauthorized share-link deletion via unbounded prefix match in DeleteWithPathPrefix | introduced 0, fixed 2.63.6 | 2.63.6 | 2026-06-12 |
| [GHSA-7526-j432-6ppp](https://github.com/advisories/GHSA-7526-j432-6ppp) (CVE-2026-35607) | HIGH | File Browser: Proxy auth auto-provisioned users inherit Execute permission and Commands | introduced 0, fixed 2.63.1 | 2.63.1 | 2026-04-08 |
| [GHSA-67cg-cpj7-qgc9](https://github.com/advisories/GHSA-67cg-cpj7-qgc9) (CVE-2026-35606) | MODERATE | File Browser discloses text file content via /api/resources endpoint bypassing Perm.Download check | introduced 0, fixed 2.63.1 | 2.63.1 | 2026-04-08 |
| [GHSA-v9w4-gm2x-6rvf](https://github.com/advisories/GHSA-v9w4-gm2x-6rvf) (CVE-2026-35604) | HIGH | File Browser share links remain accessible after Share/Download permissions are revoked | introduced 0, fixed 2.63.1 | 2.63.1 | 2026-04-08 |
| [GHSA-5q48-q4fm-g3m6](https://github.com/advisories/GHSA-5q48-q4fm-g3m6) (CVE-2026-35605) | MODERATE | File Browser has an access rule bypass via HasPrefix without trailing separator in path matching | introduced 0, fixed 2.63.1 | 2.63.1 | 2026-04-08 |
| [GHSA-jvpw-637p-h3pw](https://github.com/advisories/GHSA-jvpw-637p-h3pw) (CVE-2026-35585) | HIGH | File Browser has a Command Injection via Hook Runner | introduced 0, fixed 2.33.8 | 2.33.8 | 2026-04-08 |
| [GHSA-xfqj-3vmx-63wv](https://github.com/advisories/GHSA-xfqj-3vmx-63wv) (CVE-2026-34530) | MODERATE | File Browser vulnerable to Stored Cross-site Scripting via text/template branding injection | introduced 0, fixed 2.62.2 | 2.62.2 | 2026-03-31 |
| [GHSA-x8jc-jvqm-pm3f](https://github.com/advisories/GHSA-x8jc-jvqm-pm3f) (CVE-2026-34528) | HIGH | File Browser's Signup Grants Execution Permissions When Default Permissions Includes Execution | introduced 0, fixed 2.62.2 | 2.62.2 | 2026-03-31 |
| [GHSA-5vpr-4fgw-f69h](https://github.com/advisories/GHSA-5vpr-4fgw-f69h) (CVE-2026-34529) | HIGH | File Browser is vulnerable to Stored Cross-site Scripting via crafted EPUB file | introduced 0, fixed 2.62.2 | 2.62.2 | 2026-03-31 |
| [GHSA-68j5-4m99-w9w9](https://github.com/advisories/GHSA-68j5-4m99-w9w9) (CVE-2026-32761) | MODERATE | File Browser has an Authorization Policy Bypass in Public Share Download Flow | introduced 0, fixed 2.62.0 | 2.62.0 | 2026-03-18 |
| [GHSA-9f3r-2vgw-m8xp](https://github.com/advisories/GHSA-9f3r-2vgw-m8xp) (CVE-2026-32758) | MODERATE | File Browser has an Access Rule Bypass via Path Traversal in Copy/Rename Destination Parameter | introduced 0, fixed 2.62.0 | 2.62.0 | 2026-03-16 |
| [GHSA-5gg9-5g7w-hm73](https://github.com/advisories/GHSA-5gg9-5g7w-hm73) (CVE-2026-32760) | CRITICAL | File Browser Signup Grants Admin When Default Permissions Include Admin | introduced 0, fixed 2.62.0 | 2.62.0 | 2026-03-16 |
| [GHSA-ffx7-75gc-jg7c](https://github.com/advisories/GHSA-ffx7-75gc-jg7c) (CVE-2026-32759) | MODERATE | File Browser TUS Negative Upload-Length Fires Post-Upload Hooks Prematurely | introduced 0, fixed 2.33.8 | 2.33.8 | 2026-03-16 |
| [GHSA-79pf-vx4x-7jmm](https://github.com/advisories/GHSA-79pf-vx4x-7jmm) (CVE-2026-29188) | CRITICAL | File Browser's TUS Delete Endpoint Bypasses Delete Permission Check | introduced 0, fixed 2.61.1 | 2.61.1 | 2026-03-04 |
| [GHSA-mr74-928f-rw69](https://github.com/advisories/GHSA-mr74-928f-rw69) (CVE-2026-28492) | HIGH | FileBrowser has Path Traversal in Public Share Links that Exposes Files Outside Shared Directory | introduced 0, fixed 2.61.0 | 2.61.0 | 2026-03-02 |
| [GHSA-4mh3-h929-w968](https://github.com/advisories/GHSA-4mh3-h929-w968) (CVE-2026-25890) | HIGH | File Browser has a Path-Based Access Control Bypass via Multiple Leading Slashes in URL | introduced 0, fixed 2.57.1 | 2.57.1 | 2026-02-10 |
| [GHSA-hxw8-4h9j-hq2r](https://github.com/advisories/GHSA-hxw8-4h9j-hq2r) (CVE-2026-25889) | MODERATE | File Browser has an Authentication Bypass in User Password Update | introduced 0, fixed 2.57.1 | 2.57.1 | 2026-02-10 |
| [GHSA-43mm-m3h2-3prc](https://github.com/advisories/GHSA-43mm-m3h2-3prc) (CVE-2026-23849) | MODERATE | File Browser Vulnerable to Username Enumeration via Timing Attack in /api/login | introduced 0, fixed 2.55.0 | 2.55.0 | 2026-01-21 |
| [GHSA-6jqf-mv7m-3q7p](https://github.com/advisories/GHSA-6jqf-mv7m-3q7p) | CRITICAL | File Browser has risk of HTTP Request/Response smuggling through vulnerable dependency | introduced 0, fixed 2.45.2 | 2.45.2 | 2025-11-13 |
| [GHSA-6cqf-cfhv-659g](https://github.com/advisories/GHSA-6cqf-cfhv-659g) (CVE-2025-64523) | HIGH | File Browser is Vulnerable to Insecure Direct Object Reference (IDOR) in Share Deletion Function | introduced 0, fixed 2.45.1 | 2.45.1 | 2025-11-13 |
| [GHSA-7xqm-7738-642x](https://github.com/advisories/GHSA-7xqm-7738-642x) (CVE-2025-53893) | HIGH | File Browser's Uncontrolled Memory Consumption vulnerability can enable DoS attack due to oversized file processing | versions 2.38.0 |  | 2025-07-16 |
| [GHSA-7xwp-2cpp-p8r7](https://github.com/advisories/GHSA-7xwp-2cpp-p8r7) (CVE-2025-53826) | HIGH | File Browser’s insecure JWT handling can lead to session replay attacks after logout | introduced 0, last_affected 2.39.0 |  | 2025-07-16 |
| [GHSA-cm2r-rg7r-p7gg](https://github.com/advisories/GHSA-cm2r-rg7r-p7gg) (CVE-2025-52997) | MODERATE | File Browser vulnerable to insecure password handling | introduced 0, fixed 2.34.1 | 2.34.1 | 2025-06-30 |
| [GHSA-3v48-283x-f2w4](https://github.com/advisories/GHSA-3v48-283x-f2w4) (CVE-2025-52996) | LOW | File Browser's password protection of links is bypassable | introduced 0, last_affected 2.42.1 |  | 2025-06-30 |
| [GHSA-w7qc-6grj-w7r8](https://github.com/advisories/GHSA-w7qc-6grj-w7r8) (CVE-2025-52995) | HIGH | File Browser vulnerable to command execution allowlist bypass | introduced 0, fixed 2.33.10 | 2.33.10 | 2025-06-30 |
| [GHSA-hc8f-m8g5-8362](https://github.com/advisories/GHSA-hc8f-m8g5-8362) (CVE-2025-52904) | HIGH | File Browser: Command Execution not Limited to Scope | introduced 0, fixed 2.33.8 | 2.33.8 | 2025-06-30 |
| [GHSA-rmwh-g367-mj4x](https://github.com/advisories/GHSA-rmwh-g367-mj4x) (CVE-2025-52901) | MODERATE | File Browser allows sensitive data to be transferred in URL | introduced 0, fixed 2.33.9 | 2.33.9 | 2025-06-30 |
| [GHSA-3q2w-42mv-cph4](https://github.com/advisories/GHSA-3q2w-42mv-cph4) (CVE-2025-52903) | HIGH | filebrowser Allows Shell Commands to Spawn Other Commands | introduced 0, fixed 2.33.10 | 2.33.10 | 2025-06-27 |
| [GHSA-4wx8-5gm2-2j97](https://github.com/advisories/GHSA-4wx8-5gm2-2j97) (CVE-2025-52902) | HIGH | filebrowser allows Stored Cross-Site Scripting through the Markdown preview function | introduced 0, fixed 2.33.7 | 2.33.7 | 2025-06-27 |
| [GHSA-jj2r-455p-5gvf](https://github.com/advisories/GHSA-jj2r-455p-5gvf) (CVE-2025-52900) | MODERATE | filebrowser Sets Insecure File Permissions | introduced 0, fixed 2.33.7 | 2.33.7 | 2025-06-27 |
| [GHSA-72wf-hwcq-65h9](https://github.com/advisories/GHSA-72wf-hwcq-65h9) (CVE-2021-46398) | HIGH | Cross-Site Request Forgery in Filebrowser | introduced 0, fixed 2.18.0 | 2.18.0 | 2022-02-05 |
