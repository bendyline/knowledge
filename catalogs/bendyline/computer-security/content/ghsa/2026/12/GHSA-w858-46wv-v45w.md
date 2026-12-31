---
id: "ghsa-w858-46wv-v45w"
title: "GHSA-w858-46wv-v45w: OpenAM has unauthenticated stored SSRF (JAXRPC notification registration)"
aliases:
  - "GHSA-w858-46wv-v45w"
  - "CVE-2026-63463"
order: 79738777
ghsa:
  id: "GHSA-w858-46wv-v45w"
  severity: "HIGH"
  published: "2026-12-22T19:37:46Z"
  modified: "2026-12-22T19:37:47Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.openidentityplatform.openam:openam-core"
  cwes:
    - "CWE-918"
---

# GHSA-w858-46wv-v45w: OpenAM has unauthenticated stored SSRF (JAXRPC notification registration)

| Field | Value |
| --- | --- |
| Advisory | GHSA-w858-46wv-v45w |
| Aliases | CVE-2026-63463 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:L` |
| Weaknesses | [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-12-22T19:37:46Z |
| Modified | 2026-12-22T19:37:47Z |
| Reviewed by GitHub | 2026-12-22T19:37:46Z |
| Published by NVD | 2026-12-11T23:17:54Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.openidentityplatform.openam:openam-core` | introduced 0, fixed 16.1.2 | \<= 16.1.1 |

## Details

#### Summary

An unauthenticated attacker can register an arbitrary callback URL via the legacy JAXRPC endpoint (`/jaxrpc/*`, methods `registerNotificationURL` / `registerNotificationURL_idrepo`). OpenAM then sends a server-side HTTP POST to every registered URL on each service-configuration change, resulting in a **persistent, stored server-side request forgery (SSRF)**. No authentication is required to register the callback.

#### Impact

- SSRF to internal services and cloud metadata endpoints; internal network/port probing.
- Disclosure of configuration-change details carried in the notification payloads.
- Persistent — fires on every configuration change until the server is restarted.

#### Affected / Fix

- Affects OpenAM releases up to and including **16.1.1**.
- A fix is prepared for the next release: the registration methods now require the caller to be an authenticated **server or agent**, and can be toggled at runtime.

#### Mitigation (before upgrading)

- Restrict access to `/jaxrpc/*` at the reverse proxy or network layer.
- Apply egress filtering to outbound HTTP from the OpenAM host.

#### Credit

Vulnerability independently discovered and responsibly disclosed by Zhixi "Jace" Sun (@manus-use).

## References

- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/security/advisories/GHSA-w858-46wv-v45w>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63463>
- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/commit/666c204f78e1447ecb12be5599206401bbd1755e>
- PACKAGE: <https://github.com/OpenIdentityPlatform/OpenAM>
- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/releases/tag/16.1.2>
