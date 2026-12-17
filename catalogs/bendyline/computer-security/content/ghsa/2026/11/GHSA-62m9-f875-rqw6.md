---
id: "ghsa-62m9-f875-rqw6"
title: "GHSA-62m9-f875-rqw6: GPUStack: SAML callback trusts an unverified SAMLResponse, allowing authentication bypass and account takeover"
aliases:
  - "GHSA-62m9-f875-rqw6"
  - "CVE-2026-102894"
order: 79738889
ghsa:
  id: "GHSA-62m9-f875-rqw6"
  severity: "CRITICAL"
  published: "2026-11-10T15:57:15Z"
  modified: "2026-11-10T15:57:15Z"
  ecosystems:
    - "PyPI"
  packages:
    - "gpustack"
  cwes:
    - "CWE-294"
    - "CWE-347"
---

# GHSA-62m9-f875-rqw6: GPUStack: SAML callback trusts an unverified SAMLResponse, allowing authentication bypass and account takeover

| Field | Value |
| --- | --- |
| Advisory | GHSA-62m9-f875-rqw6 |
| Aliases | CVE-2026-102894 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-294](https://cwe.mitre.org/data/definitions/294.html), [CWE-347](https://cwe.mitre.org/data/definitions/347.html) |
| Published | 2026-11-10T15:57:15Z |
| Modified | 2026-11-10T15:57:15Z |
| Reviewed by GitHub | 2026-11-10T15:57:15Z |
| Published by NVD | 2026-11-04T22:17:44Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | gpustack | introduced 0.7.1, fixed 2.2.2 |  |

## Details

##### Impact

The callback Base64-decodes the posted XML, reads NameID and attributes, resolves or provisions the user, and mints a gpustack_session JWT — but never calls OneLogin_Saml2_Auth.process_response(), the step that verifies the signature, issuer, audience, destination, and time conditions.

No credentials are required, and SAML SSO does not even need to be configured. The callback processes the payload and issues a session regardless of whether SAML is set up, so every deployment is affected, not only SAML-enabled ones. Anyone who can reach the endpoint over the network can authenticate as an arbitrary identity by posting a response that names it:

- If the name matches an existing user (e.g. an administrator), the attacker receives that user's session — full account takeover, including administrator access.
- Otherwise, a new non-admin user is provisioned.

Administrator access grants full control over the deployment and the infrastructure it manages. Because Response/Assertion IDs are never consumed, a captured signed response also replays indefinitely.

Precondition: network reachability to /auth/saml/callback. SAML SSO configuration is not required. A full proof-of-concept is available privately to maintainers.


##### Patches

Fixed in gpustack 2.2.2:
- The SAML callback now validates the response via OneLogin_Saml2_Auth.process_response() — signature, issuer, audience, destination, and time conditions — and rejects responses that fail, so forged or replayed assertions are no longer accepted.
- The SAML and OIDC login/callback routes are now gated to run only when that provider is the configured active provider, so a deployment that has not enabled the provider no longer parses attacker-supplied IdP payloads.

##### Workarounds

There is no effective configuration-level workaround — disabling or not configuring SAML does not mitigate this on affected versions, since the callback runs regardless. Until upgraded, block network access to /auth/saml/callback (e.g. at a reverse proxy / ingress).

##### Credit

Reported privately by Austin Chu, Sohee Kim, and Corban Villa (UC Berkeley
security research project), and independently, earlier, by a researcher who wishes to remain anonymous.

## References

- WEB: <https://github.com/gpustack/gpustack/security/advisories/GHSA-62m9-f875-rqw6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102894>
- WEB: <https://github.com/gpustack/gpustack/pull/5753>
- WEB: <https://github.com/gpustack/gpustack/pull/5923>
- WEB: <https://github.com/gpustack/gpustack/commit/705edbe1b5feec63959306daecd640e1c70eced2>
- WEB: <https://github.com/gpustack/gpustack/commit/adc6d82be34e48390720a1361df616e2ea9d6d45>
- PACKAGE: <https://github.com/gpustack/gpustack>
- WEB: <https://github.com/gpustack/gpustack/releases/tag/v2.2.2>
