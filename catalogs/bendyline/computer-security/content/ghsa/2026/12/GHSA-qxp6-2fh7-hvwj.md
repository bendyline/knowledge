---
id: "ghsa-qxp6-2fh7-hvwj"
title: "GHSA-qxp6-2fh7-hvwj: node-tar: extract() from a gzip stream that fails partway throws from codecStream's 'data' handler and exits the process"
aliases:
  - "GHSA-qxp6-2fh7-hvwj"
  - "CVE-2026-162048"
order: 79738770
ghsa:
  id: "GHSA-qxp6-2fh7-hvwj"
  severity: "HIGH"
  published: "2026-12-29T20:14:48Z"
  modified: "2026-12-29T20:14:49Z"
  ecosystems:
    - "npm"
  packages:
    - "tar"
  cwes:
    - "CWE-248"
---

# GHSA-qxp6-2fh7-hvwj: node-tar: extract() from a gzip stream that fails partway throws from codecStream's 'data' handler and exits the process

| Field | Value |
| --- | --- |
| Advisory | GHSA-qxp6-2fh7-hvwj |
| Aliases | CVE-2026-162048 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-12-29T20:14:48Z |
| Modified | 2026-12-29T20:14:49Z |
| Reviewed by GitHub | 2026-12-29T20:14:48Z |
| Published by NVD | 2026-12-29T18:19:23Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | tar | introduced 8.0.0, fixed 8.1.5 | \<= 8.1.4 |

## Details

##### Summary

In `codecStream`, the zlib `'data'` handler pushes into the output `ReadableStream` controller without checking whether it's already finished. When the input of a gzip archive errors partway (an upload cut short and reset, or an origin that resets mid-download), the error path closes the output and destroys the zlib stream, but zlib can still emit one more `'data'` event. `output.enqueue(chunk)` then throws `ERR_INVALID_STATE` from an event handler. The caller can't catch it, even with `await extract(...)` inside try/catch, and the process exits. The `'end'` handler right below already checks `done`.

##### Where

- `'data'` handler with no `done` check: [src/server/codecs.ts L86-L92](https://github.com/isaacs/node-tar/blob/56b568e6212d3ac8512e306d1069cf7094f83f05/src/server/codecs.ts#L86-L92)
- `'end'` handler that does check: [L95-L97](https://github.com/isaacs/node-tar/blob/56b568e6212d3ac8512e306d1069cf7094f83f05/src/server/codecs.ts#L95-L97)

Same code in 8.0.0 through 8.1.3 and main. tar 7.x has no `codecStream`.

##### PoC

A service built on the README's `fetch` example (`extract({ input: (await fetch(url)).body, cwd })`) and an upload service that awaits `extract({ input, cwd })` inside try/catch. The origin or client sends a 20-file gzipped tar, all but the last 8 bytes, then resets the connection. Scripts and full output: https://gist.github.com/DicksonWu654/0ce689a576ba25579cbbe8b24264d9e5

Output from my run (trimmed), npm tar 8.1.2 in `node:24`:

```
===== B. ATTACK: README fetch example, origin sends all but 8 bytes then RST
GET /import -> HTTP 000
health after: curl exit 7 (connection refused)
TypeError [ERR_INVALID_STATE]: Invalid state: Controller is already closed
service: EXITED status=1
===== C. CONTROL: complete bodies
[server] upload #1: extracted OK
server: ALIVE
[service] import: extracted OK
service: ALIVE
===== F. RATE: 10 attacks each
upload input=web: exited 7/10
upload input=node: exited 7/10
```

It's a race on the last `'data'` event, so not every try kills it, but repeating the request does. An uncompressed tar with the same reset is rejected and handled.

##### Impact

One unauthenticated request (about 3 KB for an upload) stops any service that extracts gzip archives from a network stream with the documented API and default options.

##### Fix

Return early in the `'data'` handler once the stream is finished, the same as `'end'`:

```diff
   stream.on('data', (chunk: Uint8Array) => {
+    if (done) return
     first?.(chunk)
```
Reported by Dickson Wu (SEAL & CertiK).

## References

- WEB: <https://github.com/isaacs/node-tar/security/advisories/GHSA-qxp6-2fh7-hvwj>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-162048>
- WEB: <https://github.com/isaacs/node-tar/commit/96a6d96fea97e3f0d8f69b66a1f7d87834ab1f25>
- WEB: <https://gist.github.com/DicksonWu654/0ce689a576ba25579cbbe8b24264d9e5>
- PACKAGE: <https://github.com/isaacs/node-tar>
- WEB: <https://github.com/isaacs/node-tar/releases/tag/v8.1.5>
