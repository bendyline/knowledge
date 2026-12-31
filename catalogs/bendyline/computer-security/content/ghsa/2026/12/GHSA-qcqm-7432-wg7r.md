---
id: "ghsa-qcqm-7432-wg7r"
title: "GHSA-qcqm-7432-wg7r: OpenAM: unauthenticated federation-management operations via Liberty ID-FF endpoints"
aliases:
  - "GHSA-qcqm-7432-wg7r"
  - "CVE-2026-104878"
order: 79738777
ghsa:
  id: "GHSA-qcqm-7432-wg7r"
  severity: "HIGH"
  published: "2026-12-22T19:47:08Z"
  modified: "2026-12-22T19:47:09Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.openidentityplatform.openam:openam-federation-library"
  cwes:
    - "CWE-200"
    - "CWE-306"
    - "CWE-347"
    - "CWE-862"
---

# GHSA-qcqm-7432-wg7r: OpenAM: unauthenticated federation-management operations via Liberty ID-FF endpoints

| Field | Value |
| --- | --- |
| Advisory | GHSA-qcqm-7432-wg7r |
| Aliases | CVE-2026-104878 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:L/I:H/A:L` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-306](https://cwe.mitre.org/data/definitions/306.html), [CWE-347](https://cwe.mitre.org/data/definitions/347.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-12-22T19:47:08Z |
| Modified | 2026-12-22T19:47:09Z |
| Reviewed by GitHub | 2026-12-22T19:47:08Z |
| Published by NVD | 2026-12-11T23:17:49Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.openidentityplatform.openam:openam-federation-library` | introduced 0, fixed 16.1.3 | \<= 16.1.2 |

## Details

#### Summary

OpenAM's legacy Liberty ID-FF (Liberty Alliance 1.x) federation endpoints — the SOAP receiver and the HTTP-Redirect binding servlets — accept federation-management requests without authenticating the caller. With the default configuration these requests are not required to be signed, so nothing verifies that a request really comes from the circle-of-trust partner it claims to come from, and there is no check that the caller is entitled to act on the targeted user.

This advisory is published ahead of the fixed release so that operators can apply the workarounds below. Technical details are deliberately withheld until OpenAM 16.1.3 is available.

#### Impact

An unauthenticated remote attacker who can reach the ID-FF endpoints of a hosted Liberty ID-FF provider and holds a targeted user's federation handle — which a malicious or compromised circle-of-trust partner has by design — can, on behalf of that user:

- terminate the user's federation (persistent loss of the account linkage between providers);
- rewrite the user's cross-provider name-identifier mapping (tampering with the federation binding);
- force the termination of the user's sessions across the site (per-user logout / forced re-authentication);
- obtain the user's pseudonym at another provider (privacy / linkability breach).

Because a request is not tied to a verified sender, a circle-of-trust partner can also impersonate other partners in the same circle of trust.

Preconditions: a hosted Liberty ID-FF provider must be configured. Deployments that use only SAML 2.0, OAuth 2.0 / OpenID Connect or WS-Federation are not affected, but should still block the ID-FF endpoints (see below). Ordinary user accounts, passwords and non-federation data are not affected.

#### Affected versions

- All OpenAM releases up to and including 16.1.2.
- Fixed in OpenAM 16.1.3. Note that 16.1.3 changes two defaults: the ID-FF SOAP endpoint is disabled unless explicitly enabled, and both the SOAP and the HTTP-Redirect binding require signed requests. Deployments that use Liberty ID-FF must have XML signing enabled, with a signing certificate on every participating provider and the matching certificate in the partner metadata, before they upgrade; the upgrade guide for 16.1.3 will describe the settings.

#### Workarounds

Until 16.1.3 is deployed:

1. **If Liberty ID-FF is not used**, block external access to the ID-FF endpoints at the reverse proxy or firewall: `/SOAPReceiver/*`, `/ProcessTermination/*`, `/ProcessLogout/*` and `/ProcessRegistration/*`. Do not confuse `/SOAPReceiver` with `/SAMLSOAPReceiver` (SAML 1.x), which is a different endpoint.
2. **If Liberty ID-FF is used**, set *XML signing on* to `true` (not `optional`) in the Liberty ID-FF service configuration of every OpenAM server, configure a signing certificate alias on every participating provider and publish the matching certificate in the metadata each partner consumes. With signing enabled, the affected endpoints verify the sender's signature before acting. In the affected releases this setting is read once at startup, so **restart every OpenAM server** after changing it.
3. **Restrict the ID-FF endpoints to known partners.** Allow the four paths above only from the network addresses of the circle-of-trust partners, and block them from everywhere else.
4. **Monitor.** Alert on ID-FF termination, logout, registration and name-identifier-mapping requests arriving from unexpected sources, including requests that were answered with an error.

#### Credit

Reported by @manus-use.

## References

- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/security/advisories/GHSA-qcqm-7432-wg7r>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-104878>
- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/commit/9ef4b0b59bac2e8488cb4dbf678ead2f04675b55>
- PACKAGE: <https://github.com/OpenIdentityPlatform/OpenAM>
- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/releases/tag/16.1.3>
