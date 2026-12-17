---
id: "ghsa-72fp-85cc-g945"
title: "GHSA-72fp-85cc-g945: node-tar crashes the process with an uncaught exception on a 4-byte zstd magic header when the Node runtime lacks native zstd"
aliases:
  - "GHSA-72fp-85cc-g945"
  - "CVE-2026-140241"
order: 79738797
ghsa:
  id: "GHSA-72fp-85cc-g945"
  severity: "HIGH"
  published: "2026-12-02T01:15:55Z"
  modified: "2026-12-02T01:15:55Z"
  ecosystems:
    - "npm"
  packages:
    - "tar"
  cwes:
    - "CWE-248"
    - "CWE-755"
---

# GHSA-72fp-85cc-g945: node-tar crashes the process with an uncaught exception on a 4-byte zstd magic header when the Node runtime lacks native zstd

| Field | Value |
| --- | --- |
| Advisory | GHSA-72fp-85cc-g945 |
| Aliases | CVE-2026-140241 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html), [CWE-755](https://cwe.mitre.org/data/definitions/755.html) |
| Published | 2026-12-02T01:15:55Z |
| Modified | 2026-12-02T01:15:55Z |
| Reviewed by GitHub | 2026-12-02T01:15:55Z |
| Published by NVD | 2026-12-01T18:17:28Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | tar | introduced 7.5.22, fixed 8.0.0 |  |

## Details

##### Summary
An unauthenticated remote-input denial of service allows a four-byte file to crash any process that lists or extracts it with node-tar's asynchronous file API, on any Node runtime without native zlib zstd support (Node 18.x, 20.x, 21.x, 22.0-22.14, 23.0-23.7, all of which satisfy the package's declared `engines: node >= 18`). node-tar's default-enabled compression sniffing detects the zstd magic (`28 b5 2f fd`) and constructs `new ZstdDecompress({})` with no error handling. On a runtime without the zstd binding, minizlib's constructor throws a `TypeError` synchronously inside the file-read stream's data callback, so the async `tar.t()` / `tar.x()` promise never settles and the exception is uncaught, killing the process.

##### Details
`Parser.write()` sniffs the first bytes of every input and, on the zstd magic, constructs the decompressor unguarded:

```ts
// src/parse.ts:547-550
this[UNZIP] =
  this[UNZIP] === undefined ? new Unzip({})
  : isZstd ? new ZstdDecompress({})   // throws TypeError on a runtime without native zstd
  : new BrotliDecompress({})
```

`minizlib`'s `ZlibBase` constructor throws `TypeError: Compression method not supported: ZstdDecompress` when `node:zlib` lacks the binding. Because this construction runs inside the file-read stream's `data` handler (`ReadStream.emit` -> `Unpack.write` -> `new ZstdDecompress`), the throw is not routed through the stream's `error` event or `Parser.abort()`. For the async file form (`tar.x({file})` / `tar.t({file})`), the throw escapes as an uncaught exception: the process dies, and a consumer's `try/catch` or `.catch()` cannot reach it because the returned promise never settles. `zlib.ZstdDecompress` was added in Node v23.8.0 and backported to v22.15.0; on those and later runtimes the class exists and the same 4-byte input is handled through the normal catchable error path instead.

##### PoC
Validated on the published npm package `tar@7.5.22` (and source main @ 2a22bfc). Vulnerable runtime: Node v20.20.2 (`node -e "console.log(typeof require('zlib').ZstdDecompress)"` prints `undefined`). Non-vulnerable control: Node v24.19.0.

```js
// npm i tar@7.5.22 ; node poc.cjs   (run on Node 20)
const { x } = require('tar'); const fs = require('fs')
fs.writeFileSync('/tmp/z4.tar', Buffer.from([0x28,0xb5,0x2f,0xfd,0x01,0x02,0x03,0x04]))
fs.rmSync('/tmp/z-out',{recursive:true,force:true}); fs.mkdirSync('/tmp/z-out')
let uncaught = null, settled = 'NEVER'
process.on('uncaughtException', e => uncaught = e.constructor.name + ': ' + e.message)
x({ cwd:'/tmp/z-out', file:'/tmp/z4.tar' }).then(()=>settled='RESOLVED').catch(()=>settled='REJECTED')
const ka = setInterval(()=>{},100)
setTimeout(()=>{ clearInterval(ka); console.log('uncaught:', uncaught); console.log('settled:', settled); process.exit(0) }, 3000)
```

Observed on Node v20.20.2 (zstd undefined):
```
uncaught: TypeError: Compression method not supported: ZstdDecompress
settled:  NEVER
```
Without the `uncaughtException` handler the process dies with the raw stack (frame: `at new ZstdDecompress ... at Unpack.write ... at FSReqCallback.wrapper [as oncomplete] (node:fs)`). On Node v24.19.0 the same file produces a clean catchable rejection (`TAR_ABORT` / `zlib: Dictionary mismatch`) and no crash. Synchronous mode and direct stream writes throw catchably from the caller's stack on all runtimes; only the async file API turns the throw into process death.

##### Impact
Availability-only denial of service via process crash. Four attacker-controlled bytes, with no tar structure, kill any pipeline on an affected Node runtime that lists or extracts an attacker-supplied archive through node-tar's async file API, including npm-style package installation and CI artifact processing. The impact is conditional on the Node version: it is present on Node 18.x, 20.x, 21.x, 22.0-22.14, and 23.0-23.7 (Node 20 is an Active LTS line in wide production use) and inert on Node 22.15+ / 23.8+ / 24+. Unauthenticated, remote, no user interaction.

## References

- WEB: <https://github.com/isaacs/node-tar/security/advisories/GHSA-72fp-85cc-g945>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-140241>
- WEB: <https://github.com/isaacs/node-tar/commit/73b352e0010d6c99794ea7374800816a46d3bdb2>
- PACKAGE: <https://github.com/isaacs/node-tar>
- WEB: <https://github.com/isaacs/node-tar/releases/tag/v8.0.0>
