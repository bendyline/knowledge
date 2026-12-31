---
id: "ghsa-package-pypi-mcp-atlassian"
title: "mcp-atlassian"
aliases:
  - "PyPI/mcp-atlassian"
  - "mcp-atlassian (PyPI)"
  - "pkg:pypi/mcp-atlassian"
ghsaPackage:
  ecosystem: "PyPI"
  name: "mcp-atlassian"
  advisories: 30
  high: 19
  moderate: 9
  critical: 2
  latest: "2026-09-22"
---

# mcp-atlassian

Security advisories reviewed by GitHub for the PyPI package mcp-atlassian: 30 advisories (2 critical, 19 high, 9 moderate), most recently published 2026-09-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=mcp-atlassian>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-93xw-j965-9mx3](https://github.com/advisories/GHSA-93xw-j965-9mx3) (CVE-2026-77258) | HIGH | MCP Atlassian: Arbitrary file read/exfiltration via upload_attachment missing validate_safe_path() | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-g5xv-mhgm-v5f6](https://github.com/advisories/GHSA-g5xv-mhgm-v5f6) (CVE-2026-77250) | MODERATE | MCP Atlassian: OAuth fallback token storage writes plaintext access and refresh tokens with group-readable permissions | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-v9m3-wfh8-5646](https://github.com/advisories/GHSA-v9m3-wfh8-5646) (CVE-2026-77249) | MODERATE | MCP Atlassian: Incomplete fix for GHSA-7r34-79r5-rcc9: redirect-based SSRF via unhooked requests session in Jira user-permission lookup | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-f6pj-qv47-g96w](https://github.com/advisories/GHSA-f6pj-qv47-g96w) (CVE-2026-77247) | HIGH | MCP Atlassian: Arbitrary server-local file upload to Jira/Confluence attachments via unrestricted file_path parameters | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-wrhw-j3f9-8vc6](https://github.com/advisories/GHSA-wrhw-j3f9-8vc6) (CVE-2026-77244) | CRITICAL | \[mcp-atlassian\] Authentication bypass in HTTP transport: AtlassianOpaqueTokenVerifier accepts any non-empty token | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-hgcf-4mq8-5266](https://github.com/advisories/GHSA-hgcf-4mq8-5266) (CVE-2026-77274) | HIGH | MCP Atlassian: SSRF Protection Bypass | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-6vmq-24h2-pj7j](https://github.com/advisories/GHSA-6vmq-24h2-pj7j) (CVE-2026-77271) | HIGH | MCP Atlassian: Incomplete path traversal fix allows intra-CWD module overwrite and RCE (bypass of GHSA-xjgw-4wvw-rgm4) | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-5wf4-jqxh-8gm3](https://github.com/advisories/GHSA-5wf4-jqxh-8gm3) (CVE-2026-77267) | HIGH | mcp-atlassian has an incomplete SSRF remediation | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-g2r2-3j32-j27x](https://github.com/advisories/GHSA-g2r2-3j32-j27x) (CVE-2026-77272) | MODERATE | MCP Atlassian: Reflected XSS in OAuth Setup Callback Handler | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-p6hp-93wp-fh6p](https://github.com/advisories/GHSA-p6hp-93wp-fh6p) (CVE-2026-77262) | HIGH | MCP Atlassian: Path Traversal / Arbitrary File Read in confluence_upload_attachment MCP tool (incomplete fix of GHSA-xjgw-4wvw-rgm4) | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-4596-2p6p-28cv](https://github.com/advisories/GHSA-4596-2p6p-28cv) (CVE-2026-77268) | MODERATE | MCP Atlassian: Insecure File Permissions on OAuth Token Storage | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-6cr4-ccf3-x7h4](https://github.com/advisories/GHSA-6cr4-ccf3-x7h4) (CVE-2026-77259) | HIGH | MCP Atlassian: Arbitrary file read via confluence_upload_attachment allows exfiltration of server credentials | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-6529-c226-h328](https://github.com/advisories/GHSA-6529-c226-h328) (CVE-2026-77261) | HIGH | MCP Atlassian: SSRF redirect protection missing for basic-auth and OAuth authentication branches | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-f26r-j276-ggg4](https://github.com/advisories/GHSA-f26r-j276-ggg4) (CVE-2026-77270) | MODERATE | MCP Atlassian: Arbitrary File Read via Upload Attachment Tools | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-49xv-9743-pw8w](https://github.com/advisories/GHSA-49xv-9743-pw8w) (CVE-2026-77265) | MODERATE | MCP Atlassian: SSRF via DNS Rebinding in Header-Based Authentication Flow | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-mfv2-4wvm-9pgp](https://github.com/advisories/GHSA-mfv2-4wvm-9pgp) (CVE-2026-77266) | MODERATE | MCP Atlassian: Path traversal in upload_attachment allows arbitrary file read and exfiltration via MCP tool call | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-h7wj-5v37-59r2](https://github.com/advisories/GHSA-h7wj-5v37-59r2) (CVE-2026-77269) | MODERATE | MCP Atlassian: Path traversal in upload_attachment allows arbitrary file read (incomplete fix for CVE-2026-27825) | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-f4p7-qx46-wc5j](https://github.com/advisories/GHSA-f4p7-qx46-wc5j) (CVE-2026-77260) | HIGH | MCP Atlassian: Arbitrary local file READ via unconstrained file_path in upload_attachment (Confluence + Jira) | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-mrq8-fv7v-hhjg](https://github.com/advisories/GHSA-mrq8-fv7v-hhjg) (CVE-2026-77257) | HIGH | MCP Atlassian: HTTP upload tools accept arbitrary server-local file paths | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-3r68-hf9h-887v](https://github.com/advisories/GHSA-3r68-hf9h-887v) (CVE-2026-77243) | HIGH | MCP Atlassian: ENABLED_TOOLS / Toolset authorization bypass | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-2xj6-xx86-cwwc](https://github.com/advisories/GHSA-2xj6-xx86-cwwc) (CVE-2026-77255) | HIGH | MCP Atlassian: Arbitrary File Read & Exfiltration (Confused Deputy) in JIRA update_issue | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-vc25-24vv-fxxm](https://github.com/advisories/GHSA-vc25-24vv-fxxm) (CVE-2026-77253) | HIGH | MCP Atlassian: Jira and Confluence attachment upload tools can read arbitrary server-local files | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-w66g-j6c4-hcfc](https://github.com/advisories/GHSA-w66g-j6c4-hcfc) (CVE-2026-77251) | HIGH | MCP Atlassian: JIRA_PROJECTS_FILTER / CONFLUENCE_SPACES_FILTER allow forbidden-project content exfiltration (one LIVE-proven on Atlassian Cloud) | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-wv8v-v4c5-v75j](https://github.com/advisories/GHSA-wv8v-v4c5-v75j) (CVE-2026-77246) | HIGH | MCP Atlassian: MCP HTTP Client Server-Local File Exfiltration via Unvalidated Attachment Upload Path | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-cc5h-2pwp-pvcc](https://github.com/advisories/GHSA-cc5h-2pwp-pvcc) (CVE-2026-77248) | HIGH | MCP Atlassian: Unauthenticated arbitrary local file read via upload_attachment file_path, chained with missing auth on streamable-http transport | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-09-22 |
| [GHSA-g5r6-gv6m-f5jv](https://github.com/advisories/GHSA-g5r6-gv6m-f5jv) (CVE-2026-73498) | HIGH | mcp-atlassian: Arbitrary file read via missing path validation in confluence_upload_attachment | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-07-10 |
| [GHSA-wm45-qh3g-v83f](https://github.com/advisories/GHSA-wm45-qh3g-v83f) | HIGH | mcp-atlassian: Arbitrary server-side file read via attachment upload | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-07-10 |
| [GHSA-489g-7rxv-6c8q](https://github.com/advisories/GHSA-489g-7rxv-6c8q) | MODERATE | MCP Atlassian: DNS-rebinding TOCTOU bypass of the SSRF fix (CVE-2026-27826) | introduced 0, fixed 0.22.0 | 0.22.0 | 2026-07-10 |
| [GHSA-xjgw-4wvw-rgm4](https://github.com/advisories/GHSA-xjgw-4wvw-rgm4) (CVE-2026-27825) | CRITICAL | MCP Atlassian has an arbitrary file write leading to arbitrary code execution via unconstrained download_path in confluence_download_attachment | introduced 0, fixed 0.17.0 | 0.17.0 | 2026-03-10 |
| [GHSA-7r34-79r5-rcc9](https://github.com/advisories/GHSA-7r34-79r5-rcc9) (CVE-2026-27826) | HIGH | MCP Atlassian has SSRF via unvalidated X-Atlassian-Jira-Url / X-Atlassian-Confluence-Url headers | introduced 0, fixed 0.17.0 | 0.17.0 | 2026-03-10 |
