---
id: "ghsa-jmj2-9c5q-vw73"
title: "GHSA-jmj2-9c5q-vw73: node-tar: Symlink linkpath containment bypass via entry paths ending in '/.'"
aliases:
  - "GHSA-jmj2-9c5q-vw73"
  - "CVE-2026-140245"
order: 79738797
ghsa:
  id: "GHSA-jmj2-9c5q-vw73"
  severity: "HIGH"
  published: "2026-12-02T01:09:38Z"
  modified: "2026-12-02T01:09:38Z"
  ecosystems:
    - "npm"
  packages:
    - "tar"
  cwes:
    - "CWE-22"
---

# GHSA-jmj2-9c5q-vw73: node-tar: Symlink linkpath containment bypass via entry paths ending in '/.'

| Field | Value |
| --- | --- |
| Advisory | GHSA-jmj2-9c5q-vw73 |
| Aliases | CVE-2026-140245 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:L/VI:H/VA:L/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-12-02T01:09:38Z |
| Modified | 2026-12-02T01:09:38Z |
| Reviewed by GitHub | 2026-12-02T01:09:38Z |
| Published by NVD | 2026-12-01T18:17:28Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | tar | introduced 7.5.5, fixed 8.0.0 |  |

## Details

##### Summary

A relative symlink linkpath is validated against path.posix.dirname(entry.path) but created at path.resolve(cwd, entry.path). An entry named 'x/.' shifts the check's base one level shallower, so one '..' is absorbed by the check and the link still escapes the extraction directory, with default options and no warning. Regression in 7.5.5-7.5.22 (introduced by the #450 fix).

##### Details

##### Mechanism

`[STRIPABSOLUTEPATH]` resolves a relative `linkpath` against `path.posix.dirname(entry.path)` (`src/unpack.ts:286`), but the link is created at `path.resolve(cwd, entry.path)` (`src/unpack.ts:359`).

For an entry name ending in `/.`, `dirname` returns a base one level shallower than the directory the link is actually created in. The check therefore normalises `x/../outside/secret.txt` to `outside/secret.txt`, which passes `startsWith('../')` at `:291`, while the kernel resolves the link from `cwd` and lands outside the destination.

##### Affected

`>= 7.5.5, <= 7.5.22`. The regression was introduced by `e9a1ddb` (the #450 relative-linkpath fix). `7.5.4` rejects the entry with `linkpath contains '..'`.

##### Fix

```ts
const base = path.posix.dirname(normalize(entry.path))
```

Using the same base the filesystem will use makes the check and the write agree. Verified against a 1,464-pair property corpus: 300 buggy pairs rejected, 0 legitimate pairs rejected, 0 new accepts; 677 existing tests pass.

##### Notes

Distinct from GHSA-9ppj-qmqm-q256: that finding is a malicious *linkpath* string (`C:..`); here the linkpath is ordinary and the defect is the entry-path base computation. #450 introduced this code, so it is the regression rather than a duplicate.

##### Proof of concept

Reproduced against the npm-published `tar@7.5.22` (not only a source checkout), with one archive entry and default options:

```js
{ path: 'x/.', type: 'SymbolicLink', linkpath: '../outside/secret.txt' }
```

```
pad    x -> ../outside/secret.txt   realpath resolves outside dest   warnings: []
ctrl   path 'x' (no '/.')           rejected: "linkpath escapes extraction directory"
strip  strip:1 (pacote/npm path)    x -> ../outside/secret.txt        warnings: []
7.5.4  baseline                     rejected: "linkpath contains '..'"
```

The `x/.` entry is created with the escaped target, with default options, and emits no warning. It also works with `strip: 1`, PAX `path` and GNU `L`.

PoC and controls: `poc-linkpath-pad.mjs` plus a version-regression script (7.5.2 vs 7.5.22).

##### Impact

A crafted archive can create a symlink pointing outside the extraction directory using default options and without any warning.

`node-tar`'s own subsequent entries cannot follow the link — `mkdir` refuses symlink parents and file writes use `O_NOFOLLOW` — so the outside write is **consumer-mediated**: a caller that later writes through the extracted path writes outside the destination. This is the same impact model as the accepted GHSA-9ppj-qmqm-q256 / CVE-2026-31802, and it is not claimed to be an in-library write or npm RCE.

## References

- WEB: <https://github.com/isaacs/node-tar/security/advisories/GHSA-jmj2-9c5q-vw73>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-140245>
- WEB: <https://github.com/isaacs/node-tar/commit/23b368128b6cf7d4c26f2e302c0e4a82f70a6e3d>
- PACKAGE: <https://github.com/isaacs/node-tar>
- WEB: <https://github.com/isaacs/node-tar/releases/tag/v8.0.0>
