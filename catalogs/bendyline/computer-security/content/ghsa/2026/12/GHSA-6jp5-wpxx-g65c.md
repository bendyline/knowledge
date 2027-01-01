---
id: "ghsa-6jp5-wpxx-g65c"
title: "GHSA-6jp5-wpxx-g65c: Forge: Denial of service via many signature checks in certificate chain verification"
aliases:
  - "GHSA-6jp5-wpxx-g65c"
  - "CVE-2026-159083"
order: 79738769
ghsa:
  id: "GHSA-6jp5-wpxx-g65c"
  severity: "HIGH"
  published: "2026-12-30T00:49:31Z"
  modified: "2026-12-30T00:49:32Z"
  ecosystems:
    - "npm"
  packages:
    - "node-forge"
  cwes:
    - "CWE-400"
---

# GHSA-6jp5-wpxx-g65c: Forge: Denial of service via many signature checks in certificate chain verification

| Field | Value |
| --- | --- |
| Advisory | GHSA-6jp5-wpxx-g65c |
| Aliases | CVE-2026-159083 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-12-30T00:49:31Z |
| Modified | 2026-12-30T00:49:32Z |
| Reviewed by GitHub | 2026-12-30T00:49:31Z |
| Published by NVD | 2026-12-28T17:24:41Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | node-forge | introduced 0, fixed 1.5.0 |  |

## Details

##### Summary
`pki.verifyCertificateChain()` didn't limit the number of signature checks done with keys from an untrusted certificate chain. A chain of 47 certificates (64 KB) with large RSA public exponents blocks the event loop for 10 seconds or more. Checking name constraints with long directory names could also take that long. Fixed in node-forge 1.5.0.

##### Details
The signature of each certificate in a chain is verified with the key of the next one, from the end-entity certificate up. Only at the end of the chain is it known if the chain is trusted, so all these keys can be chosen by the sender. The fix for GHSA-fmgx-xj44-xhxr in node-forge 1.4.5 limited the key sizes, and so the time for one check, but not the number of checks.

`forge.tls` verifies the chain of the peer during the handshake: in a client, and in a server with `verifyClient` enabled.

With the fix, the total work for the keys of a chain is limited to about that of one check with the largest allowed key. That is enough for about 480 certificates with 2048-bit keys or 120 with 4096-bit keys and the usual exponent 65537. Longer chains are rejected.

The limit on name constraint checks counted pairs of names and subtrees, but not the length of directory names. An untrusted chain of 3.7 MB could block for 27 seconds. Each attribute of a directory name in a constraint is counted now. This was found by the maintainers while reviewing the fix.

##### Patches
Fixed in node-forge 1.5.0.

##### Workarounds
Limit the number of certificates and the size of the public exponents (for example, `cert.publicKey.e.bitLength() <= 64`) before calling `pki.verifyCertificateChain()`. There is no workaround for `forge.tls`.

##### Related
- GHSA-fmgx-xj44-xhxr: https://github.com/digitalbazaar/forge/security/advisories/GHSA-fmgx-xj44-xhxr
- RFC 4158, section 8.1: https://www.rfc-editor.org/rfc/rfc4158#section-8.1
- CWE-400: Uncontrolled Resource Consumption: https://cwe.mitre.org/data/definitions/400.html

##### Impact
An unauthenticated TLS peer, or anyone who can submit a certificate chain to an application that verifies it, can block the Node.js process or browser page for seconds with each chain. The result of the verification is correct.

## References

- WEB: <https://github.com/digitalbazaar/forge/security/advisories/GHSA-6jp5-wpxx-g65c>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-159083>
- WEB: <https://github.com/digitalbazaar/forge/commit/d66f0bd1672925c50e6cd0dc33703873ac38fdf6>
- WEB: <https://github.com/digitalbazaar/forge/commit/ea1e1268d83f9c2430c884c499a45176f61eec1d>
- PACKAGE: <https://github.com/digitalbazaar/forge>
- WEB: <https://github.com/digitalbazaar/forge/releases/tag/v1.5.0>
