---
id: "ghsa-w2cx-738m-mc7w"
title: "GHSA-w2cx-738m-mc7w: PyJWT accepts public JWK containers as HMAC secrets"
aliases:
  - "GHSA-w2cx-738m-mc7w"
  - "CVE-2026-102273"
order: 79739070
ghsa:
  id: "GHSA-w2cx-738m-mc7w"
  severity: "HIGH"
  published: "2026-09-29T23:16:55Z"
  modified: "2026-09-29T23:16:55Z"
  ecosystems:
    - "PyPI"
  packages:
    - "PyJWT"
  cwes:
    - "CWE-347"
---

# GHSA-w2cx-738m-mc7w: PyJWT accepts public JWK containers as HMAC secrets

| Field | Value |
| --- | --- |
| Advisory | GHSA-w2cx-738m-mc7w |
| Aliases | CVE-2026-102273 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-347](https://cwe.mitre.org/data/definitions/347.html) |
| Published | 2026-09-29T23:16:55Z |
| Modified | 2026-09-29T23:16:55Z |
| Reviewed by GitHub | 2026-09-29T23:16:55Z |
| Published by NVD | 2026-09-28T21:17:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | PyJWT | introduced 2.13.0, fixed 2.14.0; versions 2.13.0 |  |

## Details

##### Summary

PyJWT 2.13.0 contains an incomplete defense against algorithm confusion when
an application mixes symmetric and asymmetric algorithms in one verification
path. A public RSA, EC, or OKP JWK can be accepted as an HMAC secret when it
is wrapped in a JWKS object, nested in an array, or represented in another
container form that does not expose a top-level `kty` member.

##### Impact

An attacker who knows the public key material can forge HS256/HS384/HS512
tokens if the application simultaneously:

* allows both HS* and asymmetric algorithms;
* passes raw public JWK/JWKS JSON as `key=`; and
* uses that same value as the HMAC secret.

This can allow forged JWT claims in affected application configurations. The
issue does not affect applications that keep symmetric and asymmetric
verification paths separate and follow PyJWT's algorithm-selection guidance.

##### Fix status

The fix is on `master` in commit `801cd12` (`fix: reject public JWK container
HMAC keys`). `HMACAlgorithm.prepare_key` now rejects public JWK members found in
objects, arrays, nested containers, BOM/UTF variants, and recursion-limit
inputs. It also recognizes escaped JSON member names without treating ordinary
string values as JWKs. Ordinary JSON secrets remain accepted byte-for-byte.

The change was tested with focused regression tests and the full local tox
matrix. Available Python 3.9, 3.12, and 3.13 crypto/no-crypto suites, mypy,
package metadata, and coverage passed; unavailable interpreters were skipped
by the project configuration. A fresh independent Astra/max security review
accepted the final diff with no blocking findings.

The affected range is `= 2.13.0`. The fix is on the unreleased development
branch; the patched version will be recorded when a released 2.x version
containing the fix is available. This advisory is being moved to draft pending
that release.

##### Reporter credit

Credit: Charles Vosburgh / Trilobyte.

##### Original report

The original report and reproduction package are retained in the private
advisory record.

#### Maintainer update — 2026-09-11

The verified fix for this advisory is included in PyJWT 2.14.0, released on 2026-09-11 and available on PyPI. PyJWT 2.14.0 is the first release containing the fix. This advisory is now published with 2.14.0 recorded as the patched version.

## References

- WEB: <https://github.com/jpadilla/pyjwt/security/advisories/GHSA-w2cx-738m-mc7w>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102273>
- WEB: <https://github.com/jpadilla/pyjwt/commit/801cd128528c62d9b23fcd161d1a2e1c17982f95>
- PACKAGE: <https://github.com/jpadilla/pyjwt>
- WEB: <https://github.com/jpadilla/pyjwt/releases/tag/2.14.0>
