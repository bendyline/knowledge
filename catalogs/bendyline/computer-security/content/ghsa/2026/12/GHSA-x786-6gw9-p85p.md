---
id: "ghsa-x786-6gw9-p85p"
title: "GHSA-x786-6gw9-p85p: Node.js: V8's JSON parser has a use-after-free"
aliases:
  - "GHSA-x786-6gw9-p85p"
  - "CVE-2026-143945"
order: 79738782
ghsa:
  id: "GHSA-x786-6gw9-p85p"
  severity: "CRITICAL"
  published: "2026-12-17T21:34:47Z"
  modified: "2026-12-18T19:42:51Z"
  ecosystems:
    - "npm"
  packages:
    - "node"
  cwes:
    - "CWE-416"
---

# GHSA-x786-6gw9-p85p: Node.js: V8's JSON parser has a use-after-free

| Field | Value |
| --- | --- |
| Advisory | GHSA-x786-6gw9-p85p |
| Aliases | CVE-2026-143945 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-416](https://cwe.mitre.org/data/definitions/416.html) |
| Published | 2026-12-17T21:34:47Z |
| Modified | 2026-12-18T19:42:51Z |
| Reviewed by GitHub | 2026-12-18T19:42:50Z |
| Published by NVD | 2026-12-17T19:18:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | node | introduced 26.0.0, fixed 26.15.1 |  |

## Details

A use-after-free in the JSON parser of V8, the JavaScript engine bundled with Node.js, lets malformed input corrupt process memory. When JSON.parse() rejects certain deeply nested, malformed documents, the iterative parser in JsonParser::ParseJsonValue() returns early from several syntax error paths without unwinding its continuation stack, so the per-level HandleScopes are closed out of order and a handle block that is still in use is released and later reused. The call throws a SyntaxError as expected, and catching it does not help, but the process keeps running with corrupted memory. A remote, unauthenticated attacker who can send JSON to an application, for example through a request body parsed with JSON.parse() or a framework JSON body parser, can crash the process and, as demonstrated to the project, execute arbitrary code. This vulnerability affects Node.js 26.x.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-143945>
- WEB: <https://github.com/v8/v8/commit/c00d450dc6098c50b94569ec8ae8a5c0ca77cb7f>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/aredridel/node-bin-gen>
- WEB: <https://github.com/badrelhouari/cve-2026-143945>
- WEB: <https://issues.chromium.org/issues/567483993>
- WEB: <https://news.ycombinator.com/item?id=50940790>
- WEB: <https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability>
- WEB: <http://www.openwall.com/lists/oss-security/2026/12/17/12>
- WEB: <http://www.openwall.com/lists/oss-security/2026/12/17/13>
