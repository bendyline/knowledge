---
id: "ghsa-fcqc-726x-5wfc"
title: "GHSA-fcqc-726x-5wfc: vm2: Sandboxed code can read and write host-realm memory via Node's shared Buffer pool"
aliases:
  - "GHSA-fcqc-726x-5wfc"
  - "CVE-2026-92947"
order: 79738994
ghsa:
  id: "GHSA-fcqc-726x-5wfc"
  severity: "CRITICAL"
  published: "2026-10-05T22:34:35Z"
  modified: "2026-10-05T22:34:35Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-200"
    - "CWE-653"
    - "CWE-668"
---

# GHSA-fcqc-726x-5wfc: vm2: Sandboxed code can read and write host-realm memory via Node's shared Buffer pool

| Field | Value |
| --- | --- |
| Advisory | GHSA-fcqc-726x-5wfc |
| Aliases | CVE-2026-92947 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:L` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-653](https://cwe.mitre.org/data/definitions/653.html), [CWE-668](https://cwe.mitre.org/data/definitions/668.html) |
| Published | 2026-10-05T22:34:35Z |
| Modified | 2026-10-05T22:34:35Z |
| Reviewed by GitHub | 2026-10-05T22:34:35Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 0, fixed 3.11.7 | \<= 3.11.6 |

## Details

##### Summary
Sandboxed code is able to disclose host memory used by small allocations by `Buffer.from`, `Buffer.concat`.

##### Details
vm2 exposes `Buffer` object to sandboxed code by default. Small [`Buffer` allocations](https://nodejs.org/api/buffer.html#static-method-bufferallocunsafesize) (for example, [Buffer.allocUnsafe()](https://nodejs.org/api/buffer.html#static-method-bufferallocunsafesize), [Buffer.from(array)](https://nodejs.org/api/buffer.html#static-method-bufferfromarray), [Buffer.from(string)](https://nodejs.org/api/buffer.html#static-method-bufferfromstring-encoding), and [Buffer.concat()](https://nodejs.org/api/buffer.html#static-method-bufferconcatlist-totallength)) use the same Buffer pool, which is shared with the sandbox. This allows sandboxed code to disclose host memory used by the functions listed above.

##### PoC
Tested against `vm2@3.11.5` in the node REPL.
```javascript
Buffer.from('host-memory-should-not-leak-to-sandbox')
new (require('vm2').VM)().run(`Buffer.from(Buffer.from([0]).buffer, 0, Buffer.from([0]).buffer.byteLength).toString('ascii')`)
```

Screenshot 2026-07-23 at 17 54 15

##### Impact
Since sandbox acquires an ArrayBuffer that is used by the host, it can disclose sensitive data going through functions mentioned above and even write to these buffers, which can lead to sensitive data exposure and potentially denial-of-service.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-fcqc-726x-5wfc>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92947>
- WEB: <https://github.com/patriksimek/vm2/commit/4f2508abeb252aa86eb6761c78b3b000248fb089>
- PACKAGE: <https://github.com/patriksimek/vm2>
- WEB: <https://github.com/patriksimek/vm2/releases/tag/v3.11.7>
- WEB: <https://www.vulncheck.com/advisories/vm2-before-3.11.7-memory-disclosure-via-buffer-pool>
