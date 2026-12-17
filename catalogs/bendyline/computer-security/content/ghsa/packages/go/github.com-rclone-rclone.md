---
id: "ghsa-package-go-github.com-rclone-rclone"
title: "github.com/rclone/rclone"
aliases:
  - "Go/github.com/rclone/rclone"
  - "github.com/rclone/rclone (Go)"
  - "pkg:golang/github.com/rclone/rclone"
  - "rclone"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/rclone/rclone"
  advisories: 29
  moderate: 13
  low: 4
  critical: 5
  high: 7
  latest: "2026-09-10"
---

# github.com/rclone/rclone

Security advisories reviewed by GitHub for the Go package github.com/rclone/rclone: 29 advisories (5 critical, 7 high, 13 moderate, 4 low), most recently published 2026-09-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Frclone%2Frclone>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-66hp-wgxq-6f5q](https://github.com/advisories/GHSA-66hp-wgxq-6f5q) (CVE-2026-88014) | MODERATE | rclone archive/zip: Zip Slip via unsanitized zip entry names lets a malicious archive escape its own namespace | introduced 1.72.0, fixed 1.75.1 | 1.75.1 | 2026-09-10 |
| [GHSA-486v-q2wf-fp2r](https://github.com/advisories/GHSA-486v-q2wf-fp2r) (CVE-2026-88013) | LOW | rclone: http backend forwards custom/auth headers to a different host on redirect | introduced 1.49.0, fixed 1.75.1 | 1.75.1 | 2026-09-10 |
| [GHSA-f8g7-2xjc-7mfh](https://github.com/advisories/GHSA-f8g7-2xjc-7mfh) (CVE-2026-88016) | MODERATE | rclone: Directory metadata (chmod/chown/chtimes) applied through a planted symlink in rclone local --links escapes the destination | introduced 0, fixed 1.75.1 | 1.75.1 | 2026-09-10 |
| [GHSA-p6m2-r3w9-mpxw](https://github.com/advisories/GHSA-p6m2-r3w9-mpxw) (CVE-2026-88015) | MODERATE | rclone local: crafted Range request against a translated symlink panics (DoS) | introduced 0, fixed 1.75.1 | 1.75.1 | 2026-09-10 |
| [GHSA-xwwr-4h3p-r22c](https://github.com/advisories/GHSA-xwwr-4h3p-r22c) (CVE-2026-88018) | CRITICAL | rclone serve s3: --auth-proxy without --auth-key authenticates nobody - full SigV4 signature bypass | introduced 0, fixed 1.75.1 | 1.75.1 | 2026-09-10 |
| [GHSA-p569-5gjg-9cmj](https://github.com/advisories/GHSA-p569-5gjg-9cmj) (CVE-2026-88044) | CRITICAL | rclone: RC per-server auth-proxy bypass | introduced 1.70.0, fixed 1.75.1 | 1.75.1 | 2026-09-10 |
| [GHSA-c476-6w5q-jw77](https://github.com/advisories/GHSA-c476-6w5q-jw77) (CVE-2026-88017) | HIGH | rclone: FTP cross-session auth-proxy backend confusion | introduced 1.64.0, fixed 1.75.1 | 1.75.1 | 2026-09-10 |
| [GHSA-38xv-hf3p-h7mq](https://github.com/advisories/GHSA-38xv-hf3p-h7mq) (CVE-2026-88046) | MODERATE | rclone: source object names can escape the configured root on upload | introduced 0, fixed 1.75.1 | 1.75.1 | 2026-09-10 |
| [GHSA-2p48-j3qc-rx9f](https://github.com/advisories/GHSA-2p48-j3qc-rx9f) (CVE-2026-88045) | HIGH | rclone: S3 multipart declared-length memory exhaustion | introduced 1.75.0, fixed 1.75.1; versions 1.75.0 | 1.75.1 | 2026-09-10 |
| [GHSA-7p4m-qxvv-g567](https://github.com/advisories/GHSA-7p4m-qxvv-g567) (CVE-2026-71313) | MODERATE | rclone: Local Encoding Path Traversal | introduced 1.51.0, fixed 1.75.0 | 1.75.0 | 2026-08-05 |
| [GHSA-4vr5-p2gc-h23p](https://github.com/advisories/GHSA-4vr5-p2gc-h23p) (CVE-2026-59732) | MODERATE | rclone archive extract allows S3 destination prefix escape via crafted archive paths | introduced 0, fixed 1.74.4 | 1.74.4 | 2026-08-05 |
| [GHSA-gx4c-2hqx-cw2r](https://github.com/advisories/GHSA-gx4c-2hqx-cw2r) | LOW | rclone: S3 backend does not strip X-Amz-Security-Token on a same-host HTTPS-\>HTTP redirect | introduced 0, fixed 1.74.4 | 1.74.4 | 2026-08-05 |
| [GHSA-fqj9-69pf-6pjg](https://github.com/advisories/GHSA-fqj9-69pf-6pjg) (CVE-2026-59733) | HIGH | rclone \`serve restic --private-repos\` authorization bypass: \`..\` in the URL path lets an authenticated user read, overwrite and delete other users' repositories | introduced 0, fixed 1.74.4 | 1.74.4 | 2026-08-05 |
| [GHSA-2m8m-jhrm-w6j2](https://github.com/advisories/GHSA-2m8m-jhrm-w6j2) (CVE-2026-71312) | HIGH | rclone: PowerShell Smart-Quote Filename Injection Enables SFTP Server-Side Command Execution | introduced 0, fixed 1.75.0 | 1.75.0 | 2026-08-05 |
| [GHSA-h4mf-4v27-hggj](https://github.com/advisories/GHSA-h4mf-4v27-hggj) | MODERATE | rclone: WebDAV Credentials Survive a Same-Host HTTPS-to-HTTP Redirect | introduced 0, fixed 1.75.0 | 1.75.0 | 2026-08-05 |
| [GHSA-8c48-q9wj-3w37](https://github.com/advisories/GHSA-8c48-q9wj-3w37) (CVE-2026-71311) | MODERATE | rclone: FTP Command Arguments Permit CRLF Injection When Custom Encoding Preserves Newlines | introduced 0, fixed 1.75.0 | 1.75.0 | 2026-08-05 |
| [GHSA-8mxv-9xhp-86h4](https://github.com/advisories/GHSA-8mxv-9xhp-86h4) | MODERATE | rclone: S3 Redirect Sanitization Omits IBM IAM Bearer Tokens and SSE-C Keys | introduced 0, fixed 1.75.0 | 1.75.0 | 2026-08-05 |
| [GHSA-8v25-v8p6-qf7v](https://github.com/advisories/GHSA-8v25-v8p6-qf7v) | MODERATE | rclone: Path traversal in serve s3 allows reading and overwriting root-level files | introduced 0, fixed 1.74.4 | 1.74.4 | 2026-08-05 |
| [GHSA-3x6r-wxxg-53vv](https://github.com/advisories/GHSA-3x6r-wxxg-53vv) | MODERATE | rclone: Infinite Scale TUS Creation Transport Error Causes a Nil-Response Panic | introduced 0, fixed 1.75.0 | 1.75.0 | 2026-08-05 |
| [GHSA-xhf4-832v-7xcr](https://github.com/advisories/GHSA-xhf4-832v-7xcr) (CVE-2026-71310) | MODERATE | rclone: Unbounded HTTP CONNECT Response Headers Can Exhaust rclone Memory | introduced 0, fixed 1.75.0 | 1.75.0 | 2026-08-05 |
| [GHSA-cf44-9pgv-m4xc](https://github.com/advisories/GHSA-cf44-9pgv-m4xc) (CVE-2026-54572) | HIGH | rclone: Unvalidated symlink target in local \`--links\` — arbitrary file write from an untrusted remote | introduced 0, fixed 1.74.4 | 1.74.4 | 2026-08-05 |
| [GHSA-45pq-889g-fcgh](https://github.com/advisories/GHSA-45pq-889g-fcgh) (CVE-2026-71309) | HIGH | rclone: Incomplete path validation allows backend root escape in serve restic | introduced 1.40.0, fixed 1.75.0 | 1.75.0 | 2026-08-05 |
| [GHSA-945v-v9p3-v5xw](https://github.com/advisories/GHSA-945v-v9p3-v5xw) | LOW | rclone local \`--metadata\` applies attacker-controlled mode/uid - setuid binary planted from an untrusted remote | introduced 0, fixed 1.74.4 | 1.74.4 | 2026-08-05 |
| [GHSA-gwfq-86j8-7qhv](https://github.com/advisories/GHSA-gwfq-86j8-7qhv) | LOW | rclone: Verbose Stack Trace Disclosure in RC API Error Responses | introduced 0, fixed 1.75.0 | 1.75.0 | 2026-08-05 |
| [GHSA-qw24-gh76-8rvv](https://github.com/advisories/GHSA-qw24-gh76-8rvv) (CVE-2026-49980) | CRITICAL | Rclone: Unauthenticated command execution in \`rclone rcd --rc-serve\` via inline remote instantiation, bypassing CVE-2026-41179 fix | introduced 1.46.0, fixed 1.74.3 | 1.74.3 | 2026-06-16 |
| [GHSA-jfwf-28xr-xw6q](https://github.com/advisories/GHSA-jfwf-28xr-xw6q) (CVE-2026-41179) | CRITICAL | RClone: Unauthenticated operations/fsinfo allows attacker-controlled backend instantiation and local command execution | introduced 1.48.0, fixed 1.73.5 | 1.73.5 | 2026-04-22 |
| [GHSA-25qr-6mpr-f7qx](https://github.com/advisories/GHSA-25qr-6mpr-f7qx) (CVE-2026-41176) | CRITICAL | Rclone: Unauthenticated options/set allows runtime auth bypass, leading to sensitive operations and command execution | introduced 1.45.0, fixed 1.73.5 | 1.73.5 | 2026-04-22 |
| [GHSA-hrxh-9w67-g4cv](https://github.com/advisories/GHSA-hrxh-9w67-g4cv) (CVE-2024-52522) | MODERATE | Rclone has Improper Permission and Ownership Handling on Symlink Targets with --links and --metadata | introduced 1.59.0, fixed 1.68.2 | 1.68.2 | 2024-11-19 |
| [GHSA-rmw5-xpg9-jr29](https://github.com/advisories/GHSA-rmw5-xpg9-jr29) (CVE-2020-28924) | HIGH | Use of Cryptographically Weak Pseudo-Random Number Generator in Rclone | introduced 0, fixed 1.53.3 | 1.53.3 | 2021-06-10 |
