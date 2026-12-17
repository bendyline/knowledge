---
id: "ghsa-7fcv-4hr6-54fw"
title: "GHSA-7fcv-4hr6-54fw: Mobile Next: HTTP server mode is reachable from the network without authentication"
aliases:
  - "GHSA-7fcv-4hr6-54fw"
  - "CVE-2026-108391"
order: 79738791
ghsa:
  id: "GHSA-7fcv-4hr6-54fw"
  severity: "HIGH"
  published: "2026-12-08T16:32:18Z"
  modified: "2026-12-08T16:32:19Z"
  ecosystems:
    - "npm"
  packages:
    - "@mobilenext/mobile-mcp"
  cwes:
    - "CWE-1327"
    - "CWE-306"
---

# GHSA-7fcv-4hr6-54fw: Mobile Next: HTTP server mode is reachable from the network without authentication

| Field | Value |
| --- | --- |
| Advisory | GHSA-7fcv-4hr6-54fw |
| Aliases | CVE-2026-108391 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:A/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1327](https://cwe.mitre.org/data/definitions/1327.html), [CWE-306](https://cwe.mitre.org/data/definitions/306.html) |
| Published | 2026-12-08T16:32:18Z |
| Modified | 2026-12-08T16:32:19Z |
| Reviewed by GitHub | 2026-12-08T16:32:18Z |
| Published by NVD | 2026-12-07T20:17:53Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @mobilenext/mobile-mcp | introduced 0, fixed 0.0.51 |  |

## Details

#### Summary

When mobile-mcp was started in SSE mode (`--port`), the Express server bound to all network interfaces (0.0.0.0) with no authentication or access controls. Any machine on the same network could connect and invoke every MCP tool, including installing apps, taking screenshots, typing arbitrary text and opening URLs on any attached mobile device.

SSE mode was opt-in via `--port`; the default stdio transport was not affected.

#### Details

`app.listen(port, callback)` was called without a host, so Express bound to `0.0.0.0` while the log message printed `localhost`. The `/mcp` endpoints had no middleware: no API key, bearer token, CORS restriction or IP allowlist.

```typescript
app.listen(port, () => {
    error(`mobile-mcp ${getAgentVersion()} sse server listening on http://localhost:${port}/mcp`);
});
```

#### PoC

```bash
# mobile-mcp started with: npx @mobilenext/mobile-mcp --port 3000
# from any machine on the same network:
curl -N http://<target-ip>:3000/mcp
curl -X POST "http://<target-ip>:3000/mcp" -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"mobile_take_screenshot","arguments":{"device":"<device-id>"}}}'
```

#### Impact

An attacker on the same network as a developer running mobile-mcp in SSE mode could, without credentials, capture screenshots of attached devices, install arbitrary apps, inject keystrokes and open attacker-controlled URLs.

#### Fix

Fixed in 0.0.51 (#306): `--port` was replaced by `--listen [host:]port`, which binds to `localhost` by default, and optional Bearer authentication was added via `MOBILEMCP_AUTH`. The SSE transport has since been replaced by Streamable HTTP.

## References

- WEB: <https://github.com/mobile-next/mobile-mcp/security/advisories/GHSA-7fcv-4hr6-54fw>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-108391>
- WEB: <https://github.com/mobile-next/mobile-mcp/pull/306>
- WEB: <https://github.com/mobile-next/mobile-mcp/commit/f223952d389910675a3db598cf5424520abbfc35>
- PACKAGE: <https://github.com/mobile-next/mobile-mcp>
- WEB: <https://github.com/mobile-next/mobile-mcp/releases/tag/0.0.51>
