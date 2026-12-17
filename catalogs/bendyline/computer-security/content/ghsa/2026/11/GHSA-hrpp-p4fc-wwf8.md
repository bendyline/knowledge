---
id: "ghsa-hrpp-p4fc-wwf8"
title: "GHSA-hrpp-p4fc-wwf8: Traefik: ForwardAuth authentication-server connection reuse allows cross-client NTLM/Negotiate impersonation"
aliases:
  - "GHSA-hrpp-p4fc-wwf8"
order: 79738869
ghsa:
  id: "GHSA-hrpp-p4fc-wwf8"
  severity: "HIGH"
  published: "2026-11-30T23:26:38Z"
  modified: "2026-11-30T23:26:38Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/traefik/traefik/v2"
    - "github.com/traefik/traefik/v3"
  cwes:
    - "CWE-488"
---

# GHSA-hrpp-p4fc-wwf8: Traefik: ForwardAuth authentication-server connection reuse allows cross-client NTLM/Negotiate impersonation

| Field | Value |
| --- | --- |
| Advisory | GHSA-hrpp-p4fc-wwf8 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:N/SC:H/SI:H/SA:N` |
| Weaknesses | [CWE-488](https://cwe.mitre.org/data/definitions/488.html) |
| Published | 2026-11-30T23:26:38Z |
| Modified | 2026-11-30T23:26:38Z |
| Reviewed by GitHub | 2026-11-30T23:26:38Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/traefik/traefik/v2 | introduced 0, fixed 2.11.60 |  |
| Go | github.com/traefik/traefik/v3 | introduced 0, fixed 3.7.16 |  |

## Details

#### Summary

There is a high severity authentication vulnerability in Traefik's ForwardAuth middleware when the authentication server uses a connection-bound scheme such as NTLM or SPNEGO/Kerberos "Negotiate" (for example IIS Windows Authentication). ForwardAuth sends its authentication subrequests through a connection pool shared by every client of the middleware, so an auth-server connection already authenticated by one user can be reused for the subrequest of an unrelated client. An unauthenticated client on a separate frontend connection can then receive a successful authentication response carrying the victim's identity, which Traefik forwards to the backend through `authResponseHeaders`, and access the backend as that user. In Traefik v3.7 the same applies to the external authentication requests issued for the Kubernetes Ingress NGINX provider's `auth-url` annotation.

This is a distinct issue from GHSA-53qr-784g-cj35, GHSA-qqjf-53cj-pwvv, GHSA-cw35-4q88-3rmp and GHSA-qm9f-w54v-q2qh, which isolated connection-bound authentication on the backend proxy paths only; the fix applies the same per-frontend-connection isolation to the authentication server. Traefik v3.0 through v3.6 are end-of-life and are also affected; they will not receive a fix on their own line, and users on those versions must upgrade to v2.11.60 or v3.7.16.

#### Patches

- https://github.com/traefik/traefik/releases/tag/v2.11.60
- https://github.com/traefik/traefik/releases/tag/v3.7.16

#### For more information

If there are any questions or comments about this advisory, please [open an issue](https://github.com/traefik/traefik/issues).

## References

- WEB: <https://github.com/traefik/traefik/security/advisories/GHSA-hrpp-p4fc-wwf8>
- WEB: <https://github.com/traefik/traefik/pull/14084>
- WEB: <https://github.com/traefik/traefik/pull/14091>
- WEB: <https://github.com/traefik/traefik/commit/02b9251f806c47d5df5e3b9c52e008faf8d25d2f>
- WEB: <https://github.com/traefik/traefik/commit/a0fe11b04a91d183d7c0e1da2ad3340927d9f0de>
- PACKAGE: <https://github.com/traefik/traefik>
- WEB: <https://github.com/traefik/traefik/releases/tag/v2.11.60>
- WEB: <https://github.com/traefik/traefik/releases/tag/v3.7.16>
- WEB: <https://www.vulncheck.com/advisories/traefik-before-2.11.60-and-3.7.16-forwardauth-ntlm-negotiate-identity-leak>

## Additional data

- **aliases**: (none)
