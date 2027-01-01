---
id: "ghsa-g43v-85q5-vxpx"
title: "GHSA-g43v-85q5-vxpx: Forge: Name constraints bypass via a trailing dot in host names in verifyCertificateChain()"
aliases:
  - "GHSA-g43v-85q5-vxpx"
  - "CVE-2026-161290"
order: 79738770
ghsa:
  id: "GHSA-g43v-85q5-vxpx"
  severity: "HIGH"
  published: "2026-12-29T23:36:24Z"
  modified: "2026-12-29T23:36:25Z"
  ecosystems:
    - "npm"
  packages:
    - "node-forge"
  cwes:
    - "CWE-295"
    - "CWE-436"
---

# GHSA-g43v-85q5-vxpx: Forge: Name constraints bypass via a trailing dot in host names in verifyCertificateChain()

| Field | Value |
| --- | --- |
| Advisory | GHSA-g43v-85q5-vxpx |
| Aliases | CVE-2026-161290 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html), [CWE-436](https://cwe.mitre.org/data/definitions/436.html) |
| Published | 2026-12-29T23:36:24Z |
| Modified | 2026-12-29T23:36:25Z |
| Reviewed by GitHub | 2026-12-29T23:36:24Z |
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
`pki.verifyCertificateChain()` compares host names with name constraints literally. A fully qualified host name with a trailing dot, such as `evil.com.`, is the same host as `evil.com` for host name matching, but it was not matched by an excluded subtree for `evil.com`. A name-constrained CA could therefore issue a certificate for a host it is not allowed to certify. Fixed in node-forge 1.4.5.

##### Details
Name constraints are enforced in `pki.verifyCertificateChain()` since node-forge 1.4.3 (GHSA-3cc4-3294-vgjf). The dNSName, rfc822Name and uniformResourceIdentifier checks compared the host name in the certificate with the constraint's base as written (lowercased). A trailing dot marks a fully qualified name, and host name matching ignores it: Node.js `tls.checkServerIdentity('evil.com', cert)` accepts a certificate whose subjectAltName is `evil.com.`. Under a CA whose excluded subtrees contain `evil.com`, node-forge accepted:

- a dNSName `evil.com.` or `www.evil.com.`;
- an rfc822Name `a@evil.com.`;
- a uniformResourceIdentifier with the host `www.evil.com.` (excluded `.evil.com`);
- an end-entity commonName `evil.com.` with no dNSName subjectAltName, which wasn't recognized as a host name and so wasn't checked.

An excluded base written with a trailing dot (`evil.com.`) likewise didn't exclude `evil.com`.

The fix compares host names in names and in constraint bases without one trailing dot, and checks a commonName with one trailing dot as a host name. A host name that is `.` or ends with `..` can't be compared and fails verification as unsupported when constraints of its type apply. Permitted subtrees already rejected names with a trailing dot; such names are now accepted when they are within a permitted subtree.

##### Patches
Fixed in node-forge 1.4.5.

##### Workarounds
Pass an `options.verify` callback to `pki.verifyCertificateChain()` (or `verify` to `forge.tls.createConnection()`) that rejects end-entity certificates whose dNSName, rfc822Name or URI subjectAltNames, or whose commonName, end with a dot, when the chain has name constraints.

##### Related
- RFC 5280, section 4.2.1.10 (Name Constraints): https://www.rfc-editor.org/rfc/rfc5280#section-4.2.1.10
- GHSA-3cc4-3294-vgjf / CVE-2026-125336 (name constraints not enforced, fixed in 1.4.3): https://github.com/digitalbazaar/forge/security/advisories/GHSA-3cc4-3294-vgjf

##### Proof of concept
A root CA issues an intermediate CA certificate with a critical nameConstraints extension that excludes the dNSName `evil.com`. The intermediate issues a leaf with the subjectAltName dNSName `evil.com.`. Then:

    pki.verifyCertificateChain(pki.createCaStore([root]), [leaf, intermediate]);
    // 1.4.3, 1.4.4: true
    // 1.4.5: throws "Certificate subject name is excluded by a name constraint."

The same happens for `www.evil.com.`, `a@evil.com.` (rfc822Name) and `https://www.evil.com./` (URI). Regression tests are in tests/unit/x509.js ("should compare host names without a trailing dot", "should fail closed on host names with extra dots").

The submitted PoC is in tests/pocs/ghsa-g43v-85q5-vxpx.js.

##### Impact
Applications that use node-forge to verify certificate chains (`pki.verifyCertificateChain()`, including TLS peer verification in `forge.tls`) and rely on excluded name constraints are affected when their host name matching ignores a trailing dot. Exploitation requires the private key of a name-constrained CA that chains to a trusted root, or a certificate it issues with such a name. The attacker gets a certificate that node-forge accepts for a host the CA was forbidden to certify.

## References

- WEB: <https://github.com/digitalbazaar/forge/security/advisories/GHSA-g43v-85q5-vxpx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161290>
- WEB: <https://github.com/digitalbazaar/forge/commit/0653709cb4f512a40cc41973a04fc16dbff6c65f>
- PACKAGE: <https://github.com/digitalbazaar/forge>
- WEB: <https://github.com/digitalbazaar/forge/releases/tag/v1.4.5>
