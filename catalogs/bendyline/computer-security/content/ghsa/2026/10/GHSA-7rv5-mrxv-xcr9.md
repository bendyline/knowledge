---
id: "ghsa-7rv5-mrxv-xcr9"
title: "GHSA-7rv5-mrxv-xcr9: Seroval: Deserialization invokes attacker-chosen callables: AsyncIteratorFactoryInstance calls source.on(listener) without type check"
aliases:
  - "GHSA-7rv5-mrxv-xcr9"
  - "CVE-2026-116580"
order: 79738971
ghsa:
  id: "GHSA-7rv5-mrxv-xcr9"
  severity: "HIGH"
  published: "2026-10-28T21:17:15Z"
  modified: "2026-10-28T21:17:15Z"
  ecosystems:
    - "npm"
  packages:
    - "seroval"
  cwes:
    - "CWE-502"
---

# GHSA-7rv5-mrxv-xcr9: Seroval: Deserialization invokes attacker-chosen callables: AsyncIteratorFactoryInstance calls source.on(listener) without type check

| Field | Value |
| --- | --- |
| Advisory | GHSA-7rv5-mrxv-xcr9 |
| Aliases | CVE-2026-116580 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:L` |
| Weaknesses | [CWE-502](https://cwe.mitre.org/data/definitions/502.html) |
| Published | 2026-10-28T21:17:15Z |
| Modified | 2026-10-28T21:17:15Z |
| Reviewed by GitHub | 2026-10-28T21:17:15Z |
| Published by NVD | 2026-10-26T21:18:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | seroval | introduced 0, fixed 1.6.8 | \<= 1.6.7 |

## Details

##### Summary

When `fromJSON` rebuilt an async iterator, it called `on()` on the iterator's source without checking that the source was a seroval stream. A crafted payload could pick another value as the source, such as a function returned by an application plugin. The deserializer then called that value's `on` method.

This is a variant of GHSA-mv8w-475r-vwqw. That fix covered the promise and stream control nodes but not the async iterator node.

##### Impact

An application that passes untrusted input to `fromJSON` with plugins that return callable values can have those callables invoked during deserialization. What this allows depends on what the plugin's values do.

##### Affected versions

- Versions up to 1.6.3 accept any value as the source.
- 1.6.4 rejects the reported payload.
- 1.6.5 to 1.6.7 check the source by node type, which a payload can get around by reusing a node id.
- All versions up to 1.6.7 should be treated as affected.

##### Patches

Fixed in `seroval@1.6.8`. Streams and sequences are now internal class instances. The deserializer checks the source value with `instanceof`, so plain data and plugin values are rejected no matter which node id they use.

##### Workarounds

Avoid plugins whose `deserialize` returns functions or objects with an `on` method when decoding untrusted input. Upgrading to 1.6.8 is recommended.

## References

- WEB: <https://github.com/lxsmnsyc/seroval/security/advisories/GHSA-7rv5-mrxv-xcr9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-116580>
- WEB: <https://github.com/lxsmnsyc/seroval/commit/3edc78b495ea0d6bd498143e5b3e56996607c5f2>
- WEB: <https://github.com/lxsmnsyc/seroval/commit/50926b3ee198fb757e6ce3aa70efeed38d931c8d>
- PACKAGE: <https://github.com/lxsmnsyc/seroval>
- WEB: <https://github.com/lxsmnsyc/seroval/releases/tag/seroval@1.6.8>
