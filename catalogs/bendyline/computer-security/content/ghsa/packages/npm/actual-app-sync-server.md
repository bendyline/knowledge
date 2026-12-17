---
id: "ghsa-package-npm-actual-app-sync-server"
title: "@actual-app/sync-server"
aliases:
  - "npm/@actual-app/sync-server"
  - "@actual-app/sync-server (npm)"
  - "pkg:npm/@actual-app/sync-server"
ghsaPackage:
  ecosystem: "npm"
  name: "@actual-app/sync-server"
  advisories: 8
  high: 3
  moderate: 4
  critical: 1
  latest: "2026-10-07"
---

# @actual-app/sync-server

Security advisories reviewed by GitHub for the npm package @actual-app/sync-server: 8 advisories (1 critical, 3 high, 4 moderate), most recently published 2026-10-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40actual-app%2Fsync-server>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-m62c-5q34-f3cf](../../2026/10/GHSA-m62c-5q34-f3cf.md) (CVE-2026-57449) | HIGH | Actual Sync Server: CORS Proxy GitHub API Allowlist Prefix Bypass Leaks Private Repositories Through the Server GitHub Token | introduced 0, fixed 26.7.0 | 26.7.0 | 2026-10-07 |
| [GHSA-cq9c-6w48-qmfg](https://github.com/advisories/GHSA-cq9c-6w48-qmfg) (CVE-2026-49229) | HIGH | @actual-app/sync-server: Disabled OpenID users keep access through existing session tokens | introduced 0, fixed 26.6.0 | 26.6.0 | 2026-06-22 |
| [GHSA-3f62-qv96-4p78](https://github.com/advisories/GHSA-3f62-qv96-4p78) (CVE-2026-46700) | MODERATE | @actual-app/sync-server's missing authorization on GET /secret/\:name allows non-admin OpenID users to enumerate admin-configured bank-sync secrets | introduced 0, fixed 26.6.0 | 26.6.0 | 2026-06-22 |
| [GHSA-prp4-2f49-fcgp](https://github.com/advisories/GHSA-prp4-2f49-fcgp) (CVE-2026-33318) | HIGH | Actual has Privilege Escalation via 'change-password' Endpoint on OpenID-Migrated Servers | introduced 0, fixed 26.4.0 | 26.4.0 | 2026-04-23 |
| [GHSA-27vg-33gh-4hwg](https://github.com/advisories/GHSA-27vg-33gh-4hwg) (CVE-2026-3089) | MODERATE | Actual Sync Server has an Authenticated Path Traversal | introduced 0, fixed 26.3.0 | 26.3.0 | 2026-03-10 |
| [GHSA-qmjj-p7m9-wjrv](https://github.com/advisories/GHSA-qmjj-p7m9-wjrv) (CVE-2026-27638) | MODERATE | @actual-app/sync-server: Missing authorization in sync endpoints allows cross-user budget file access in multi-user mode | introduced 0, fixed 26.2.1 | 26.2.1 | 2026-02-27 |
| [GHSA-m2cq-xjgm-f668](https://github.com/advisories/GHSA-m2cq-xjgm-f668) (CVE-2026-27584) | CRITICAL | ActualBudget server is Missing Authentication for SimpleFIN and Pluggy AI bank sync endpoints | introduced 0, fixed 26.2.1 | 26.2.1 | 2026-02-24 |
| [GHSA-xvp7-8vm8-xfxx](https://github.com/advisories/GHSA-xvp7-8vm8-xfxx) | MODERATE | Actual Sync-server Gocardless service is logging sensitive data including bearer tokens and account numbers | introduced 0, fixed 25.11.0 | 25.11.0 | 2025-10-20 |
