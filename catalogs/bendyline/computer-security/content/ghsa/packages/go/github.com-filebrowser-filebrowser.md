---
id: "ghsa-package-go-github.com-filebrowser-filebrowser"
title: "github.com/filebrowser/filebrowser"
aliases:
  - "Go/github.com/filebrowser/filebrowser"
  - "github.com/filebrowser/filebrowser (Go)"
  - "pkg:golang/github.com/filebrowser/filebrowser"
  - "filebrowser"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/filebrowser/filebrowser"
  advisories: 13
  moderate: 6
  high: 6
  low: 1
  latest: "2026-06-12"
---

# github.com/filebrowser/filebrowser

Security advisories reviewed by GitHub for the Go package github.com/filebrowser/filebrowser: 13 advisories (6 high, 6 moderate, 1 low), most recently published 2026-06-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ffilebrowser%2Ffilebrowser>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gxjx-7m74-hcq8](https://github.com/advisories/GHSA-gxjx-7m74-hcq8) (CVE-2026-54093) | MODERATE | File Browser: FilePath traversal in download-as-zip/tar via Windows-style backslash separators in stored filenames | introduced 0, last_affected 1.11.0 |  | 2026-06-12 |
| [GHSA-239w-m3h6-ch8v](https://github.com/advisories/GHSA-239w-m3h6-ch8v) (CVE-2026-54094) | MODERATE | File Browser: Symlink following lets scoped users read, overwrite, and share files outside their filebrowser scope | introduced 0, last_affected 1.11.0 |  | 2026-06-12 |
| [GHSA-w5fm-68j4-fpc4](https://github.com/advisories/GHSA-w5fm-68j4-fpc4) (CVE-2026-54092) | HIGH | File Browser has a DoS Vulnerability via Public Login API | introduced 0, last_affected 1.11.0 |  | 2026-06-12 |
| [GHSA-3q2p-72cj-682c](https://github.com/advisories/GHSA-3q2p-72cj-682c) (CVE-2026-54096) | HIGH | File Browser: Improper Access Control Occurs via Pre-Created Public Share for a Non-existent Path | introduced 0, last_affected 1.11.0 |  | 2026-06-12 |
| [GHSA-5ww9-jg6q-38r7](https://github.com/advisories/GHSA-5ww9-jg6q-38r7) (CVE-2026-54097) | HIGH | File Browser: Cross-user unauthorized share-link deletion via unbounded prefix match in DeleteWithPathPrefix | introduced 0, last_affected 1.11.0 |  | 2026-06-12 |
| [GHSA-43mm-m3h2-3prc](https://github.com/advisories/GHSA-43mm-m3h2-3prc) (CVE-2026-23849) | MODERATE | File Browser Vulnerable to Username Enumeration via Timing Attack in /api/login | introduced 0, last_affected 1.11.0 |  | 2026-01-21 |
| [GHSA-7xwp-2cpp-p8r7](https://github.com/advisories/GHSA-7xwp-2cpp-p8r7) (CVE-2025-53826) | HIGH | File Browser’s insecure JWT handling can lead to session replay attacks after logout | introduced 0, last_affected 2.39.0 |  | 2025-07-16 |
| [GHSA-cm2r-rg7r-p7gg](https://github.com/advisories/GHSA-cm2r-rg7r-p7gg) (CVE-2025-52997) | MODERATE | File Browser vulnerable to insecure password handling | introduced 0, last_affected 1.11.0 |  | 2025-06-30 |
| [GHSA-3v48-283x-f2w4](https://github.com/advisories/GHSA-3v48-283x-f2w4) (CVE-2025-52996) | LOW | File Browser's password protection of links is bypassable | introduced 0, last_affected 1.11.0 |  | 2025-06-30 |
| [GHSA-w7qc-6grj-w7r8](https://github.com/advisories/GHSA-w7qc-6grj-w7r8) (CVE-2025-52995) | HIGH | File Browser vulnerable to command execution allowlist bypass | introduced 0, last_affected 1.11.0 |  | 2025-06-30 |
| [GHSA-rmwh-g367-mj4x](https://github.com/advisories/GHSA-rmwh-g367-mj4x) (CVE-2025-52901) | MODERATE | File Browser allows sensitive data to be transferred in URL | introduced 0, last_affected 1.11.0 |  | 2025-06-30 |
| [GHSA-4wx8-5gm2-2j97](https://github.com/advisories/GHSA-4wx8-5gm2-2j97) (CVE-2025-52902) | HIGH | filebrowser allows Stored Cross-Site Scripting through the Markdown preview function | introduced 0, last_affected 1.11.0 |  | 2025-06-27 |
| [GHSA-jj2r-455p-5gvf](https://github.com/advisories/GHSA-jj2r-455p-5gvf) (CVE-2025-52900) | MODERATE | filebrowser Sets Insecure File Permissions | introduced 0, last_affected 1.11.0 |  | 2025-06-27 |
