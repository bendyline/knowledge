---
id: "ghsa-3749-gxg9-4qm7"
title: "GHSA-3749-gxg9-4qm7: Forge: X.509 name constraints bypass via the deprecated subjectAltName extension OID"
aliases:
  - "GHSA-3749-gxg9-4qm7"
  - "CVE-2026-161318"
order: 79738770
ghsa:
  id: "GHSA-3749-gxg9-4qm7"
  severity: "HIGH"
  published: "2026-12-29T18:33:08Z"
  modified: "2026-12-29T18:33:09Z"
  ecosystems:
    - "npm"
  packages:
    - "node-forge"
  cwes:
    - "CWE-295"
---

# GHSA-3749-gxg9-4qm7: Forge: X.509 name constraints bypass via the deprecated subjectAltName extension OID

| Field | Value |
| --- | --- |
| Advisory | GHSA-3749-gxg9-4qm7 |
| Aliases | CVE-2026-161318 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Published | 2026-12-29T18:33:08Z |
| Modified | 2026-12-29T18:33:09Z |
| Reviewed by GitHub | 2026-12-29T18:33:08Z |
| Published by NVD | 2026-12-28T23:18:36Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | node-forge | introduced 1.4.3, fixed 1.4.5 | \<= 1.4.4 |

## Details

##### Summary
`pki.verifyCertificateChain()` checks only the names in subjectAltName extensions with the OID `2.5.29.17` against name constraints, but node-forge also parses the deprecated OID `2.5.29.7` as `subjectAltName`, and `cert.getExtension('subjectAltName')` can return it. A name-constrained CA can issue a certificate whose subjectAltName, as applications read it, was never checked. Fixed in node-forge 1.4.5.

##### Details
node-forge maps the deprecated extension OID `2.5.29.7` to the name `subjectAltName` (`lib/oids.js`) and decodes its `altNames` like those of `2.5.29.17`. `cert.getExtension('subjectAltName')` returns the first extension with that name. The name constraint check added in 1.4.3 for GHSA-3cc4-3294-vgjf (`_getConstrainedNames()` in `lib/x509.js`) read only extensions with the id `2.5.29.17`.

A name-constrained CA can therefore issue a leaf with a `2.5.29.7` extension holding a name outside its permitted subtrees, or inside its excluded subtrees, placed before a `2.5.29.17` extension with an allowed name (or with no `2.5.29.17` extension at all). `pki.verifyCertificateChain()` accepts the chain, and an application that reads the names with `cert.getExtension('subjectAltName')` gets the unchecked name.

This is the same kind of problem as GHSA-5x38-2vff-x55p (deprecated basicConstraints OIDs), for the name constraint check.

The fix checks the names in `2.5.29.7` extensions as well. Only a dNSName in a `2.5.29.17` extension stops the commonName of an end-entity certificate from being checked as a host name. `getExtension()` is unchanged.

##### Patches
Fixed in node-forge 1.4.5. A `verify` callback can still override the error.

##### Workarounds
Read subjectAltName entries with `cert.getExtension({id: '2.5.29.17'})` instead of by name, or reject, in a `verify` callback, certificates that have an extension with id `2.5.29.7`.

##### Related
- RFC 5280, section 4.2.1.6 (Subject Alternative Name): https://www.rfc-editor.org/rfc/rfc5280#section-4.2.1.6
- RFC 5280, section 4.2.1.10 (Name Constraints): https://www.rfc-editor.org/rfc/rfc5280#section-4.2.1.10
- GHSA-3cc4-3294-vgjf / CVE-2026-125336 (nameConstraints not enforced, fixed in 1.4.3): https://github.com/digitalbazaar/forge/security/advisories/GHSA-3cc4-3294-vgjf
- GHSA-5x38-2vff-x55p / CVE-2026-119190 (basicConstraints bypass via deprecated extension OIDs, fixed in 1.4.1): https://github.com/digitalbazaar/forge/security/advisories/GHSA-5x38-2vff-x55p

##### Proof of concept
An intermediate CA with nameConstraints permitting `.example.com` issues a leaf with two extensions, in this order:

    2.5.29.7  (deprecated subjectAltName): dNSName evil.com
    2.5.29.17 (subjectAltName):            dNSName www.example.com

Then:

    leaf.getExtension('subjectAltName').altNames[0].value; // 'evil.com'
    pki.verifyCertificateChain(caStore, [leaf, intermediate]);
    // 1.4.3-1.4.4: true
    // 1.4.5: throws "Certificate subject name is not permitted by a name
    //   constraint." (bad_certificate)

Regression tests are in tests/unit/x509.js ("should check names in the deprecated subjectAltName extension").

The submitted PoC is in tests/pocs/ghsa-3749-gxg9-4qm7.js.

##### Impact
Applications that use node-forge 1.4.3 or 1.4.4 to verify certificate chains that include a name-constrained CA (`pki.verifyCertificateChain()`, including TLS peer verification in `forge.tls`), and that read the certificate's names with `cert.getExtension('subjectAltName')`, are affected. The holder of the constrained CA's private key can issue certificates whose names, as the application reads them, are outside the constraints. Applications that read names by the id `2.5.29.17` are not affected.

## References

- WEB: <https://github.com/digitalbazaar/forge/security/advisories/GHSA-3749-gxg9-4qm7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161318>
- WEB: <https://github.com/digitalbazaar/forge/commit/ad1e0a403df78e08f8fa63bc6f52bc6627bf70e6>
- PACKAGE: <https://github.com/digitalbazaar/forge>
- WEB: <https://github.com/digitalbazaar/forge/releases/tag/v1.4.5>
