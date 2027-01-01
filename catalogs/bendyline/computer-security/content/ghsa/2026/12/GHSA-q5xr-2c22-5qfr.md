---
id: "ghsa-q5xr-2c22-5qfr"
title: "GHSA-q5xr-2c22-5qfr: Forge: Certificates can be changed without invalidating their signature through a misplaced \"=\" in base64 data"
aliases:
  - "GHSA-q5xr-2c22-5qfr"
  - "CVE-2026-161164"
order: 79738771
ghsa:
  id: "GHSA-q5xr-2c22-5qfr"
  severity: "HIGH"
  published: "2026-12-28T21:29:37Z"
  modified: "2026-12-28T21:29:37Z"
  ecosystems:
    - "npm"
  packages:
    - "node-forge"
  cwes:
    - "CWE-20"
    - "CWE-295"
---

# GHSA-q5xr-2c22-5qfr: Forge: Certificates can be changed without invalidating their signature through a misplaced "=" in base64 data

| Field | Value |
| --- | --- |
| Advisory | GHSA-q5xr-2c22-5qfr |
| Aliases | CVE-2026-161164 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html), [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Published | 2026-12-28T21:29:37Z |
| Modified | 2026-12-28T21:29:37Z |
| Reviewed by GitHub | 2026-12-28T21:29:37Z |
| Published by NVD | 2026-12-28T18:19:52Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | node-forge | introduced 0, fixed 1.4.6 | \<= 1.4.5 |

## Details

##### Summary
`util.decode64()` decoded a misplaced "=" to a character that is not a byte. By changing the PEM data of a certificate, without any key, an attacker could change what node-forge reads while the signature still verified. Fixed in node-forge 1.4.6.

##### Details
`util.decode64()`, which is also used for PEM, didn't check for a "=" at the start of a group of four characters. It returned a character from 0x100 to 0x103 instead of a byte from 0x00 to 0x03. The SHA-1 and SHA-2 functions drop the high bits of such a character at some positions, so the hash was that of the original data. The parsers use the whole character.

If a certificate has an explicit `cA` value of FALSE in its basicConstraints extension at a suitable position, it could be read as TRUE. `pki.verifyCertificateChain()` then accepted certificates that were issued with the key of that certificate. The modulus of a public key and the signature value could also be read differently.

With the fix, the result is always a byte, so the same data is hashed and parsed.

##### Patches
Fixed in node-forge 1.4.6.

##### Workarounds
Convert PEM to DER with another decoder, for example `Buffer.from(base64, 'base64').toString('binary')`, and use `forge.asn1.fromDer()` and `forge.pki.certificateFromAsn1()`.
##### Proof of concept
The submitted PoC is in tests/pocs/ghsa-q5xr-2c22-5qfr.js. Regression tests are in tests/unit/util.js ("should only decode base64 to bytes").

##### Impact
Applications that verify certificate chains with node-forge are affected. For the `cA` case, the attacker needs a certificate and its key from a CA that the application trusts, and the certificate must encode `cA` as FALSE explicitly. DER requires that this default value is left out, so few CAs do this. They could then issue certificates for any name.

Applications that compare certificates by their encoded form could also miss a changed certificate. No usable private key for a changed modulus has been shown.

##### Credit
Reported by Stephan Lipp (@sphl, Ada Logics), found with Anthropic's Claude as vulnerability ANT-2026-7MFTX9TZ.

## References

- WEB: <https://github.com/digitalbazaar/forge/security/advisories/GHSA-q5xr-2c22-5qfr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161164>
- WEB: <https://github.com/digitalbazaar/forge/commit/8c712d9bbf23132e8c28d06ea82a811cfa557000>
- PACKAGE: <https://github.com/digitalbazaar/forge>
- WEB: <https://github.com/digitalbazaar/forge/releases/tag/v1.4.6>
