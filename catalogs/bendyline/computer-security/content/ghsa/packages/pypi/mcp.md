---
id: "ghsa-package-pypi-mcp"
title: "mcp"
aliases:
  - "PyPI/mcp"
  - "mcp (PyPI)"
  - "pkg:pypi/mcp"
ghsaPackage:
  ecosystem: "PyPI"
  name: "mcp"
  advisories: 16
  high: 8
  moderate: 8
  latest: "2026-11-19"
---

# mcp

Security advisories reviewed by GitHub for the PyPI package mcp: 16 advisories (8 high, 8 moderate), most recently published 2026-11-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=mcp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qx49-fqc8-xw99](../../2026/11/GHSA-qx49-fqc8-xw99.md) (CVE-2026-115563) | HIGH | Model Context Protocol Python SDK: OAuth client could send credentials to an authorization server chosen by the MCP server | introduced 2.0.0a1, fixed 2.2.0 | 2.2.0 | 2026-11-19 |
| [GHSA-qx49-fqc8-xw99](../../2026/11/GHSA-qx49-fqc8-xw99.md) (CVE-2026-115563) | HIGH | Model Context Protocol Python SDK: OAuth client could send credentials to an authorization server chosen by the MCP server | introduced 1.9.1, fixed 1.30.0 | 1.30.0 | 2026-11-19 |
| [GHSA-w4fh-qvv9-3v23](https://github.com/advisories/GHSA-w4fh-qvv9-3v23) (CVE-2026-116684) | MODERATE | Model Context Protocol Python SDK: Server bearer-token authentication accepts tokens issued for a different resource server | introduced 2.0.0, fixed 2.2.0 | 2.2.0 | 2026-10-27 |
| [GHSA-w4fh-qvv9-3v23](https://github.com/advisories/GHSA-w4fh-qvv9-3v23) (CVE-2026-116684) | MODERATE | Model Context Protocol Python SDK: Server bearer-token authentication accepts tokens issued for a different resource server | introduced 1.10.0, fixed 1.30.0 | 1.30.0 | 2026-10-27 |
| [GHSA-5h93-6whr-6q8j](https://github.com/advisories/GHSA-5h93-6whr-6q8j) (CVE-2026-116685) | MODERATE | Model Context Protocol Python SDK: HTTP client transports followed cross-origin redirects carrying custom headers and bodies | introduced 2.0.0, fixed 2.2.0 | 2.2.0 | 2026-10-27 |
| [GHSA-5h93-6whr-6q8j](https://github.com/advisories/GHSA-5h93-6whr-6q8j) (CVE-2026-116685) | MODERATE | Model Context Protocol Python SDK: HTTP client transports followed cross-origin redirects carrying custom headers and bodies | introduced 1.8.0, fixed 1.30.0 | 1.30.0 | 2026-10-27 |
| [GHSA-rwrf-2pqf-9j8j](https://github.com/advisories/GHSA-rwrf-2pqf-9j8j) (CVE-2026-116686) | MODERATE | Model Context Protocol Python SDK: Client fetched server-chosen \$ref URLs while validating tool results against output schemas | introduced 2.0.0, fixed 2.2.0 | 2.2.0 | 2026-10-27 |
| [GHSA-rwrf-2pqf-9j8j](https://github.com/advisories/GHSA-rwrf-2pqf-9j8j) (CVE-2026-116686) | MODERATE | Model Context Protocol Python SDK: Client fetched server-chosen \$ref URLs while validating tool results against output schemas | introduced 1.10.0, fixed 1.30.0 | 1.30.0 | 2026-10-27 |
| [GHSA-84m7-p3x7-pcfv](https://github.com/advisories/GHSA-84m7-p3x7-pcfv) (CVE-2026-59951) | MODERATE | MCP Python SDK: Unbounded Session Accumulation in StreamableHTTP Transport Enables Resource Exhaustion | introduced 1.8.0, fixed 1.30.0 | 1.30.0 | 2026-10-15 |
| [GHSA-84m7-p3x7-pcfv](https://github.com/advisories/GHSA-84m7-p3x7-pcfv) (CVE-2026-59951) | MODERATE | MCP Python SDK: Unbounded Session Accumulation in StreamableHTTP Transport Enables Resource Exhaustion | introduced 2.0.0, fixed 2.2.0 | 2.2.0 | 2026-10-15 |
| [GHSA-vj7q-gjh5-988w](https://github.com/advisories/GHSA-vj7q-gjh5-988w) (CVE-2026-59950) | HIGH | MCP Python SDK: WebSocket server transport does not support Host/Origin validation | introduced 0, fixed 1.28.1 | 1.28.1 | 2026-07-16 |
| [GHSA-jpw9-pfvf-9f58](https://github.com/advisories/GHSA-jpw9-pfvf-9f58) (CVE-2026-52869) | HIGH | MCP Python SDK: HTTP transports serve session requests without verifying the authenticated principal | introduced 0, fixed 1.27.2 | 1.27.2 | 2026-07-16 |
| [GHSA-hvrp-rf83-w775](https://github.com/advisories/GHSA-hvrp-rf83-w775) (CVE-2026-52870) | HIGH | MCP Python SDK: Experimental task handlers allow any client to access and cancel other clients' tasks | introduced 1.23.0, fixed 1.27.2 | 1.27.2 | 2026-07-16 |
| [GHSA-9h52-p55h-vw2f](https://github.com/advisories/GHSA-9h52-p55h-vw2f) (CVE-2025-66416) | HIGH | Model Context Protocol (MCP) Python SDK does not enable DNS rebinding protection by default | introduced 0, fixed 1.23.0 | 1.23.0 | 2025-12-02 |
| [GHSA-3qhf-m339-9g5v](https://github.com/advisories/GHSA-3qhf-m339-9g5v) (CVE-2025-53366) | HIGH | MCP Python SDK vulnerability in the FastMCP Server causes validation error, leading to DoS | introduced 0, fixed 1.9.4 | 1.9.4 | 2025-07-04 |
| [GHSA-j975-95f5-7wqh](https://github.com/advisories/GHSA-j975-95f5-7wqh) (CVE-2025-53365) | HIGH | MCP Python SDK has Unhandled Exception in Streamable HTTP Transport, Leading to Denial of Service | introduced 0, fixed 1.10.0 | 1.10.0 | 2025-07-04 |
