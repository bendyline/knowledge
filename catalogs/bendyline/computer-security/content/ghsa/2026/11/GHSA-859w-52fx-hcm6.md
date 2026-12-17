---
id: "ghsa-859w-52fx-hcm6"
title: "GHSA-859w-52fx-hcm6: soapbar: verify_envelope_bsp accepts an unauthenticated embedded certificate (signature forgery / authentication bypass)"
aliases:
  - "GHSA-859w-52fx-hcm6"
  - "CVE-2026-64855"
order: 79738875
ghsa:
  id: "GHSA-859w-52fx-hcm6"
  severity: "HIGH"
  published: "2026-11-24T22:41:44Z"
  modified: "2026-11-24T22:41:44Z"
  ecosystems:
    - "PyPI"
  packages:
    - "soapbar"
  cwes:
    - "CWE-295"
    - "CWE-347"
---

# GHSA-859w-52fx-hcm6: soapbar: verify_envelope_bsp accepts an unauthenticated embedded certificate (signature forgery / authentication bypass)

| Field | Value |
| --- | --- |
| Advisory | GHSA-859w-52fx-hcm6 |
| Aliases | CVE-2026-64855 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:H/A:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html), [CWE-347](https://cwe.mitre.org/data/definitions/347.html) |
| Published | 2026-11-24T22:41:44Z |
| Modified | 2026-11-24T22:41:44Z |
| Reviewed by GitHub | 2026-11-24T22:41:44Z |
| Published by NVD | 2026-11-11T16:17:25Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | soapbar | introduced 0, fixed 0.13.0 |  |

## Details

##### Impact

`verify_envelope_bsp()` derived its trust anchor from the message it was
verifying. It read the X.509 certificate out of the caller-untrusted
`wsse:BinarySecurityToken`, validated **only** that certificate's not-before /
not-after dates, and then verified the signature against that same certificate.
There was no CA-chain validation, no issuer/subject allowlist, and no pinning.

A successful `verify_envelope_bsp()` therefore proved only that the envelope was
signed by *whoever supplied the embedded certificate* — never that it was signed
by a *trusted* party. An attacker who mints their own certificate, signs a
forged envelope, and embeds that certificate in the token passes verification.
Any consumer that treats a successful BSP verification as authentication can be
impersonated (signature forgery / authentication bypass).

`verify_envelope()` (which pins a caller-supplied `x509_cert`) was **not**
affected — the flaw was specific to the BSP variant whose trust anchor came
from the message.

##### Affected versions

soapbar `< 0.13.0` (all published versions exposing `verify_envelope_bsp`).

##### Patches

Fixed in **0.13.0**. `verify_envelope_bsp` now fails closed unless the caller
anchors trust:

- `trusted_certs=[...]` — pin the expected signer certificate(s); the embedded
  certificate must equal one of them.
- `ca_certs=[...]` — accept certificates directly issued by trusted CA(s).

With neither supplied, verification raises instead of trusting the message's own
certificate. The trust anchor is checked before the signature is relied upon.
`verify_cert_trust=False` restores the old (insecure) behaviour explicitly.

##### Workarounds

Before upgrading:

- Do not treat a successful `verify_envelope_bsp()` as authentication.
- Prefer `verify_envelope(..., x509_cert=<pinned cert>)`, which pins the
  expected certificate.
- If BSP is required, validate the embedded certificate against your own trust
  store before acting on the verification result.

## References

- WEB: <https://github.com/hitoshyamamoto/soapbar/security/advisories/GHSA-859w-52fx-hcm6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-64855>
- WEB: <https://github.com/hitoshyamamoto/soapbar/pull/71>
- WEB: <https://github.com/hitoshyamamoto/soapbar/commit/8daaf221c1a681e6656a580b01f89f155ad97200>
- PACKAGE: <https://github.com/hitoshyamamoto/soapbar>
- WEB: <https://github.com/hitoshyamamoto/soapbar/releases/tag/v0.13.0>
