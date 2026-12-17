---
id: "ghsa-phg3-3g28-wq9v"
title: "GHSA-phg3-3g28-wq9v: Hatchet - Unauthenticated OAuth state CSRF / login-CSRF via empty-state collision in ValidateOAuthState"
aliases:
  - "GHSA-phg3-3g28-wq9v"
  - "CVE-2026-61687"
order: 79739078
ghsa:
  id: "GHSA-phg3-3g28-wq9v"
  severity: "HIGH"
  published: "2026-09-21T15:47:01Z"
  modified: "2026-11-04T23:34:47Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/hatchet-dev/hatchet"
  cwes:
    - "CWE-1275"
    - "CWE-287"
    - "CWE-352"
    - "CWE-384"
---

# GHSA-phg3-3g28-wq9v: Hatchet - Unauthenticated OAuth state CSRF / login-CSRF via empty-state collision in ValidateOAuthState

| Field | Value |
| --- | --- |
| Advisory | GHSA-phg3-3g28-wq9v |
| Aliases | CVE-2026-61687 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:H/A:N` |
| Weaknesses | [CWE-1275](https://cwe.mitre.org/data/definitions/1275.html), [CWE-287](https://cwe.mitre.org/data/definitions/287.html), [CWE-352](https://cwe.mitre.org/data/definitions/352.html), [CWE-384](https://cwe.mitre.org/data/definitions/384.html) |
| Published | 2026-09-21T15:47:01Z |
| Modified | 2026-11-04T23:34:47Z |
| Reviewed by GitHub | 2026-09-21T15:47:01Z |
| Published by NVD | 2026-09-21T16:17:09Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/hatchet-dev/hatchet | introduced 0, fixed 0.91.1 |  |

## Details

##### Summary

Hatchet version v0.86.26 and below is vulnerable to OAuth state CSRF (login CSRF / account fixation). 

The vulnerable code clears the session `oauth_state_<integration>` value to the empty string `""` after a successful OAuth callback rather than removing the key, and the subsequent state-equality check then accepts an empty `?state=` parameter on any later callback request — allowing an unauthenticated attacker to bind an already-authenticated victim's session cookie to an attacker-controlled OAuth identity (account takeover via login-CSRF). 


##### Impact

Affected configurations: any deployment that has enabled at least one of `auth.google.enabled`, `auth.github.enabled`, or the Slack integration, and where the victim has completed at least one OAuth flow on that integration in the current session. Bug present on `main` HEAD and in every tagged release up to and including v0.86.26 (commit `243f41d9e1161e70d47dfc0a6509f1c4ddfc9c23`).

## References

- WEB: <https://github.com/hatchet-dev/hatchet/security/advisories/GHSA-phg3-3g28-wq9v>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-61687>
- WEB: <https://github.com/hatchet-dev/hatchet/commit/f90464189ad642251e09412d0f99fde353036428>
- PACKAGE: <https://github.com/hatchet-dev/hatchet>
