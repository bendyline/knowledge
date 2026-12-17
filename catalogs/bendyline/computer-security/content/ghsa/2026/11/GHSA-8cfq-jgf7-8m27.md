---
id: "ghsa-8cfq-jgf7-8m27"
title: "GHSA-8cfq-jgf7-8m27: traQ: Privilege escalation by OAuth prompt=none request"
aliases:
  - "GHSA-8cfq-jgf7-8m27"
  - "CVE-2026-63198"
order: 79738890
ghsa:
  id: "GHSA-8cfq-jgf7-8m27"
  severity: "HIGH"
  published: "2026-11-09T20:55:17Z"
  modified: "2026-11-09T20:55:17Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/traPtitech/traQ"
  cwes:
    - "CWE-863"
---

# GHSA-8cfq-jgf7-8m27: traQ: Privilege escalation by OAuth prompt=none request

| Field | Value |
| --- | --- |
| Advisory | GHSA-8cfq-jgf7-8m27 |
| Aliases | CVE-2026-63198 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:R/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-11-09T20:55:17Z |
| Modified | 2026-11-09T20:55:17Z |
| Reviewed by GitHub | 2026-11-09T20:55:17Z |
| Published by NVD | 2026-11-03T19:18:09Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/traPtitech/traQ | introduced 0, fixed 1.0.0-rc.2.0.20260629134940-5510fe8aa9bb |  |

## Details

In OAuth2 silent authorization (`prompt=none`), when the `scope` parameter was empty or omitted, all scopes registered for the OAuth client became eligible for issuance. However, the prior consent check was performed against the empty requested scope set. As a result, an attacker could obtain an access token with broader scopes than the user had previously consented to, without requiring additional consent.

#### Impact

If an attacker controls an OAuth client capable of receiving authorization codes, and a user has already consented to only a subset of that client’s scopes, the attacker may be able to obtain a token containing all scopes registered for that client by sending an authorization request with `prompt=none` and an empty or omitted `scope`.

If the user has not consented to the client at all, `consent_required` is returned as usual.

#### Patches

This issue has been fixed in v3.28.3. After the fix, the consent check for `prompt=none` verifies the scopes that will actually be issued, rather than the empty requested scope set. If the user has not consented to all scopes after expansion, `consent_required` is returned.

traQ also recommends revoking any existing OAuth tokens created before the fix if they were potentially affected.

#### Workarounds

If users cannot update immediately, they should apply the following mitigations:

- Disable untrusted OAuth clients, minimize registered client scopes, and revoke existing tokens
- Reject authorization requests with `prompt=none` where `scope` is empty or omitted

## References

- WEB: <https://github.com/traPtitech/traQ/security/advisories/GHSA-8cfq-jgf7-8m27>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63198>
- WEB: <https://github.com/traPtitech/traQ/commit/5510fe8aa9bb15fc4755c78792381dbb03d576c3>
- PACKAGE: <https://github.com/traPtitech/traQ>
- WEB: <https://github.com/traPtitech/traQ/releases/tag/v3.28.3>
