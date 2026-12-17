---
id: "ghsa-package-go-github.com-juev-nebula-mesh"
title: "github.com/juev/nebula-mesh"
aliases:
  - "Go/github.com/juev/nebula-mesh"
  - "github.com/juev/nebula-mesh (Go)"
  - "pkg:golang/github.com/juev/nebula-mesh"
  - "nebula-mesh"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/juev/nebula-mesh"
  advisories: 12
  high: 5
  low: 2
  moderate: 4
  critical: 1
  latest: "2026-06-26"
---

# github.com/juev/nebula-mesh

Security advisories reviewed by GitHub for the Go package github.com/juev/nebula-mesh: 12 advisories (1 critical, 5 high, 4 moderate, 2 low), most recently published 2026-06-26. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fjuev%2Fnebula-mesh>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c6v2-3ffm-vcmc](https://github.com/advisories/GHSA-c6v2-3ffm-vcmc) (CVE-2026-49258) | HIGH | Nebula Mesh: Web UI lacks ownership checks, enabling cross-operator access to hosts and networks (read, block, delete) | introduced 0, last_affected 0.3.4 |  | 2026-06-26 |
| [GHSA-v2jf-442r-6mjh](https://github.com/advisories/GHSA-v2jf-442r-6mjh) | LOW | nebula-mesh: Signed-poll nonce LRU is in-memory and bounded; replay survives restart + eviction | introduced 0, fixed 0.3.4 | 0.3.4 | 2026-06-26 |
| [GHSA-ghmh-jhmj-wcmf](https://github.com/advisories/GHSA-ghmh-jhmj-wcmf) | MODERATE | nebula-mesh's stores enrollment tokens unhashed in SQLite | introduced 0, fixed 0.3.2 | 0.3.2 | 2026-06-22 |
| [GHSA-6vgg-xhvh-38ff](https://github.com/advisories/GHSA-6vgg-xhvh-38ff) | LOW | nebula-mesh: POST /api/v1/hosts/\{id\}/mobile-bundle response lacks Cache-Control: no-store | introduced 0, fixed 0.3.2 | 0.3.2 | 2026-06-12 |
| [GHSA-9pg3-25fq-p6cc](https://github.com/advisories/GHSA-9pg3-25fq-p6cc) (CVE-2026-47768) | MODERATE | nebula-mesh: Newly-minted operator API key exposed in redirect URL (Referer, history, proxy logs) | introduced 0, fixed 0.3.2 | 0.3.2 | 2026-06-10 |
| [GHSA-rqfj-vv8r-xhqc](https://github.com/advisories/GHSA-rqfj-vv8r-xhqc) (CVE-2026-48058) | MODERATE | nebula-mesh: Session and OIDC state cookies lack the Secure attribute | introduced 0, fixed 0.3.2 | 0.3.2 | 2026-06-10 |
| [GHSA-8h84-fhqq-q58v](https://github.com/advisories/GHSA-8h84-fhqq-q58v) (CVE-2026-48025) | MODERATE | nebula-mesh: Decrypted CA private key persists in heap after signing | introduced 0, fixed 0.3.7 | 0.3.7 | 2026-06-10 |
| [GHSA-qm33-p5p9-f8vg](https://github.com/advisories/GHSA-qm33-p5p9-f8vg) (CVE-2026-47726) | HIGH | nebula-mesh: GET /api/v1/audit-log discloses all entries to any operator | introduced 0, fixed 0.3.2 | 0.3.2 | 2026-06-08 |
| [GHSA-273q-qgh5-wrj6](https://github.com/advisories/GHSA-273q-qgh5-wrj6) (CVE-2026-47725) | HIGH | nebula-mesh's web UI lacks CSRF tokens on /ui/\* mutating endpoints | introduced 0, fixed 0.3.3 | 0.3.3 | 2026-06-08 |
| [GHSA-598g-h2vc-h5vg](https://github.com/advisories/GHSA-598g-h2vc-h5vg) (CVE-2026-47724) | CRITICAL | nebula-mesh: API endpoints lack ownership checks, enabling cross-operator privilege escalation | introduced 0, fixed 0.3.4 | 0.3.4 | 2026-06-08 |
| [GHSA-w7w5-5gcp-38rw](https://github.com/advisories/GHSA-w7w5-5gcp-38rw) (CVE-2026-47723) | HIGH | nebula-mesh: Web UI and API responses lack security headers (CSP, X-Frame-Options, HSTS, etc.) | introduced 0, fixed 0.3.1 | 0.3.1 | 2026-06-08 |
| [GHSA-7hp6-g3pq-3pc3](https://github.com/advisories/GHSA-7hp6-g3pq-3pc3) (CVE-2026-47722) | HIGH | nebula-mesh: Host advanced overrides allow YAML injection into agent config.yml | introduced 0, fixed 0.3.2 | 0.3.2 | 2026-06-08 |
