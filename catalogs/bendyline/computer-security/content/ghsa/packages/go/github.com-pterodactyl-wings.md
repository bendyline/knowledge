---
id: "ghsa-package-go-github.com-pterodactyl-wings"
title: "github.com/pterodactyl/wings"
aliases:
  - "Go/github.com/pterodactyl/wings"
  - "github.com/pterodactyl/wings (Go)"
  - "pkg:golang/github.com/pterodactyl/wings"
  - "wings"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/pterodactyl/wings"
  advisories: 20
  high: 9
  critical: 6
  moderate: 5
  latest: "2026-07-31"
---

# github.com/pterodactyl/wings

Security advisories reviewed by GitHub for the Go package github.com/pterodactyl/wings: 20 advisories (6 critical, 9 high, 5 moderate), most recently published 2026-07-31. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fpterodactyl%2Fwings>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-ghrq-5wpp-hxx5](https://github.com/advisories/GHSA-ghrq-5wpp-hxx5) (CVE-2026-52856) | HIGH | Wings: Maliciously crafted packet during SFTP connection handshake causes denial of service | introduced 0, fixed 1.13.0 | 1.13.0 | 2026-07-31 |
| [GHSA-pfvc-3p5h-x7h6](https://github.com/advisories/GHSA-pfvc-3p5h-x7h6) (CVE-2026-52855) | CRITICAL | Wings exposes node configuration secrets through egg configuration-file templating | introduced 0, fixed 1.12.3 | 1.12.3 | 2026-07-31 |
| [GHSA-q6hh-gp44-4hcm](https://github.com/advisories/GHSA-q6hh-gp44-4hcm) (CVE-2026-52857) | MODERATE | Wings: Maliciously or erroneously created parsed config files can cause wings process to OOM | introduced 0, fixed 1.13.0 | 1.13.0 | 2026-07-31 |
| [GHSA-8r6w-3qq5-4p4r](https://github.com/advisories/GHSA-8r6w-3qq5-4p4r) (CVE-2026-54593) | HIGH | Pterodactyl's improper JWT scoping allows subuser to upload files when not explicitly granted \`file.create\` permissions | introduced 0, fixed 1.12.2 | 1.12.2 | 2026-07-28 |
| [GHSA-rhq6-9rgh-v45c](https://github.com/advisories/GHSA-rhq6-9rgh-v45c) | MODERATE | Pterodactyl Wings: Chmod operation can be used to change permissions of files outside of the server container | introduced 1.11.9, fixed 1.12.2 | 1.12.2 | 2026-06-26 |
| [GHSA-hr7j-63v7-vj7g](https://github.com/advisories/GHSA-hr7j-63v7-vj7g) | HIGH | Pterodactyl Panel's SFTP sessions remain active after user account deletion or password change | introduced 0, fixed 1.12.1 | 1.12.1 | 2026-02-17 |
| [GHSA-2497-gp99-2m74](https://github.com/advisories/GHSA-2497-gp99-2m74) (CVE-2026-21696) | HIGH | Pterodactyl endlessly reprocesses/reuploads activity log data due to SQLite max parameters limit not being considered | introduced 1.7.0, fixed 1.12.0 | 1.12.0 | 2026-01-20 |
| [GHSA-8w7m-w749-rx98](https://github.com/advisories/GHSA-8w7m-w749-rx98) (CVE-2025-69199) | HIGH | Pterodactyl websocket endpoints have no visible rate limits or monitoring, allowing for DOS attacks | introduced 0, fixed 1.12.0 | 1.12.0 | 2026-01-20 |
| [GHSA-8c39-xppg-479c](https://github.com/advisories/GHSA-8c39-xppg-479c) (CVE-2025-68954) | HIGH | Pterodactyl does not revoke SFTP access when server is deleted or permissions reduced | introduced 0, fixed 1.12.0 | 1.12.0 | 2026-01-06 |
| [GHSA-qq22-jj8x-4wwv](https://github.com/advisories/GHSA-qq22-jj8x-4wwv) (CVE-2024-34068) | MODERATE | Pterodactyl Wings vulnerable to Server-Side Request Forgery during remote file pull | introduced 0, fixed 1.11.12 | 1.11.12 | 2024-05-03 |
| [GHSA-gqmf-jqgv-v8fw](https://github.com/advisories/GHSA-gqmf-jqgv-v8fw) (CVE-2024-34066) | HIGH | Pterodactyl Wings vulnerable to Arbitrary File Write/Read | introduced 0, fixed 1.11.12 | 1.11.12 | 2024-05-03 |
| [GHSA-494h-9924-xww9](https://github.com/advisories/GHSA-494h-9924-xww9) (CVE-2024-27102) | CRITICAL | Pterodactyl Wings vulnerable to improper isolation of server file access | introduced 0, fixed 1.11.9 | 1.11.9 | 2024-03-15 |
| [GHSA-p744-4q6p-hvc2](https://github.com/advisories/GHSA-p744-4q6p-hvc2) (CVE-2023-32080) | CRITICAL | Wings vulnerable to escape to host from installation container | introduced 0, fixed 1.7.5 | 1.7.5 | 2023-05-11 |
| [GHSA-p744-4q6p-hvc2](https://github.com/advisories/GHSA-p744-4q6p-hvc2) (CVE-2023-32080) | CRITICAL | Wings vulnerable to escape to host from installation container | introduced 1.11.0, fixed 1.11.6 | 1.11.6 | 2023-05-11 |
| [GHSA-66p8-j459-rq63](https://github.com/advisories/GHSA-66p8-j459-rq63) (CVE-2023-25168) | CRITICAL | Pterodactyl Wings contains UNIX Symbolic Link (Symlink) Following resulting in deletion of files and directories on the host system | introduced 0, fixed 1.7.4 | 1.7.4 | 2023-02-10 |
| [GHSA-66p8-j459-rq63](https://github.com/advisories/GHSA-66p8-j459-rq63) (CVE-2023-25168) | CRITICAL | Pterodactyl Wings contains UNIX Symbolic Link (Symlink) Following resulting in deletion of files and directories on the host system | introduced 1.11.0, fixed 1.11.4 | 1.11.4 | 2023-02-10 |
| [GHSA-p8r3-83r8-jwj5](https://github.com/advisories/GHSA-p8r3-83r8-jwj5) (CVE-2023-25152) | HIGH | Pterodactyl Wings contains UNIX Symbolic Link (Symlink) Following | introduced 0, fixed 1.7.3 | 1.7.3 | 2023-02-08 |
| [GHSA-p8r3-83r8-jwj5](https://github.com/advisories/GHSA-p8r3-83r8-jwj5) (CVE-2023-25152) | HIGH | Pterodactyl Wings contains UNIX Symbolic Link (Symlink) Following | introduced 1.11.0, fixed 1.11.3 | 1.11.3 | 2023-02-08 |
| [GHSA-6rg3-8h8x-5xfv](https://github.com/advisories/GHSA-6rg3-8h8x-5xfv) | MODERATE | Unchecked hostname resolution could allow access to local network resources by users outside the local network | introduced 1.2.0, fixed 1.2.1; versions 1.2.0 | 1.2.1 | 2021-06-23 |
| [GHSA-jj6m-r8jc-2gp7](https://github.com/advisories/GHSA-jj6m-r8jc-2gp7) (CVE-2021-32699) | MODERATE | Asymmetric Resource Consumption (Amplification) in Docker containers created by Wings | introduced 0, fixed 1.4.4 | 1.4.4 | 2021-06-23 |
