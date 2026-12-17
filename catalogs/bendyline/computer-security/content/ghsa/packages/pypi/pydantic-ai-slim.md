---
id: "ghsa-package-pypi-pydantic-ai-slim"
title: "pydantic-ai-slim"
aliases:
  - "PyPI/pydantic-ai-slim"
  - "pydantic-ai-slim (PyPI)"
  - "pkg:pypi/pydantic-ai-slim"
ghsaPackage:
  ecosystem: "PyPI"
  name: "pydantic-ai-slim"
  advisories: 24
  high: 5
  moderate: 15
  low: 4
  latest: "2026-10-08"
---

# pydantic-ai-slim

Security advisories reviewed by GitHub for the PyPI package pydantic-ai-slim: 24 advisories (5 high, 15 moderate, 4 low), most recently published 2026-10-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=pydantic-ai-slim>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6fqq-452j-qhrp](../../2026/10/GHSA-6fqq-452j-qhrp.md) (CVE-2026-107286) | HIGH | Pydantic AI: Concurrency-limited models can keep their slot when a streamed request ends early | introduced 2.10.0, fixed 2.53.0 | 2.53.0 | 2026-10-08 |
| [GHSA-v36g-jcw9-x7cw](https://github.com/advisories/GHSA-v36g-jcw9-x7cw) (CVE-2026-107287) | MODERATE | Pydantic AI: Excessive resource use when local web fetching converts nested HTML | introduced 1.77.0, fixed 1.107.7 | 1.107.7 | 2026-10-08 |
| [GHSA-v36g-jcw9-x7cw](https://github.com/advisories/GHSA-v36g-jcw9-x7cw) (CVE-2026-107287) | MODERATE | Pydantic AI: Excessive resource use when local web fetching converts nested HTML | introduced 2.0.0b1, fixed 2.52.0 | 2.52.0 | 2026-10-08 |
| [GHSA-q2xc-rrxj-58x9](https://github.com/advisories/GHSA-q2xc-rrxj-58x9) (CVE-2026-107292) | MODERATE | Pydantic AI Web chat UI (\`Agent.to_web()\`, \`clai web\`): the local chat endpoint does not validate the \`Host\` header | introduced 1.34.0, fixed 1.107.5 | 1.107.5 | 2026-10-08 |
| [GHSA-q2xc-rrxj-58x9](https://github.com/advisories/GHSA-q2xc-rrxj-58x9) (CVE-2026-107292) | MODERATE | Pydantic AI Web chat UI (\`Agent.to_web()\`, \`clai web\`): the local chat endpoint does not validate the \`Host\` header | introduced 2.0.0b1, fixed 2.30.0 | 2.30.0 | 2026-10-08 |
| [GHSA-h4xc-3qfq-jf93](../../2026/10/GHSA-h4xc-3qfq-jf93.md) (CVE-2026-107295) | HIGH | Pydantic AI Web chat UI (\`Agent.to_web()\`, \`clai web\`): a website visited by the developer can trigger agent runs and server-side tool execution on the local chat endpoint | introduced 1.34.0, fixed 1.107.4 | 1.107.4 | 2026-10-08 |
| [GHSA-h4xc-3qfq-jf93](../../2026/10/GHSA-h4xc-3qfq-jf93.md) (CVE-2026-107295) | HIGH | Pydantic AI Web chat UI (\`Agent.to_web()\`, \`clai web\`): a website visited by the developer can trigger agent runs and server-side tool execution on the local chat endpoint | introduced 2.0.0b1, fixed 2.28.0 | 2.28.0 | 2026-10-08 |
| [GHSA-3gh4-cghq-f8v4](https://github.com/advisories/GHSA-3gh4-cghq-f8v4) (CVE-2026-107293) | LOW | Pydantic AI OpenTelemetry instrumentation: retry prompt content is not redacted when \`include_content=False\` | introduced 0.3.4, fixed 1.107.4 | 1.107.4 | 2026-10-08 |
| [GHSA-3gh4-cghq-f8v4](https://github.com/advisories/GHSA-3gh4-cghq-f8v4) (CVE-2026-107293) | LOW | Pydantic AI OpenTelemetry instrumentation: retry prompt content is not redacted when \`include_content=False\` | introduced 2.0.0b1, fixed 2.27.1 | 2.27.1 | 2026-10-08 |
| [GHSA-v2xh-2vp8-57h8](https://github.com/advisories/GHSA-v2xh-2vp8-57h8) (CVE-2026-107294) | MODERATE | Pydantic AI: Unbounded memory use when downloading remote content via web_fetch or FileUrl | introduced 1.77.0, fixed 1.107.2 | 1.107.2 | 2026-10-08 |
| [GHSA-v2xh-2vp8-57h8](https://github.com/advisories/GHSA-v2xh-2vp8-57h8) (CVE-2026-107294) | MODERATE | Pydantic AI: Unbounded memory use when downloading remote content via web_fetch or FileUrl | introduced 2.0.0b1, fixed 2.24.0 | 2.24.0 | 2026-10-08 |
| [GHSA-fpf4-vwcp-v4hp](https://github.com/advisories/GHSA-fpf4-vwcp-v4hp) (CVE-2026-107290) | MODERATE | Pydantic AI: Event loop blocked by quadratic title extraction in \`web_fetch\` | introduced 1.77.0, fixed 1.107.6 | 1.107.6 | 2026-10-08 |
| [GHSA-fpf4-vwcp-v4hp](https://github.com/advisories/GHSA-fpf4-vwcp-v4hp) (CVE-2026-107290) | MODERATE | Pydantic AI: Event loop blocked by quadratic title extraction in \`web_fetch\` | introduced 2.0.0b1, fixed 2.44.0 | 2.44.0 | 2026-10-08 |
| [GHSA-4x9p-g9wm-8q7f](https://github.com/advisories/GHSA-4x9p-g9wm-8q7f) (CVE-2026-107291) | LOW | Pydantic AI OpenTelemetry instrumentation: exception events on tool and agent run spans include content when \`include_content=False\` | introduced 0.3.4, fixed 1.107.6 | 1.107.6 | 2026-10-08 |
| [GHSA-4x9p-g9wm-8q7f](https://github.com/advisories/GHSA-4x9p-g9wm-8q7f) (CVE-2026-107291) | LOW | Pydantic AI OpenTelemetry instrumentation: exception events on tool and agent run spans include content when \`include_content=False\` | introduced 2.0.0b1, fixed 2.44.0 | 2.44.0 | 2026-10-08 |
| [GHSA-vmxc-h2x2-jmf3](https://github.com/advisories/GHSA-vmxc-h2x2-jmf3) (CVE-2026-107289) | MODERATE | Pydantic AI: SSRF cloud-metadata blocklist bypass via IPv6 zone identifiers | introduced 1.56.0, fixed 1.107.6 | 1.107.6 | 2026-10-08 |
| [GHSA-vmxc-h2x2-jmf3](https://github.com/advisories/GHSA-vmxc-h2x2-jmf3) (CVE-2026-107289) | MODERATE | Pydantic AI: SSRF cloud-metadata blocklist bypass via IPv6 zone identifiers | introduced 2.0.0b1, fixed 2.44.0 | 2.44.0 | 2026-10-08 |
| [GHSA-h7p7-w5gc-xj3w](https://github.com/advisories/GHSA-h7p7-w5gc-xj3w) (CVE-2026-54249) | MODERATE | Pydantic AI: Unvalidated UploadedFile references in UI adapters allow server-side file access using the application's credentials | introduced 1.65.0, fixed 1.106.0 | 1.106.0 | 2026-08-13 |
| [GHSA-h7p7-w5gc-xj3w](https://github.com/advisories/GHSA-h7p7-w5gc-xj3w) (CVE-2026-54249) | MODERATE | Pydantic AI: Unvalidated UploadedFile references in UI adapters allow server-side file access using the application's credentials | introduced 2.0.0b1, fixed 2.0.0b6 | 2.0.0b6 | 2026-08-13 |
| [GHSA-cg7w-rg45-pc59](https://github.com/advisories/GHSA-cg7w-rg45-pc59) (CVE-2026-48782) | MODERATE | pydantic-ai: SSRF blocklist bypass via IPv4-compatible, SIIT/IVI, and local NAT64 IPv6 addresses (incomplete fix of CVE-2026-46678) | introduced 1.56.0, fixed 1.102.0 | 1.102.0 | 2026-06-26 |
| [GHSA-cg7w-rg45-pc59](https://github.com/advisories/GHSA-cg7w-rg45-pc59) (CVE-2026-48782) | MODERATE | pydantic-ai: SSRF blocklist bypass via IPv4-compatible, SIIT/IVI, and local NAT64 IPv6 addresses (incomplete fix of CVE-2026-46678) | introduced 2.0.0b1, fixed 2.0.0b3 | 2.0.0b3 | 2026-06-26 |
| [GHSA-cqp8-fcvh-x7r3](https://github.com/advisories/GHSA-cqp8-fcvh-x7r3) (CVE-2026-46678) | MODERATE | Pydantic AI: SSRF cloud-metadata blocklist bypass via IPv4-mapped IPv6 (Incomplete fix of CVE-2026-25580) | introduced 1.56.0, fixed 1.99.0 | 1.99.0 | 2026-05-21 |
| [GHSA-wjp5-868j-wqv7](https://github.com/advisories/GHSA-wjp5-868j-wqv7) (CVE-2026-25640) | HIGH | Pydantic AI has Stored XSS via Path Traversal in Web UI CDN URL | introduced 1.34.0, fixed 1.51.0 | 1.51.0 | 2026-02-06 |
| [GHSA-2jrp-274c-jhv3](https://github.com/advisories/GHSA-2jrp-274c-jhv3) (CVE-2026-25580) | HIGH | Pydantic AI has Server-Side Request Forgery (SSRF) in URL Download Handling | introduced 0.0.26, fixed 1.56.0 | 1.56.0 | 2026-02-06 |
