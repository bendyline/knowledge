---
id: "ghsa-package-go-github.com-getarcaneapp-arcane-backend"
title: "github.com/getarcaneapp/arcane/backend"
aliases:
  - "Go/github.com/getarcaneapp/arcane/backend"
  - "github.com/getarcaneapp/arcane/backend (Go)"
  - "pkg:golang/github.com/getarcaneapp/arcane/backend"
  - "backend"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/getarcaneapp/arcane/backend"
  advisories: 8
  high: 5
  moderate: 1
  critical: 2
  latest: "2026-05-28"
---

# github.com/getarcaneapp/arcane/backend

Security advisories reviewed by GitHub for the Go package github.com/getarcaneapp/arcane/backend: 8 advisories (2 critical, 5 high, 1 moderate), most recently published 2026-05-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgetarcaneapp%2Farcane%2Fbackend>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c3px-h233-h6fq](https://github.com/advisories/GHSA-c3px-h233-h6fq) (CVE-2026-47179) | HIGH | Arcane Has an Authenticated Arbitrary Host File Read via Docker Compose Include Directives | introduced 0, fixed 1.19.4 | 1.19.4 | 2026-05-28 |
| [GHSA-jpjh-jm2p-39hh](https://github.com/advisories/GHSA-jpjh-jm2p-39hh) (CVE-2026-47125) | HIGH | Arcane: Missing admin authorization on global variables endpoint | introduced 0, fixed 1.19.2 | 1.19.2 | 2026-05-23 |
| [GHSA-q2pj-8v84-9mh5](https://github.com/advisories/GHSA-q2pj-8v84-9mh5) (CVE-2026-45627) | HIGH | Arcane Backend: Unauthenticated reflected XSS via SVG color parameter enables admin account takeover | introduced 0, fixed 1.19.0 | 1.19.0 | 2026-05-18 |
| [GHSA-9mvm-4gwg-v8mp](https://github.com/advisories/GHSA-9mvm-4gwg-v8mp) (CVE-2026-45626) | MODERATE | Arcane Backend: OS Command Injection in Volume Browser ListDirectory via path query parameter | introduced 0, last_affected 1.18.1 |  | 2026-05-18 |
| [GHSA-7h26-hg47-p9hx](https://github.com/advisories/GHSA-7h26-hg47-p9hx) (CVE-2026-45625) | CRITICAL | Arcane Backend: Missing admin authorization on git repository endpoints allows non-admin users to exfiltrate stored Git credentials and tamper with GitOps configs | introduced 0, fixed 1.19.0 | 1.19.0 | 2026-05-18 |
| [GHSA-cxx3-hr75-4q96](https://github.com/advisories/GHSA-cxx3-hr75-4q96) (CVE-2026-42461) | HIGH | Arcane Vulnerable to Unauthenticated Disclosure of Custom Compose Template Content (incl. \`.env\` secrets) | introduced 0, fixed 1.18.0 | 1.18.0 | 2026-04-30 |
| [GHSA-ff24-4prj-gpmj](https://github.com/advisories/GHSA-ff24-4prj-gpmj) (CVE-2026-40242) | HIGH | Arcane has Unauthenticated SSRF with Conditional Response Reflection in Template Fetch Endpoint | introduced 0, fixed 1.17.3 | 1.17.3 | 2026-04-10 |
| [GHSA-gjqq-6r35-w3r8](https://github.com/advisories/GHSA-gjqq-6r35-w3r8) (CVE-2026-23520) | CRITICAL | Arcane Has a Command Injection in Arcane Updater Lifecycle Labels That Enables RCE | introduced 0, fixed 0.0.0-20260114065515-5a9c2f92e11f | 0.0.0-20260114065515-5a9c2f92e11f | 2026-01-15 |
