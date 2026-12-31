---
id: "ghsa-rv4q-c6mr-wxp7"
title: "GHSA-rv4q-c6mr-wxp7: OpenDJ has unauthenticated stack exhaustion when decoding an LDAP search filter (DoS)"
aliases:
  - "GHSA-rv4q-c6mr-wxp7"
  - "CVE-2026-62366"
order: 79738777
ghsa:
  id: "GHSA-rv4q-c6mr-wxp7"
  severity: "HIGH"
  published: "2026-12-22T19:36:36Z"
  modified: "2026-12-22T19:36:36Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.openidentityplatform.opendj:opendj-core"
  cwes:
    - "CWE-400"
    - "CWE-674"
---

# GHSA-rv4q-c6mr-wxp7: OpenDJ has unauthenticated stack exhaustion when decoding an LDAP search filter (DoS)

| Field | Value |
| --- | --- |
| Advisory | GHSA-rv4q-c6mr-wxp7 |
| Aliases | CVE-2026-62366 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-674](https://cwe.mitre.org/data/definitions/674.html) |
| Published | 2026-12-22T19:36:36Z |
| Modified | 2026-12-22T19:36:36Z |
| Reviewed by GitHub | 2026-12-22T19:36:36Z |
| Published by NVD | 2026-12-11T22:18:23Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.openidentityplatform.opendj:opendj-core` | introduced 0, fixed 5.1.2 | \<= 5.1.1 |

## Details

#### Summary

The LDAP search-filter BER decoder recurses over nested `AND`/`OR`/`NOT`
components without a depth limit. The existing nesting limit is enforced only
during filter *evaluation*, which runs **after** decoding. An unauthenticated
client can send a single small `SearchRequest` with a deeply nested filter that
overflows the JVM stack (`StackOverflowError`) at message-decode time, before
any authorization check.

#### Impact

Because `StackOverflowError` is an `Error` rather than an `Exception`, it
bypasses the normal catch blocks and kills the shared request-handler thread. A
few crafted requests can take the LDAP/LDAPS listener offline until the server
is restarted. Availability impact only — no disclosure or modification of data.

#### Exploitation conditions

Network access to the LDAP(S) port. No authentication and no pre-existing
directory data are required.

#### Remediation

Upgrade to the patched build. The decoder now bounds filter nesting depth (the
same limit already applied during evaluation) and rejects excess nesting as a
protocol error; error handling was additionally hardened so such a failure can
no longer take down the request-handler thread.

#### Workaround

Restrict network access to the LDAP/LDAPS ports until the patch is applied.

## References

- WEB: <https://github.com/OpenIdentityPlatform/OpenDJ/security/advisories/GHSA-rv4q-c6mr-wxp7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-62366>
- WEB: <https://github.com/OpenIdentityPlatform/OpenDJ/commit/5b2bacde1d7561f28dd20cc965d641fbff558bc2>
- PACKAGE: <https://github.com/OpenIdentityPlatform/OpenDJ>
- WEB: <https://github.com/OpenIdentityPlatform/OpenDJ/releases/tag/5.1.2>
