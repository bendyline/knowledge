---
id: "ghsa-c25c-x5r7-2v5m"
title: "GHSA-c25c-x5r7-2v5m: Laravel: Numeric validation can exhaust resources via extreme exponent input"
aliases:
  - "GHSA-c25c-x5r7-2v5m"
  - "CVE-2026-142610"
order: 79738795
ghsa:
  id: "GHSA-c25c-x5r7-2v5m"
  severity: "HIGH"
  published: "2026-12-04T00:07:19Z"
  modified: "2026-12-04T00:07:19Z"
  ecosystems:
    - "Packagist"
  packages:
    - "laravel/framework"
  cwes:
    - "CWE-770"
---

# GHSA-c25c-x5r7-2v5m: Laravel: Numeric validation can exhaust resources via extreme exponent input

| Field | Value |
| --- | --- |
| Advisory | GHSA-c25c-x5r7-2v5m |
| Aliases | CVE-2026-142610 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-04T00:07:19Z |
| Modified | 2026-12-04T00:07:19Z |
| Reviewed by GitHub | 2026-12-04T00:07:19Z |
| Published by NVD | 2026-12-02T23:18:40Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | laravel/framework | introduced 0, fixed 12.74.0 |  |
| Packagist | laravel/framework | introduced 13.0.0, fixed 13.44.1 |  |

## Details

##### Impact

The `multiple_of` validation rule, and the `gt`, `gte`, `lt` and `lte` rules when they compare against another numeric field, expand numeric input using arbitrary-precision arithmetic without bounding its exponent. A request containing a very small or very large exponent value, such as one in scientific notation, can cause excessive memory and CPU use and may exhaust PHP's memory limit. Applications are affected when these rules are applied to an unbounded numeric field, with no preceding bounding rule such as `min`, `max` or `between` combined with `bail`. Comparisons against literal numbers, and the `min`, `max`, `between` and `size` rules, are not affected.

##### Patches

The fix applies the framework's existing exponent range guard to these rules. It has been merged to the 12.x and 13.x branches: https://github.com/laravel/framework/pull/62589 and https://github.com/laravel/framework/pull/62590.

##### Workarounds

Bound the value before the affected rule and stop on failure, for example `bail|numeric|min:0|max:100|multiple_of:2`. Setting a low PHP memory limit can also make PHP stop early with a fatal error.

## References

- WEB: <https://github.com/laravel/framework/security/advisories/GHSA-c25c-x5r7-2v5m>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-142610>
- WEB: <https://github.com/laravel/framework/pull/62589>
- WEB: <https://github.com/laravel/framework/pull/62590>
- WEB: <https://github.com/laravel/framework/commit/bfb21ce13956c4ed4e38c3011d98bc96c509223d>
- WEB: <https://github.com/laravel/framework/commit/d3dfc8cfa8e6966febddfb7c8914fa6d8f39d1f5>
- PACKAGE: <https://github.com/laravel/framework>
- WEB: <https://github.com/laravel/framework/releases/tag/v12.74.0>
- WEB: <https://github.com/laravel/framework/releases/tag/v13.44.1>
