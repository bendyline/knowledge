---
id: "ghsa-98v3-7xjr-fg83"
title: "GHSA-98v3-7xjr-fg83: node-tar async extraction deadlocks permanently when an entry's linkpath is a hierarchical relative of its own path"
aliases:
  - "GHSA-98v3-7xjr-fg83"
  - "CVE-2026-140251"
order: 79738797
ghsa:
  id: "GHSA-98v3-7xjr-fg83"
  severity: "HIGH"
  published: "2026-12-02T00:50:20Z"
  modified: "2026-12-02T00:50:20Z"
  ecosystems:
    - "npm"
  packages:
    - "tar"
  cwes:
    - "CWE-667"
    - "CWE-833"
---

# GHSA-98v3-7xjr-fg83: node-tar async extraction deadlocks permanently when an entry's linkpath is a hierarchical relative of its own path

| Field | Value |
| --- | --- |
| Advisory | GHSA-98v3-7xjr-fg83 |
| Aliases | CVE-2026-140251 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-667](https://cwe.mitre.org/data/definitions/667.html), [CWE-833](https://cwe.mitre.org/data/definitions/833.html) |
| Published | 2026-12-02T00:50:20Z |
| Modified | 2026-12-02T00:50:20Z |
| Reviewed by GitHub | 2026-12-02T00:50:20Z |
| Published by NVD | 2026-12-01T19:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | tar | introduced 7.5.22, fixed 8.0.0 |  |

## Details

##### Summary
An unauthenticated remote-input denial of service allows a crafted tar archive of about 1.5 KB to permanently and silently hang node-tar's default asynchronous extraction. When a `Link` or `SymbolicLink` entry has a `linkpath` that is an ancestor (or descendant) directory of the entry's own `path`, the internal path-reservation queue enters an unsatisfiable state. The promise returned by `tar.x()` / `tar.extract()` never resolves or rejects, the stream never emits `end` / `finish` / `close`, and no warning is raised. Every entry after the poison entry is silently skipped.

##### Details
Async `Unpack` serialises filesystem work through `PathReservations` (`src/path-reservations.ts`). `reserve([entry.path, entry.linkpath], fn)` registers each reserved path as a plain function at that path's queue key, and every ancestor directory of each path as a `Set<Handler>` at that directory's queue key.

`check(fn)` (src/path-reservations.ts:114-120) only schedules `fn` when it is the head function of every path queue AND the head of every directory queue is a `Set` that contains `fn`:

```ts
check(fn) {
  const { paths, dirs } = this.#getQueues(fn)
  return (
    paths.every(q => q && q[0] === fn) &&
    dirs.every(q => q && q[0] instanceof Set && q[0].has(fn))
  )
}
```

When one of the two reserved strings is an ancestor directory of the other, the same queue key is written twice: once as a function head (the path reservation, src/path-reservations.ts:65-72) and once as a directory `Set` (the dir reservation, src/path-reservations.ts:73-85). For a hardlink `a/b` whose linkpath is `a`, key `a` first receives `[fn]` (function head), then the dir loop appends a `Set` behind it, giving `[fn, Set([fn])]`. `check()` then requires `q[0] instanceof Set` at key `a`, but `q[0]` is the function `fn`, so `check()` is permanently false. `#run(fn)` never fires, `[CHECKFS2]` never executes, the `[PENDING]` counter never drains, and `[MAYBECLOSE]` never completes the stream.

The collision can be introduced by three independent, attacker-controlled routes, all validated:
1. A literal `Link` / `SymbolicLink` header whose `linkpath` is a hierarchical relative of its `path`.
2. A PAX extended-header `linkpath` record attached to a plain `File` entry (the "linkpath forbidden" check runs on the raw header before PAX fields are applied, so a File can carry a linkpath). See advisory 03.
3. A GNU long-linkname (`K` / `NextFileHasLongLinkpath`) entry assigning a hierarchical linkpath to the following link entry.

Synchronous extraction bypasses reservations and is unaffected. Windows is unaffected because reservations are globally serialised there under a single key (`'win32 parallelization disabled'`, src/path-reservations.ts:53-55).

##### PoC
Validated on `president-xd/node-tar` main @ 2a22bfc (version 7.5.22) and against the published npm package `tar@7.5.22`, on Linux, Node v24.19.0.

```js
// npm i tar@7.5.22 ; node poc.cjs
const { Header, x } = require('tar')
const fs = require('fs')
const dir = '/tmp/resv-hang'; fs.rmSync(dir, {recursive:true, force:true}); fs.mkdirSync(dir, {recursive:true})
const b = Buffer.alloc(512)
new Header({ path: 'a/b', type: 'Link', linkpath: 'a', size: 0, mode: 0o644 }).encode(b, 0) // linkpath 'a' is ancestor of 'a/b'
fs.writeFileSync(dir + '/poison.tar', Buffer.concat([b, Buffer.alloc(1024)]))
let settled = 'NEVER'
x({ cwd: dir, file: dir + '/poison.tar' }).then(() => settled='RESOLVED').catch(() => settled='REJECTED')
const keepalive = setInterval(() => {}, 100) // hold the loop open so an unsettled promise is a true hang
setTimeout(() => { clearInterval(keepalive); console.log('result:', settled); process.exit(0) }, 4000)
```

Observed output:
```
result: NEVER      // no warning, no resolution, no rejection
```
Control archive with `linkpath: 'c'` (a sibling, not a hierarchical relative) resolves in the same harness with a single `TAR_ENTRY_ERROR` warning. The PAX-linkpath route (`14 linkpath=a\n` before a `File` at `a/b`) and the GNU `K` route both hang identically; their sibling controls both resolve.

##### Impact
Availability-only denial of service (no confidentiality or integrity effect, no extraction outside the target directory). Any pipeline that uses node-tar's default asynchronous extraction on POSIX and awaits completion can be wedged forever by a small crafted archive: npm and CI package installation, artifact processing, bundlers, and any service that extracts third-party tarballs. Impact is a permanent silent hang, with all subsequent entries in the archive never extracted. Unauthenticated, remote, no user interaction.

## References

- WEB: <https://github.com/isaacs/node-tar/security/advisories/GHSA-98v3-7xjr-fg83>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-140251>
- WEB: <https://github.com/isaacs/node-tar/commit/73b352e0010d6c99794ea7374800816a46d3bdb2>
- PACKAGE: <https://github.com/isaacs/node-tar>
- WEB: <https://github.com/isaacs/node-tar/releases/tag/v8.0.0>
