---
id: "ghsa-package-pypi-openssl-encrypt"
title: "openssl-encrypt"
aliases:
  - "PyPI/openssl-encrypt"
  - "openssl-encrypt (PyPI)"
  - "pkg:pypi/openssl-encrypt"
ghsaPackage:
  ecosystem: "PyPI"
  name: "openssl-encrypt"
  advisories: 13
  low: 1
  moderate: 10
  high: 1
  critical: 1
  latest: "2026-12-03"
---

# openssl-encrypt

Security advisories reviewed by GitHub for the PyPI package openssl-encrypt: 13 advisories (1 critical, 1 high, 10 moderate, 1 low), most recently published 2026-12-03. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=openssl-encrypt>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-p9g8-wvh4-2jmx](https://github.com/advisories/GHSA-p9g8-wvh4-2jmx) (CVE-2026-74870) | LOW | openssl-encrypt HSM diagnostics and debug logging expose hardware-derived data | introduced 0, fixed 1.4.8 | 1.4.8 | 2026-12-03 |
| [GHSA-pj8r-rv9w-cfg8](https://github.com/advisories/GHSA-pj8r-rv9w-cfg8) (withdrawn) | MODERATE | Duplicate Advisory: openssl-encrypt sequential XOR cancels the last key-derivation stage | introduced 0 |  | 2026-08-17 |
| [GHSA-q9f6-q6m5-f5h2](https://github.com/advisories/GHSA-q9f6-q6m5-f5h2) (withdrawn) | HIGH | Duplicate Advisory: openssl-encrypt HSM diagnostics and debug logging expose hardware-derived data | introduced 0, fixed 1.4.8 | 1.4.8 | 2026-08-17 |
| [GHSA-c65f-x25w-62jv](https://github.com/advisories/GHSA-c65f-x25w-62jv) | MODERATE | openssl-encrypt has CORS wildcard with allow_credentials=True in standalone servers | introduced 0, fixed 1.4.0 | 1.4.0 | 2026-04-01 |
| [GHSA-4rh7-jwg9-m28m](https://github.com/advisories/GHSA-4rh7-jwg9-m28m) | MODERATE | openssl-encrypt accepts refresh tokens as URL query parameters causing token leakage | introduced 0, fixed 1.4.0 | 1.4.0 | 2026-04-01 |
| [GHSA-2vhw-q7vh-7xv2](https://github.com/advisories/GHSA-2vhw-q7vh-7xv2) | MODERATE | openssl-encrypt's readiness endpoint leaks database error details to unauthenticated callers | introduced 0, fixed 1.4.0 | 1.4.0 | 2026-04-01 |
| [GHSA-hvc7-763r-4f3h](https://github.com/advisories/GHSA-hvc7-763r-4f3h) | MODERATE | openssl-encrypt has no owner verification on key revocation — any client can revoke any key | introduced 0, fixed 1.4.0 | 1.4.0 | 2026-04-01 |
| [GHSA-8h88-gxp3-j7pg](https://github.com/advisories/GHSA-8h88-gxp3-j7pg) | MODERATE | openssl-encrypt's unverified key bundle from_dict() + to_identity() path allows encryption to attacker keys | introduced 0, fixed 1.4.0 | 1.4.0 | 2026-04-01 |
| [GHSA-425g-fjhq-5h92](https://github.com/advisories/GHSA-425g-fjhq-5h92) | MODERATE | openssl-encrypt silently skips schema validation when jsonschema library is not installed | introduced 0, fixed 1.4.0 | 1.4.0 | 2026-03-31 |
| [GHSA-vfgx-5q85-58q3](https://github.com/advisories/GHSA-vfgx-5q85-58q3) | MODERATE | openssl-encrypt has non-cryptographic PRNG used for steganography pixel selection | introduced 0, fixed 1.4.0 | 1.4.0 | 2026-03-31 |
| [GHSA-h3m5-p59h-x88p](https://github.com/advisories/GHSA-h3m5-p59h-x88p) | MODERATE | openssl-encrypt has visible password in process list via --password CLI argument | introduced 0, fixed 1.4.0 | 1.4.0 | 2026-03-31 |
| [GHSA-h45m-mgcp-q388](https://github.com/advisories/GHSA-h45m-mgcp-q388) | CRITICAL | openssl-encrypt: TOTP rate limiter is in-memory only — not shared across workers, lost on restart | introduced 0, fixed 1.4.0 | 1.4.0 | 2026-03-31 |
| [GHSA-j48q-4c78-rhf9](https://github.com/advisories/GHSA-j48q-4c78-rhf9) | MODERATE | openssl-encrypt: Dynamic .so loading for Whirlpool uses broad glob pattern without integrity verification | introduced 0, fixed 1.4.0 | 1.4.0 | 2026-03-31 |
