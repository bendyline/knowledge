---
id: "ghsa-4p8p-pjpq-2w7h"
title: "GHSA-4p8p-pjpq-2w7h: tsParticles: Malformed JSON requests can terminate the @tsparticles/mcp-server HTTP process"
aliases:
  - "GHSA-4p8p-pjpq-2w7h"
  - "CVE-2026-76892"
order: 79738890
ghsa:
  id: "GHSA-4p8p-pjpq-2w7h"
  severity: "HIGH"
  published: "2026-11-09T21:13:55Z"
  modified: "2026-11-09T21:13:55Z"
  ecosystems:
    - "npm"
  packages:
    - "@tsparticles/mcp-server"
  cwes:
    - "CWE-248"
---

# GHSA-4p8p-pjpq-2w7h: tsParticles: Malformed JSON requests can terminate the @tsparticles/mcp-server HTTP process

| Field | Value |
| --- | --- |
| Advisory | GHSA-4p8p-pjpq-2w7h |
| Aliases | CVE-2026-76892 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-11-09T21:13:55Z |
| Modified | 2026-11-09T21:13:55Z |
| Reviewed by GitHub | 2026-11-09T21:13:55Z |
| Published by NVD | 2026-11-04T23:17:58Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @tsparticles/mcp-server | introduced 0, fixed 4.3.1 | \<= 4.3.0 |

## Details

#### Summary

The HTTP mode of `@tsparticles/mcp-server` parses incoming `/mcp` request bodies with `JSON.parse()` outside a request-local error boundary. A single malformed JSON request causes the async request handler to throw and terminates the Node.js process.

This was verified on `v4.3.0` at commit `0266d469aa2d719cb66a9c6bf09aded4186ec17c`. Version `4.3.1` appears to fix this by returning HTTP 400 for invalid JSON.

#### Affected Code

The vulnerable handler is:

    if (req.method === "POST" && req.url === "/mcp") {
      const body = await new Promise<string>((resolve, reject) => {
        const chunks: Buffer[] = [];
        req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
        req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
        req.on("error", reject);
      });

      const parsedBody = body ? JSON.parse(body) : undefined;
      await transport.handleRequest(req, res, parsedBody);
    }

The `JSON.parse()` call is not wrapped in `try/catch`.

#### Reproduction

Start the HTTP server and send this malformed request:

    POST /mcp HTTP/1.1
    Content-Type: application/json
    Mcp-Protocol-Version: 2025-11-25

    {"jsonrpc":

Observed result in 3 out of 3 runs:

    exit_code=1
    SyntaxError: Unexpected end of JSON input
    at Server.<anonymous> (integrations/mcp-server/src/index.ts:407:38)

#### Impact

An unauthenticated remote attacker can terminate the exposed MCP process with a single malformed request. The service remains unavailable until restarted by an external supervisor.

#### Recommendation

Wrap request parsing in a local `try/catch` and return a bounded HTTP 400 response such as:

    {"error":"Invalid JSON"}

The process should remain alive after malformed requests.

## References

- WEB: <https://github.com/tsparticles/tsparticles/security/advisories/GHSA-4p8p-pjpq-2w7h>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-76892>
- WEB: <https://github.com/tsparticles/tsparticles/pull/5875>
- WEB: <https://github.com/tsparticles/tsparticles/commit/25fb70e7f527a91568adaef576570289083f243b>
- PACKAGE: <https://github.com/tsparticles/tsparticles>
