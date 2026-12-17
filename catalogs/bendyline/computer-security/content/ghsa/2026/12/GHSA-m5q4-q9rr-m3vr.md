---
id: "ghsa-m5q4-q9rr-m3vr"
title: "GHSA-m5q4-q9rr-m3vr: Apollo Router Demand Control Vulnerable to Cost-Limit Bypass via Negative and Oversized List Sizes"
aliases:
  - "GHSA-m5q4-q9rr-m3vr"
  - "CVE-2026-102285"
order: 79738790
ghsa:
  id: "GHSA-m5q4-q9rr-m3vr"
  severity: "HIGH"
  published: "2026-12-09T19:36:25Z"
  modified: "2026-12-09T19:36:26Z"
  ecosystems:
    - "crates.io"
  packages:
    - "apollo-router"
  cwes:
    - "CWE-1284"
---

# GHSA-m5q4-q9rr-m3vr: Apollo Router Demand Control Vulnerable to Cost-Limit Bypass via Negative and Oversized List Sizes

| Field | Value |
| --- | --- |
| Advisory | GHSA-m5q4-q9rr-m3vr |
| Aliases | CVE-2026-102285 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-1284](https://cwe.mitre.org/data/definitions/1284.html) |
| Published | 2026-12-09T19:36:25Z |
| Modified | 2026-12-09T19:36:26Z |
| Reviewed by GitHub | 2026-12-09T19:36:25Z |
| Published by NVD | 2026-12-08T17:17:21Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | apollo-router | introduced 2.11.0, fixed 2.16.1 |  |
| crates.io | apollo-router | introduced 2.0.0, fixed 2.10.5 |  |

## Details

#### Summary

A vulnerability in Apollo Router allowed certain operations to bypass configured demand control cost limits. A client-supplied `@listSize` slicing argument provided as a negative value — and, separately, a configured list size exceeding the signed 32-bit integer range — could drive an operation's estimated cost negative, letting operations that should exceed a configured maximum cost pass enforcement.

#### Details

Demand control estimates an operation's cost before execution and, in enforce mode, rejects operations whose estimated cost exceeds a configured maximum. The `@listSize` directive's slicing arguments (for example `first`) are read from the client's operation to size list fields when estimating cost.

Negative slicing values were used unchanged, producing a negative contribution to the estimate. Because the costs of sibling fields are summed, a negative-sized selection could offset the cost of an otherwise-expensive operation and bring the total estimate below the configured maximum, while the expensive portion of the operation still executed. Separately, a configured `list_size` above the signed 32-bit integer range could wrap to a negative value with the same effect.

#### Who Is Impacted

Operators using Apollo Router demand control in enforce mode. Demand control is opt-in; operators who have not enabled it are not affected.

#### Fix

List sizes are now bounded to non-negative values before cost is computed: negative slicing arguments are clamped to zero, and configured list sizes use a saturating conversion. An operation's estimated cost can no longer be driven below zero.

### Patches

This has been remediated in `apollo-router` versions 2.10.5 and 2.16.1.

### Workarounds

Demand control is opt-in, so operators who have not enabled it are not affected. There is no configuration-based workaround for operators relying on demand control; affected operators should upgrade to a patched version.

#### Acknowledgements

Apollo GraphQL appreciates the efforts of the security community in identifying and improving the security of Apollo Router's demand control mechanisms.

## References

- WEB: <https://github.com/apollographql/router/security/advisories/GHSA-m5q4-q9rr-m3vr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102285>
- WEB: <https://github.com/apollographql/router/commit/16f4198fba1756a601ffba37842eb6ff7932e049>
- WEB: <https://github.com/apollographql/router/commit/e022b488bb25b41591b11b2f0ea131919022fd2f>
- PACKAGE: <https://github.com/apollographql/router>
- WEB: <https://github.com/apollographql/router/releases/tag/v2.10.5>
- WEB: <https://github.com/apollographql/router/releases/tag/v2.16.1>
