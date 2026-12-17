---
id: "ghsa-fh39-c73x-5pjv"
title: "GHSA-fh39-c73x-5pjv: Quasar Framework: Development TLS private keys are cached with overly permissive filesystem permissions"
aliases:
  - "GHSA-fh39-c73x-5pjv"
  - "CVE-2026-106105"
order: 79738992
ghsa:
  id: "GHSA-fh39-c73x-5pjv"
  severity: "HIGH"
  published: "2026-10-07T16:16:18Z"
  modified: "2026-10-07T16:16:18Z"
  ecosystems:
    - "npm"
  packages:
    - "@quasar/ssl-certificate"
    - "@quasar/cli"
    - "@quasar/app-vite"
  cwes:
    - "CWE-732"
---

# GHSA-fh39-c73x-5pjv: Quasar Framework: Development TLS private keys are cached with overly permissive filesystem permissions

| Field | Value |
| --- | --- |
| Advisory | GHSA-fh39-c73x-5pjv |
| Aliases | CVE-2026-106105 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-732](https://cwe.mitre.org/data/definitions/732.html) |
| Published | 2026-10-07T16:16:18Z |
| Modified | 2026-10-07T16:16:18Z |
| Reviewed by GitHub | 2026-10-07T16:16:18Z |
| Published by NVD | 2026-10-06T18:16:51Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @quasar/ssl-certificate | introduced 0, fixed 2.1.0 | \<= 2.0.0 |
| npm | @quasar/cli | introduced 0, fixed 5.0.4 | \<= 5.0.3 |
| npm | @quasar/app-vite | introduced 0, fixed 3.3.0 | \<= 3.2.0 |

## Details

The `@quasar/ssl-certificate` development utility caches a combined PEM containing a generated private key and certificate without explicitly restricting its filesystem permissions. On systems with a typical process umask, the PEM can be readable by other local users. A local attacker with filesystem access could copy and reuse the private key to impersonate a development TLS endpoint in an environment that trusts the certificate.

The generated certificate was also unnecessarily CA-capable and included broad key usages beyond its localhost HTTPS purpose. Its IPv6 loopback entry was encoded as a DNS name rather than an IP subject alternative name.

The remediation writes and repairs the cached PEM with owner-only permissions on supported platforms, generates a non-CA server-auth leaf certificate with constrained key usage, corrects the IPv6 loopback SAN, and bases cache expiry on content modification time so permission metadata changes cannot extend the certificate lifetime. This issue does not expose the key remotely by itself; exploitation requires another local user to be able to read the cached PEM file.

## References

- WEB: <https://github.com/quasarframework/quasar/security/advisories/GHSA-fh39-c73x-5pjv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106105>
- WEB: <https://github.com/quasarframework/quasar/commit/b719460aa78e88714b8a1b7ca68267234d217575>
- PACKAGE: <https://github.com/quasarframework/quasar>
- WEB: <https://github.com/quasarframework/quasar/releases/tag/@quasar/app-vite-v3.3.0>
- WEB: <https://github.com/quasarframework/quasar/releases/tag/@quasar/cli-v5.0.4>
