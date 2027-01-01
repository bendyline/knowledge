---
id: "ghsa-fmgx-xj44-xhxr"
title: "GHSA-fmgx-xj44-xhxr: Forge: RSA public-key operations accept keys of any size"
aliases:
  - "GHSA-fmgx-xj44-xhxr"
  - "CVE-2026-161304"
order: 79738770
ghsa:
  id: "GHSA-fmgx-xj44-xhxr"
  severity: "HIGH"
  published: "2026-12-29T23:30:19Z"
  modified: "2026-12-29T23:30:20Z"
  ecosystems:
    - "npm"
  packages:
    - "node-forge"
  cwes:
    - "CWE-400"
    - "CWE-770"
---

# GHSA-fmgx-xj44-xhxr: Forge: RSA public-key operations accept keys of any size

| Field | Value |
| --- | --- |
| Advisory | GHSA-fmgx-xj44-xhxr |
| Aliases | CVE-2026-161304 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-29T23:30:19Z |
| Modified | 2026-12-29T23:30:20Z |
| Reviewed by GitHub | 2026-12-29T23:30:19Z |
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
RSA public-key operations in node-forge (`verify()` and `encrypt()`) took time that grows with the sizes of the key's public exponent and modulus, with no limit, and the keys often come from untrusted input. `pki.verifyCertificateChain()` checks each certificate's signature with the issuer key from the supplied chain before it decides whether the chain is trusted, so one certificate with a 2048-bit modulus and a 65537-bit public exponent (11 KB) blocked the event loop for about 2 seconds, and larger keys for minutes. Fixed in node-forge 1.4.5, which applies OpenSSL's limits.

##### Details
Every RSA public-key operation in `lib/rsa.js` computes `x.modPow(e, n)` in pure JavaScript. The time grows linearly with the number of bits in the public exponent `e` and roughly quadratically with the size of the modulus `n`. Neither was limited: `pki.publicKeyFromAsn1()`, `pki.certificateFromAsn1()` and `pki.setRsaPublicKey()` accept any values, and `verify()` and `encrypt()` used them as given.

The keys are often attacker-controlled:
- `pki.verifyCertificateChain()` verifies each certificate's signature with the public key of the next certificate in the supplied chain, or with the certificate's own key when it is self-issued, before deciding whether the chain is trusted. The work is done even though the chain is rejected afterwards.
- `forge.tls` verifies the peer's certificate chain during the handshake: in a client, and in a server with `verifyClient` enabled.
- `csr.verify()` verifies a CSR with the key it contains.

Measured on Node.js 24 with a 2048-bit modulus, one signature check took 0.1 s with a 4096-bit exponent, 0.45 s with 16384 bits, and 1.8 s with 65537 bits (an 11 KB certificate). The cost keeps growing with the input size: a 1 MB certificate blocks for minutes.

node-forge 1.4.5 applies OpenSSL's limits to public-key operations: a modulus of at most 16384 bits, and a public exponent less than the modulus and of at most 64 bits when the modulus is larger than 3072 bits. Keys outside them throw an `Error`; in certificate chain verification the certificate fails with "Certificate signature is invalid.", and a TLS client fails the handshake with a `bad_certificate` alert. OpenSSL, and so Node.js `crypto`, already refuses these keys.

##### Patches
Fixed in node-forge 1.4.5.

##### Workarounds
Check the size of RSA public keys before verifying with them or encrypting to them (for example, `key.n.bitLength() <= 16384` and `key.e.bitLength() <= 64`), including the keys of every certificate in a chain before calling `pki.verifyCertificateChain()`. There is no workaround for `forge.tls`.

##### Related
- OpenSSL's limits: `rsa_ossl_public_encrypt()` and `rsa_ossl_public_decrypt()` in https://github.com/openssl/openssl/blob/master/crypto/rsa/rsa_ossl.c

##### Proof of concept
    var forge = require('node-forge');
    var BigInteger = forge.jsbn.BigInteger;
    var keys = forge.pki.rsa.generateKeyPair(2048);
    // a public exponent of 65537 bits (2^65536 + 1)
    var e = BigInteger.ONE.shiftLeft(65536).add(BigInteger.ONE);
    var key = forge.pki.setRsaPublicKey(keys.publicKey.n, e);
    var signature = '\x00' + new Array(256).join('\x01');
    console.time('verify');
    try {
      key.verify('0123456789abcdef0123', signature);
    } catch(e) {
      console.log(e.message);
    }
    console.timeEnd('verify');
    // 1.4.4 and earlier: "Encryption block is invalid." after about 1.8 s
    // 1.4.5: "Invalid RSA public key; the public exponent is too large
    //   for the modulus." at once

The same key in an intermediate certificate makes pki.verifyCertificateChain() take the same time before rejecting the chain.

Regression tests in tests/unit/rsa.js ("should limit RSA public key sizes") and tests/unit/tls.js ("should fail if the server key is rejected").

The submitted PoC is in tests/pocs/ghsa-fmgx-xj44-xhxr.js.

##### Impact
Applications that verify certificate chains, certificates or CSRs from untrusted sources with node-forge, or that use `forge.tls` (client, or server with client certificate verification), can have their event loop blocked by a single certificate whose RSA key has a very large public exponent or modulus: seconds for tens of kilobytes, minutes for larger input. No key, trust or authentication is needed. There is no confidentiality or integrity impact.

## References

- WEB: <https://github.com/digitalbazaar/forge/security/advisories/GHSA-fmgx-xj44-xhxr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161304>
- WEB: <https://github.com/digitalbazaar/forge/commit/9884633e68ff7f665153d7441db0a00133c110d8>
- PACKAGE: <https://github.com/digitalbazaar/forge>
- WEB: <https://github.com/digitalbazaar/forge/releases/tag/v1.4.5>
