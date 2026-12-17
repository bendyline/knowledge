---
id: "ghsa-j22f-vq7h-c4qm"
title: "GHSA-j22f-vq7h-c4qm: devalue: `stringify`/`uneval` serialize shared memory"
aliases:
  - "GHSA-j22f-vq7h-c4qm"
  - "CVE-2026-92708"
order: 79738998
ghsa:
  id: "GHSA-j22f-vq7h-c4qm"
  severity: "HIGH"
  published: "2026-10-01T15:18:06Z"
  modified: "2026-10-01T15:18:06Z"
  ecosystems:
    - "npm"
  packages:
    - "devalue"
  cwes:
    - "CWE-200"
    - "CWE-226"
---

# GHSA-j22f-vq7h-c4qm: devalue: \`stringify\`/\`uneval\` serialize shared memory

| Field | Value |
| --- | --- |
| Advisory | GHSA-j22f-vq7h-c4qm |
| Aliases | CVE-2026-92708 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-226](https://cwe.mitre.org/data/definitions/226.html) |
| Published | 2026-10-01T15:18:06Z |
| Modified | 2026-10-01T15:18:06Z |
| Reviewed by GitHub | 2026-10-01T15:18:06Z |
| Published by NVD | 2026-09-18T20:17:30Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | devalue | introduced 5.1.0, fixed 5.9.3 | \<= 5.9.2 |

## Details

##### Impact

`stringify` and `uneval` serialize a typed array by emitting its backing `ArrayBuffer`, not just the view. In the case of a Node `Buffer` object, the backing buffer is a process-wide shared pool, meaning unrelated memory can be serialized into a response that is then sent to the client. For a Node `Buffer` the backing store is Node's **process-wide shared pool**, so serializing a small `Buffer` copies up to 64 KB of unrelated process memory — including bytes from other in-flight requests — into the output. In an SSR framework (SvelteKit, Nuxt) a public page whose `load()` returns a 2-byte `Buffer`, or a small file read with `readFileSync`, ships another user's request body / `Authorization` header in its HTML. Unauthenticated, silent, ~43,000× amplification.

This is serialization-side, so the `parse`/`unflatten` prototype-pollution and DoS guards do not apply — it fires on every SSR render, not only when parsing untrusted input.

##### Workarounds

Convert Node `Buffer` objects to `Uint8Array`:

```diff
payload = {
- buffer
+ buffer: new Uint8Array(buffer)
}
```

## References

- WEB: <https://github.com/sveltejs/devalue/security/advisories/GHSA-j22f-vq7h-c4qm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92708>
- WEB: <https://github.com/sveltejs/devalue/commit/46dc877b3570dafb1cd3291b9bb48cecef8f7266>
- PACKAGE: <https://github.com/sveltejs/devalue>
- WEB: <https://github.com/sveltejs/devalue/releases/tag/v5.9.3>
