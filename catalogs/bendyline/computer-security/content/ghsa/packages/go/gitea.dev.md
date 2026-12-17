---
id: "ghsa-package-go-gitea.dev"
title: "gitea.dev"
aliases:
  - "Go/gitea.dev"
  - "gitea.dev (Go)"
  - "pkg:golang/gitea.dev"
ghsaPackage:
  ecosystem: "Go"
  name: "gitea.dev"
  advisories: 12
  critical: 1
  moderate: 9
  low: 1
  high: 1
  latest: "2026-09-08"
---

# gitea.dev

Security advisories reviewed by GitHub for the Go package gitea.dev: 12 advisories (1 critical, 1 high, 9 moderate, 1 low), most recently published 2026-09-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=gitea.dev>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rcr6-4jqh-j84m](https://github.com/advisories/GHSA-rcr6-4jqh-j84m) (CVE-2026-60004) (known exploited: [CVE-2026-60004](../../../kev/2026/CVE-2026-60004.md)) | CRITICAL | Gitea: Remote Code Execution via diffpatch Git Hook Installation | introduced 1.17.0, fixed 1.27.1 | 1.27.1 | 2026-09-08 |
| [GHSA-2wm4-vwp6-v7xc](https://github.com/advisories/GHSA-2wm4-vwp6-v7xc) (CVE-2026-59765) | MODERATE | Gitea: SSRF via Migration Asset Downloads Bypasses hostmatcher — Reads Internal Files and Cloud Metadata | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-h56g-4qw7-2mxg](https://github.com/advisories/GHSA-h56g-4qw7-2mxg) (CVE-2026-58431) | MODERATE | Gitea: Public-only API token restriction is not enforced on team API routes | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-prr9-9mp4-5gp2](https://github.com/advisories/GHSA-prr9-9mp4-5gp2) (CVE-2026-58427) | MODERATE | Gitea: Private org member list leaked via /members API endpoint — incomplete fix for PR #38145 | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-4xjf-493q-98p3](https://github.com/advisories/GHSA-4xjf-493q-98p3) (CVE-2026-56657) | MODERATE | Gitea SSH Key Parser Denial of Service | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-5ggr-2f2h-jmvm](https://github.com/advisories/GHSA-5ggr-2f2h-jmvm) (CVE-2026-58420) | MODERATE | Gitea: Local File Inclusion via file:// URI in Migration Restore | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-jr5x-6h83-wrxf](https://github.com/advisories/GHSA-jr5x-6h83-wrxf) (CVE-2026-58417) | MODERATE | Gitea: REST API exposes organization membership of private organizations to public | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-fj8v-hjwv-qm88](https://github.com/advisories/GHSA-fj8v-hjwv-qm88) (CVE-2026-58416) | MODERATE | Gitea: Fork-PR Actions task can read a third private repository via the collaborative-owner branch (missing fork-PR guard) | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-xv9x-fj9g-vj6h](https://github.com/advisories/GHSA-xv9x-fj9g-vj6h) (CVE-2026-58438) | LOW | Gitea: Cross-repository IDOR in issue-dependency removal lets an attacker tamper with and comment on private repos they cannot access | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-2m9v-5q2g-58vq](https://github.com/advisories/GHSA-2m9v-5q2g-58vq) (CVE-2026-28740) | HIGH | Gitea: Git LFS object reuse allows non-Code access to authorize private source objects | introduced 0, fixed 1.26.3 | 1.26.3 | 2026-07-21 |
| [GHSA-7p4h-3gxq-x3h3](https://github.com/advisories/GHSA-7p4h-3gxq-x3h3) (CVE-2026-56443) | MODERATE | Gitea: Token public-only scope bypassed on Limited-visibility owners (Repository + Package categories) — residual after CVE-2026-25714 / PR #37118 | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
| [GHSA-66m4-5jjr-2rg5](https://github.com/advisories/GHSA-66m4-5jjr-2rg5) (CVE-2026-58440) | MODERATE | Gitea: Webhooks created by a collaborator keep firing after their repo access is revoked → ongoing real-time exfiltration of private repo content | introduced 0, fixed 1.27.0 | 1.27.0 | 2026-07-21 |
