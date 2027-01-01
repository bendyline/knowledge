---
id: "ghsa-2g46-22mc-6gwp"
title: "GHSA-2g46-22mc-6gwp: node-forge: RSA PKCS#1 v1.5 signature forgery via extra elements in nested DigestAlgorithm"
aliases:
  - "GHSA-2g46-22mc-6gwp"
  - "CVE-2026-85393"
order: 79738798
ghsa:
  id: "GHSA-2g46-22mc-6gwp"
  severity: "HIGH"
  published: "2026-12-01T17:53:12Z"
  modified: "2026-12-22T16:21:12Z"
  ecosystems:
    - "npm"
  packages:
    - "node-forge"
  cwes:
    - "CWE-347"
---

# GHSA-2g46-22mc-6gwp: node-forge: RSA PKCS#1 v1.5 signature forgery via extra elements in nested DigestAlgorithm

| Field | Value |
| --- | --- |
| Advisory | GHSA-2g46-22mc-6gwp |
| Aliases | CVE-2026-85393 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N` |
| Weaknesses | [CWE-347](https://cwe.mitre.org/data/definitions/347.html) |
| Published | 2026-12-01T17:53:12Z |
| Modified | 2026-12-22T16:21:12Z |
| Reviewed by GitHub | 2026-12-01T17:53:12Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | node-forge | introduced 0, fixed 1.4.1 | \<= 1.4.0 |

## Details

##### Summary
RSASSA-PKCS1-v1_5 signature verification (`publicKey.verify()` with the default scheme, also used by X.509 certificate and PKCS#7 verification) ignored extra elements inside the nested DigestAlgorithm SEQUENCE of the DigestInfo. For RSA keys with a low public exponent (e=3) this allows signatures to be forged for an arbitrary message without the private key. This is an incomplete fix of CVE-2026-33894. Fixed in node-forge 1.4.1.

##### Details
In `lib/rsa.js`, `key.verify()` with the default `RSASSA-PKCS1-V1_5` scheme removes the padding, parses the recovered DigestInfo with `asn1.fromDer()` and checks it with `asn1.validate()` against `digestInfoValidator`. The fix for CVE-2026-33894 (GHSA-ppp5-5v6c-4jwp) added a check on the element count of the outer DigestInfo SEQUENCE only. `asn1.validate()` ignores extra children of the nested DigestAlgorithm SEQUENCE, so elements placed after the OID and NULL parameters were neither validated nor counted. They give an attacker a block of freely chosen bytes inside an accepted DigestInfo, enough to construct a signature that verifies for an arbitrary message without the private key when the public exponent is small (Bleichenbacher-style forgery).

RFC 8017 section 8.2.2 verifies a signature by encoding the expected EMSA-PKCS1-v1_5 message and comparing it with the recovered one; section 9.2 defines the DigestInfo encoding.

The fix adds `_encodeDigestInfo()`, which DER-encodes the expected DigestInfo from the digest algorithm OID and the digest (with and without NULL parameters). Verification now requires the recovered DigestInfo to match one of these encodings byte for byte. This also fixes the related non-canonical encoding issue GHSA-6qrw-m8cv-hcxf.

###### Patches
Fixed in node-forge 1.4.1. Verification now re-encodes the expected DigestInfo and requires a byte-for-byte match (RFC 8017 section 8.2.2).

###### Workarounds
Do not use RSA keys with a low public exponent (e=3) for signature verification.

###### Resources
- https://github.com/digitalbazaar/forge/issues/1149
- https://www.rfc-editor.org/rfc/rfc8017#section-8.2.2
- https://www.rfc-editor.org/rfc/rfc8017#section-9.2
- CVE-2026-33894 / https://github.com/digitalbazaar/forge/security/advisories/GHSA-ppp5-5v6c-4jwp (incomplete fix)
- https://github.com/advisories/GHSA-86w9-cpqp-85rv (global advisory for CVE-2026-85393)
- https://github.com/advisories/GHSA-6qrw-m8cv-hcxf (related, same fix)
- Fix based on https://github.com/digitalbazaar/forge/pull/1159, https://github.com/digitalbazaar/forge/pull/1160, https://github.com/digitalbazaar/forge/pull/1161 and https://github.com/digitalbazaar/forge/pull/1162

###### Severity
CVSS 3.1: CVSS:3.1/AV\:N/AC\:L/PR\:N/UI\:N/S\:U/C\:N/I\:H/A\:N (7.5, High)
CVSS 4.0 (informational): CVSS:4.0/AV\:N/AC\:L/AT\:P/PR\:N/UI\:N/VC\:N/VI\:H/VA\:N/SC\:N/SI\:N/SA\:N (8.2)
Both versions rate this High. The severity rating follows CVSS 3.1.

##### Proof of concept
The forged signature's EMSA-PKCS1-v1_5 block (signature^e mod n, 2048-bit key, SHA-256) has this shape:

    00 01 FF FF FF FF FF FF FF FF 00
    30 81 F2                          DigestInfo SEQUENCE
       30 81 CD                       DigestAlgorithm SEQUENCE
          06 09 60 86 48 01 65 03 04 02 01   sha256 OID
          05 00                       NULL parameters
          04 81 BD <189 bytes>        extra element (attacker-chosen bytes)
       04 20 <SHA-256(m)>             digest

Before 1.4.1 the extra element was ignored and `publicKey.verify(digest, signature)` returned true. For an e=3 key, the 189 free bytes are enough to find a signature whose cube has this form for any message, without the private key. With 1.4.1, verification throws "ASN.1 object does not contain a valid RSASSA-PKCS1-v1_5 DigestInfo value."

Regression tests in tests/unit/rsa.js: "should reject forged nested DigestAlgorithm signature" (a keyless e=3 forgery vector) and, under "canonical DigestInfo checks", "should reject DigestInfo with extra DigestAlgorithm element". Standalone PoC: tests/pocs/ghsa-2g46-22mc-6gwp.js. Both are included in the 1.4.1 release.

##### Impact
Applications that verify RSASSA-PKCS1-v1_5 signatures with node-forge: `publicKey.verify()` with the default scheme, and X.509 certificate and PKCS#7 signature verification, which use it. If the verifying RSA public key has a low public exponent (e=3), an attacker can forge a signature for an arbitrary message that verifies as valid, without the private key. Only keys with a small public exponent such as e=3 are practically affected.

## References

- WEB: <https://github.com/digitalbazaar/forge/security/advisories/GHSA-2g46-22mc-6gwp>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-85393>
- WEB: <https://github.com/digitalbazaar/forge/issues/1149>
- WEB: <https://github.com/digitalbazaar/forge/pull/1152>
- WEB: <https://github.com/digitalbazaar/forge/pull/1163>
- WEB: <https://github.com/digitalbazaar/forge/commit/2bce9d477a2ff436e86ff9694ae999f1552aa2bb>
- PACKAGE: <https://github.com/digitalbazaar/forge>
- WEB: <https://github.com/digitalbazaar/forge/blob/v1.4.0/lib/asn1.js>
- WEB: <https://github.com/digitalbazaar/forge/blob/v1.4.0/lib/rsa.js>
- WEB: <https://github.com/digitalbazaar/forge/releases/tag/v1.4.1>
- WEB: <https://www.vulncheck.com/advisories/node-forge-through-1.4.0-rsa-pkcs-1-1.5-signature-forgery-via-nested-digestalgorithm-padding>
