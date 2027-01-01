---
id: "ghsa-hvfg-x766-5wj9"
title: "GHSA-hvfg-x766-5wj9: Forge: ASN.1 quadratic parsing time via BIT STRING decoding"
aliases:
  - "GHSA-hvfg-x766-5wj9"
  - "CVE-2026-161291"
order: 79738770
ghsa:
  id: "GHSA-hvfg-x766-5wj9"
  severity: "HIGH"
  published: "2026-12-29T23:34:48Z"
  modified: "2026-12-29T23:34:48Z"
  ecosystems:
    - "npm"
  packages:
    - "node-forge"
  cwes:
    - "CWE-400"
    - "CWE-407"
---

# GHSA-hvfg-x766-5wj9: Forge: ASN.1 quadratic parsing time via BIT STRING decoding

| Field | Value |
| --- | --- |
| Advisory | GHSA-hvfg-x766-5wj9 |
| Aliases | CVE-2026-161291 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-29T23:34:48Z |
| Modified | 2026-12-29T23:34:48Z |
| Reviewed by GitHub | 2026-12-29T23:34:48Z |
| Published by NVD | 2026-12-28T23:18:34Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | node-forge | introduced 0, fixed 1.4.5 | \<= 1.4.4 |

## Details

##### Summary
`asn1.fromDer()` bounded its speculative decode of BIT STRING contents by the bytes left in the enclosing structure instead of by the BIT STRING's own length. A BIT STRING whose contents start an indefinite length SEQUENCE made the decoder read all of the following elements before giving up, so a sequence of such BIT STRINGs took quadratic time: an 80 KB input blocks the event loop for over 13 seconds. The fix for GHSA-rhr8-3pm8-cq29 in 1.4.1 limited the depth of this decode but not its length. Fixed in node-forge 1.4.5.

##### Details
By default (`decodeBitStrings: true`), `asn1.fromDer()` in `lib/asn1.js` tries to decode the contents of every primitive BIT STRING whose unused-bits octet is 0 as ASN.1, and keeps the result only if it uses exactly the BIT STRING's contents. GHSA-rhr8-3pm8-cq29 (node-forge 1.4.1) made this decode respect `maxDepth` and decode only one level of BIT STRINGs, but the decode was still given the number of unread bytes in the enclosing structure as its limit, not the BIT STRING's length.

When the contents start the header of an indefinite length constructed value, such as `00 30 80`, the decode reads every following element of the enclosing structure as a child of that value until the structure ends, then discards the result and restores the read position. The next BIT STRING does the same. A SEQUENCE of N five-byte BIT STRINGs `03 03 00 30 80` therefore costs O(N^2): 20 KB took 0.9 s, 40 KB 3.4 s and 80 KB 13.6 s (Node.js 24). The same holds for SET and context-specific headers (`31 80`, `a0 80`).

This affects every API that parses DER or PEM with default options before validating the structure, including `pki.certificateFromPem()`, `pki.certificateFromAsn1()` input, private and public key, CSR, PKCS#7 and PKCS#12 parsing, and certificates received from a peer in `forge.tls`. Parsing is synchronous, so the event loop is blocked for the whole time.

The fix bounds the decode by the BIT STRING's own contents. Decoded results are unchanged; 80 KB of the same input parses in about 0.1 s.

##### Patches
Fixed in node-forge 1.4.5.

##### Workarounds
Limit the size of DER and PEM input before parsing it, or call `asn1.fromDer(der, {decodeBitStrings: false})` where encapsulated BIT STRING contents are not needed. The `pki` and `forge.tls` functions use the default and cannot be changed this way.

##### Related
- Related: GHSA-rhr8-3pm8-cq29 / CVE-2026-119191 (BIT STRING decoding resource exhaustion, fixed in 1.4.1): https://github.com/digitalbazaar/forge/security/advisories/GHSA-rhr8-3pm8-cq29

##### Proof of concept
    var forge = require('node-forge');
    var item = forge.util.hexToBytes('0303003080');
    var body = '';
    for(var i = 0; i < 16384; ++i) {
      body += item;
    }
    var der = forge.util.hexToBytes('308300') +
      String.fromCharCode(body.length >> 8, body.length & 0xff) + body;
    console.time('fromDer');
    forge.asn1.fromDer(der);
    console.timeEnd('fromDer');
    // 1.4.4 and earlier: over 13 s for 80 KB (four times longer per
    //   doubling of the input)
    // 1.4.5: about 0.1 s

Regression test in tests/unit/asn1.js ("should only read BIT STRING contents when decoding them").

##### Impact
Applications that parse untrusted DER or PEM input with node-forge, such as certificates, keys, CSRs, PKCS#7 or PKCS#12 data, or that use `forge.tls` (where the peer's certificate is parsed before it is verified), can have their event loop blocked by a small input: tens of kilobytes block it for seconds, and the time grows quadratically with the size. No authentication is needed. There is no confidentiality or integrity impact.

## References

- WEB: <https://github.com/digitalbazaar/forge/security/advisories/GHSA-hvfg-x766-5wj9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161291>
- WEB: <https://github.com/digitalbazaar/forge/commit/2d21aabdc1f2d98b9e62c771647202676f0e6130>
- PACKAGE: <https://github.com/digitalbazaar/forge>
- WEB: <https://github.com/digitalbazaar/forge/releases/tag/v1.4.5>
