---
id: "ghsa-package-go-github.com-modelcontextprotocol-registry"
title: "github.com/modelcontextprotocol/registry"
aliases:
  - "Go/github.com/modelcontextprotocol/registry"
  - "github.com/modelcontextprotocol/registry (Go)"
  - "pkg:golang/github.com/modelcontextprotocol/registry"
  - "registry"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/modelcontextprotocol/registry"
  advisories: 5
  low: 2
  moderate: 3
  latest: "2026-05-19"
---

# github.com/modelcontextprotocol/registry

Security advisories reviewed by GitHub for the Go package github.com/modelcontextprotocol/registry: 5 advisories (3 moderate, 2 low), most recently published 2026-05-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fmodelcontextprotocol%2Fregistry>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2v5f-5r6w-p67r](https://github.com/advisories/GHSA-2v5f-5r6w-p67r) (CVE-2026-45781) | LOW | MCP Registry: OCI validator skips ownership check on upstream rate limits | introduced 0, fixed 1.7.9 | 1.7.9 | 2026-05-19 |
| [GHSA-r48c-v28r-pf6v](https://github.com/advisories/GHSA-r48c-v28r-pf6v) (CVE-2026-44430) | MODERATE | MCP Registry has an unauthenticated SSRF: HTTP namespace verification dials 6to4 / NAT64 / site-local IPv6 addresses, bypassing private-address allowlist | introduced 0, fixed 1.7.7 | 1.7.7 | 2026-05-08 |
| [GHSA-rqv2-m695-f8j4](https://github.com/advisories/GHSA-rqv2-m695-f8j4) (CVE-2026-44429) | MODERATE | MCP Registry vulnerable to stored XSS in catalogue UI via attribute-quote breakout in publisher-controlled \`websiteUrl\` | introduced 0, fixed 1.7.7 | 1.7.7 | 2026-05-08 |
| [GHSA-95c3-6vvw-4mrq](https://github.com/advisories/GHSA-95c3-6vvw-4mrq) (CVE-2026-44428) | LOW | MCP Registry's GitHub OIDC tokens are replayable across registry deployments due to shared audience | introduced 0, fixed 1.7.6 | 1.7.6 | 2026-05-08 |
| [GHSA-v8vw-gw5j-w7m6](https://github.com/advisories/GHSA-v8vw-gw5j-w7m6) (CVE-2026-44427) | MODERATE | MCP Registry has open redirect via protocol-relative path in trailing-slash middleware | introduced 1.1.0, fixed 1.7.5 | 1.7.5 | 2026-05-08 |
