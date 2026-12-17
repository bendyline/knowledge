---
id: "ghsa-46f8-hgf3-9p6m"
title: "GHSA-46f8-hgf3-9p6m: TastyIgniter: Password reset code comparison is not constant-time (timing side-channel)"
aliases:
  - "GHSA-46f8-hgf3-9p6m"
  - "CVE-2026-134023"
order: 79738869
ghsa:
  id: "GHSA-46f8-hgf3-9p6m"
  severity: "HIGH"
  published: "2026-11-30T20:55:51Z"
  modified: "2026-11-30T20:55:51Z"
  ecosystems:
    - "Packagist"
  packages:
    - "tastyigniter/ti-ext-user"
  cwes:
    - "CWE-208"
---

# GHSA-46f8-hgf3-9p6m: TastyIgniter: Password reset code comparison is not constant-time (timing side-channel)

| Field | Value |
| --- | --- |
| Advisory | GHSA-46f8-hgf3-9p6m |
| Aliases | CVE-2026-134023 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-208](https://cwe.mitre.org/data/definitions/208.html) |
| Published | 2026-11-30T20:55:51Z |
| Modified | 2026-11-30T20:55:51Z |
| Reviewed by GitHub | 2026-11-30T20:55:51Z |
| Published by NVD | 2026-11-23T23:17:05Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | tastyigniter/ti-ext-user | introduced 0, fixed 4.2.0 |  |

## Details

##### Summary
The password-reset code verification compares the submitted code to the stored value using PHP's `!=` operator instead of a constant-time comparison function, creating a theoretical timing side-channel on a security-sensitive token comparison.

##### Details
`checkResetPasswordCode()` (`src/Auth/Models/User.php`, ~lines 160-175):

    if ($this->reset_code != $resetCode) {
        return false;
    }

PHP's `!=` on strings short-circuits on the first differing byte, which is a textbook timing side-channel for a security token comparison, versus using `hash_equals()`.

##### PoC
Not exploited live. The login/reset endpoint is protected by a `throttle:6,1` rate limit (6 requests/minute/IP, confirmed live on the `Login` controller), which makes practical timing-based recovery of a 42-character random token computationally infeasible over a real network in any reasonable timeframe. This finding is reported as a defense-in-depth code-quality fix rather than a demonstrated exploit.

##### Impact
Low in practice due to the endpoint's own rate limiting, but a real deviation from secure-coding best practice for comparing security tokens. Worth fixing as a free, one-line change that removes the theoretical gap entirely, in case the rate limit is ever relaxed or bypassed by a future change.

## References

- WEB: <https://github.com/tastyigniter/TastyIgniter/security/advisories/GHSA-46f8-hgf3-9p6m>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-134023>
- WEB: <https://github.com/tastyigniter/ti-ext-user/pull/47>
- WEB: <https://github.com/tastyigniter/ti-ext-user/commit/a4b10ba2ccff2e00889496ffa98ad61732922ca6>
- PACKAGE: <https://github.com/tastyigniter/TastyIgniter>
- WEB: <https://github.com/tastyigniter/ti-ext-user/releases/tag/v4.2.0>
