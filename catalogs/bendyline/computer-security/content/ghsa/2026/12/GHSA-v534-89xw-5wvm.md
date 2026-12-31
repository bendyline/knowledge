---
id: "ghsa-v534-89xw-5wvm"
title: "GHSA-v534-89xw-5wvm: Forge: Name constraints bypass via wildcard dNSNames in verifyCertificateChain()"
aliases:
  - "GHSA-v534-89xw-5wvm"
  - "CVE-2026-161288"
order: 79738770
ghsa:
  id: "GHSA-v534-89xw-5wvm"
  severity: "HIGH"
  published: "2026-12-29T23:35:34Z"
  modified: "2026-12-29T23:35:35Z"
  ecosystems:
    - "npm"
  packages:
    - "node-forge"
  cwes:
    - "CWE-295"
---

# GHSA-v534-89xw-5wvm: Forge: Name constraints bypass via wildcard dNSNames in verifyCertificateChain()

| Field | Value |
| --- | --- |
| Advisory | GHSA-v534-89xw-5wvm |
| Aliases | CVE-2026-161288 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Published | 2026-12-29T23:35:34Z |
| Modified | 2026-12-29T23:35:35Z |
| Reviewed by GitHub | 2026-12-29T23:35:34Z |
| Published by NVD | 2026-12-28T23:18:34Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | node-forge | introduced 1.4.3, fixed 1.4.5 | \<= 1.4.4 |

## Details

##### Summary
`pki.verifyCertificateChain()` compares a wildcard dNSName such as `*.example.com` with excluded name constraint subtrees as written. Under a CA whose excluded subtrees contain `bank.example.com`, a certificate for `*.example.com` was accepted, although host name matching accepts it for `bank.example.com`. A name-constrained CA could therefore issue a certificate usable for a host it is not allowed to certify. Fixed in node-forge 1.4.5.

##### Details
Name constraints are enforced in `pki.verifyCertificateChain()` since node-forge 1.4.3 (GHSA-3cc4-3294-vgjf). A dNSName was treated as inside an excluded subtree only if it equals the base or ends with "." followed by the base. Host name matching (RFC 6125 section 6.4.3, as in Node.js `tls.checkServerIdentity()` and browsers) lets a wildcard in the left-most label match one label, so `*.example.com` and `ba*.example.com` are valid for `bank.example.com`, but neither was excluded by a `bank.example.com` subtree. A wildcard commonName, which host name matching uses when there is no dNSName subjectAltName, wasn't checked at all.

The fix rejects a dNSName with a wildcard in its left-most label when the wildcard can match a name in an excluded subtree. Any `*` in that label counts as matching any one label, so some partial wildcards that couldn't match the excluded name (such as `www*.example.com` for `bank.example.com`) are rejected too. An end-entity commonName with a wildcard in its left-most label is now checked as a dNSName when there is no dNSName subjectAltName. Permitted subtrees already compared wildcards as written, which fails closed.

##### Patches
Fixed in node-forge 1.4.5.

##### Workarounds
Pass an `options.verify` callback to `pki.verifyCertificateChain()` (or `verify` to `forge.tls.createConnection()`) that rejects end-entity certificates with a `*` in a dNSName subjectAltName or commonName when the chain has excluded dNSName constraints.

##### Related
- RFC 5280, section 4.2.1.10 (Name Constraints): https://www.rfc-editor.org/rfc/rfc5280#section-4.2.1.10
- RFC 6125, section 6.4.3 (Checking of Wildcard Certificates): https://www.rfc-editor.org/rfc/rfc6125#section-6.4.3
- Related: GHSA-3cc4-3294-vgjf / CVE-2026-125336 (name constraints not enforced, fixed in 1.4.3): https://github.com/digitalbazaar/forge/security/advisories/GHSA-3cc4-3294-vgjf

##### Proof of concept
A root CA issues an intermediate CA certificate with a critical nameConstraints extension that excludes the dNSName `bank.example.com`. The intermediate issues a leaf with the subjectAltName dNSName `*.example.com`. Then:

    pki.verifyCertificateChain(pki.createCaStore([root]), [leaf, intermediate]);
    // 1.4.3, 1.4.4: true
    // 1.4.5: throws "Certificate subject name is excluded by a name constraint."

Node.js `tls.checkServerIdentity('bank.example.com', ...)` accepts the leaf. Regression tests are in tests/unit/x509.js ("should check wildcard dNSNames against excluded subtrees").

The submitted PoC is in tests/pocs/ghsa-v534-89xw-5wvm.js, with tests/pocs/ghsa-v534-89xw-5wvm.sh to build its test chain.

##### Impact
Applications that use node-forge to verify certificate chains (`pki.verifyCertificateChain()`, including TLS peer verification in `forge.tls`), rely on excluded dNSName constraints, and match host names with wildcards are affected. Exploitation requires the private key of a name-constrained CA that chains to a trusted root, or a wildcard certificate it issues. The attacker gets a certificate that node-forge accepts and that the application treats as valid for a host the CA was forbidden to certify.

## References

- WEB: <https://github.com/digitalbazaar/forge/security/advisories/GHSA-v534-89xw-5wvm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161288>
- WEB: <https://github.com/digitalbazaar/forge/commit/75157bcba75996c2aa6cda56fe116cea81ae5d82>
- PACKAGE: <https://github.com/digitalbazaar/forge>
- WEB: <https://github.com/digitalbazaar/forge/releases/tag/v1.4.5>
