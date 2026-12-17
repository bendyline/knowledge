---
id: "ghsa-package-go-github.com-enchant97-note-mark-backend"
title: "github.com/enchant97/note-mark/backend"
aliases:
  - "Go/github.com/enchant97/note-mark/backend"
  - "github.com/enchant97/note-mark/backend (Go)"
  - "pkg:golang/github.com/enchant97/note-mark/backend"
  - "backend"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/enchant97/note-mark/backend"
  advisories: 9
  high: 3
  moderate: 3
  critical: 2
  low: 1
  latest: "2026-07-09"
---

# github.com/enchant97/note-mark/backend

Security advisories reviewed by GitHub for the Go package github.com/enchant97/note-mark/backend: 9 advisories (2 critical, 3 high, 3 moderate, 1 low), most recently published 2026-07-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fenchant97%2Fnote-mark%2Fbackend>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rqrh-8wpv-x7hh](https://github.com/advisories/GHSA-rqrh-8wpv-x7hh) (CVE-2026-50553) | HIGH | Note Mark: Path traversal via unsanitized book/note slug in migrate export (sibling of GHSA-g49p) | introduced 0, fixed 0.0.0-20260601210719-67b7de04308a | 0.0.0-20260601210719-67b7de04308a | 2026-07-09 |
| [GHSA-588f-fvcv-xhvf](https://github.com/advisories/GHSA-588f-fvcv-xhvf) (CVE-2026-50554) | MODERATE | Note Mark: Unauthenticated disclosure of soft-deleted note metadata via deleted=true on public books | introduced 0, fixed 0.0.0-20260601210758-9c9b72740f22 | 0.0.0-20260601210758-9c9b72740f22 | 2026-07-09 |
| [GHSA-q6mh-rqwh-g786](https://github.com/advisories/GHSA-q6mh-rqwh-g786) (CVE-2026-44523) | CRITICAL | Note Mark has a JWT Secret Weakness that allows Full Account Takeover via Token Forgery | introduced 0, fixed 0.0.0-20260501152247-18b587758667 | 0.0.0-20260501152247-18b587758667 | 2026-05-07 |
| [GHSA-g49p-4qxj-88v3](https://github.com/advisories/GHSA-g49p-4qxj-88v3) (CVE-2026-44522) | HIGH | Note Mark: Arbitrary File Write via Path Traversal in Asset Names Leads to Remote Code Execution | introduced 0, fixed 0.0.0-20260501152243-db3f72bff780 | 0.0.0-20260501152243-db3f72bff780 | 2026-05-07 |
| [GHSA-3gr9-485j-v4xf](https://github.com/advisories/GHSA-3gr9-485j-v4xf) (CVE-2026-41572) | MODERATE | Note Mark: Unauthenticated read of notes and assets in soft-deleted public books | introduced 0, fixed 0.0.0-20260417132843-d1bf845a2a2d | 0.0.0-20260417132843-d1bf845a2a2d | 2026-04-25 |
| [GHSA-pxf8-6wqm-r6hh](https://github.com/advisories/GHSA-pxf8-6wqm-r6hh) (CVE-2026-41571) | CRITICAL | Note Mark: OIDC-registered users authenticated by submitting password "null" | introduced 0, fixed 0.0.0-20260417132909-dea5530cc989 | 0.0.0-20260417132909-dea5530cc989 | 2026-04-25 |
| [GHSA-p5w6-75f9-cc2p](https://github.com/advisories/GHSA-p5w6-75f9-cc2p) (CVE-2026-40265) | MODERATE | Note Mark has Broken Access Control on Asset Download | introduced 0, fixed 0.0.0-20260411145023-6593898855ad | 0.0.0-20260411145023-6593898855ad | 2026-04-13 |
| [GHSA-w6m9-39cv-2fwp](https://github.com/advisories/GHSA-w6m9-39cv-2fwp) (CVE-2026-40263) | LOW | Note Mark: Username Enumeration via Login Endpoint Timing Side-Channel | introduced 0, fixed 0.19.2-0.20260411145025-cf4c6f6acf70 | 0.19.2-0.20260411145025-cf4c6f6acf70 | 2026-04-13 |
| [GHSA-9pr4-rf97-79qh](https://github.com/advisories/GHSA-9pr4-rf97-79qh) (CVE-2026-40262) | HIGH | Note Mark has Stored XSS via Unrestricted Asset Upload | introduced 0, fixed 0.0.0-20260411145018-6bb62842ccb9 | 0.0.0-20260411145018-6bb62842ccb9 | 2026-04-13 |
