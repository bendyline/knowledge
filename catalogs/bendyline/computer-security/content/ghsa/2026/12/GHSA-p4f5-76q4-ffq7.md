---
id: "ghsa-p4f5-76q4-ffq7"
title: "GHSA-p4f5-76q4-ffq7: Vite: Network-exposed development server permits remote code execution"
aliases:
  - "GHSA-p4f5-76q4-ffq7"
  - "CVE-2026-140097"
order: 79738783
ghsa:
  id: "GHSA-p4f5-76q4-ffq7"
  severity: "CRITICAL"
  published: "2026-12-16T17:26:37Z"
  modified: "2026-12-16T17:26:39Z"
  ecosystems:
    - "npm"
  packages:
    - "vite"
    - "vite-plus"
  cwes:
    - "CWE-116"
---

# GHSA-p4f5-76q4-ffq7: Vite: Network-exposed development server permits remote code execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-p4f5-76q4-ffq7 |
| Aliases | CVE-2026-140097 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html) |
| Published | 2026-12-16T17:26:37Z |
| Modified | 2026-12-16T17:26:39Z |
| Reviewed by GitHub | 2026-12-16T17:26:37Z |
| Published by NVD | 2026-11-30T23:17:24Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Known exploitation

CVE-2026-140097 is in the CISA Known Exploited Vulnerabilities catalog: [KEV entry](../../../kev/2026/CVE-2026-140097.md)

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vite | introduced 8.3.0, fixed 8.3.7 |  |
| npm | vite | introduced 8.2.0, fixed 8.2.5 |  |
| npm | vite | introduced 8.0.0, fixed 8.1.7 |  |
| npm | vite | introduced 7.0.0, fixed 7.3.8 |  |
| npm | vite | introduced 4.0.0, fixed 6.4.6 |  |
| npm | vite-plus | introduced 0, fixed 1.5.1 |  |

## Details

##### Summary

By sending an HTTP request to the dev server, a arbitrary code execution was possible.

##### Impact

Only apps that match the following condition are affected:

- explicitly exposes the Vite dev server to the network (using `--host` or [`server.host` config option](https://vitejs.dev/config/server-options.html#server-host))

##### Details

Vite's resolver plugin has `__vite-browser-external:<suffix>` virtual module and `__vite-optional-peer-dep:<suffix>` virtual module. These modules embedded the module ID, which is derived from the URL, without escaping. The `<suffix>` can be any value, so any code was able to be injected in those modules.

Since Vite trusts the module code, there was two problems with this injection.

First, the modules referenced by a module are allowed for the `server.fs` check. For example, if the attacker injects `import '/path/to/some-secret-file.txt'`, `/path/to/some-secret-file.txt` can be fetched.

Second, Vite uses `eval` to extract the value in the module code for `new Worker` and `import.meta.glob`. By using that functionality, the attacker can make Vite evaluate the injected code on the server. Vite prevents some module / global variables like `exports`, `require` to avoid bugs, but because this is not a security boundary, there's a bypass like `globalThis.process.getBuiltinModule`.

##### PoC

```sh
printf 'CANARY-SECRET-not-valid-js\n' > /tmp/decoy-secret.txt   # outside the project
vite
```
`/tmp/decoy-secret.txt` stands in for any sensitive file outside the allow list.

1. Check that the target is correctly blocked. `GET /@fs/tmp/decoy-secret.txt` returns 403 Restricted ("outside of Vite serving allow list").
2. Perform the injection. Send a request carrying the crafted id (it is shown decoded. \n are real newlines in the sent URL, percent-encoded on the wire):
   ```
   GET /@id/__vite-browser-external:`);}});
   import '/@fs/tmp/decoy-secret.txt';
   var z=new Proxy({}, {get(_, key) {throw new Error(`?import
   ```
   This pulls `/tmp/decoy-secret.txt` into the module graph.
3. Extract the file. `GET /@fs/tmp/decoy-secret.txt` returns the content in the body (`CANARY-SECRET-not-valid-js`).

##### Notes on the fixes

The vulnerable code in v8 lives in the Rolldown binary. The code is only meant to be used by Vite and thus the report is not linked to Rolldown. Vite 8.3.7 and Vite 8.2.5 relies on the fix in Rolldown 1.2.17. Vite 8.1.7 relies on the fix in Rolldown 1.1.7.

## References

- WEB: <https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-140097>
- WEB: <https://github.com/vitejs/vite/pull/24043>
- WEB: <https://github.com/vitejs/vite/pull/24044>
- WEB: <https://github.com/vitejs/vite/commit/4b4291018a34d1591a6a18ab5c406d5b6a7a4ea1>
- WEB: <https://github.com/vitejs/vite/commit/517affb174632db347a6a2426f12eab020277946>
- WEB: <https://github.com/vitejs/vite/commit/8ef8a1b27bcd0e8e7693569f98b52b1b111025ca>
- WEB: <https://github.com/vitejs/vite/commit/e5f23b60f0c46a906a60986faad88a5bd7611a15>
- WEB: <https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-140097>
- WEB: <https://github.com/vitejs/vite/releases/tag/v8.3.7>
- WEB: <https://github.com/vitejs/vite/releases/tag/v8.2.5>
- WEB: <https://github.com/vitejs/vite/releases/tag/v8.1.7>
- WEB: <https://github.com/vitejs/vite/releases/tag/v7.3.8>
- WEB: <https://github.com/vitejs/vite/releases/tag/v6.4.6>
- WEB: <https://github.com/vitejs/vite/blob/v8.2.5/packages/vite/CHANGELOG.md>
- WEB: <https://github.com/vitejs/vite/blob/v8.1.7/packages/vite/CHANGELOG.md>
- WEB: <https://github.com/vitejs/vite/blob/v7.3.8/packages/vite/CHANGELOG.md>
- WEB: <https://github.com/vitejs/vite/blob/v6.4.6/packages/vite/CHANGELOG.md>
- PACKAGE: <https://github.com/vitejs/vite>
