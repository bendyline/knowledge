---
id: "ghsa-5m6h-8g35-p3m7"
title: "GHSA-5m6h-8g35-p3m7: Quasar Framework: App Vite SSR and SSG nonce attributes are not safely constrained"
aliases:
  - "GHSA-5m6h-8g35-p3m7"
  - "CVE-2026-106107"
order: 79738992
ghsa:
  id: "GHSA-5m6h-8g35-p3m7"
  severity: "HIGH"
  published: "2026-10-07T16:16:03Z"
  modified: "2026-10-07T16:16:03Z"
  ecosystems:
    - "npm"
  packages:
    - "@quasar/app-vite"
  cwes:
    - "CWE-116"
    - "CWE-79"
---

# GHSA-5m6h-8g35-p3m7: Quasar Framework: App Vite SSR and SSG nonce attributes are not safely constrained

| Field | Value |
| --- | --- |
| Advisory | GHSA-5m6h-8g35-p3m7 |
| Aliases | CVE-2026-106107 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:L/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-07T16:16:03Z |
| Modified | 2026-10-07T16:16:03Z |
| Reviewed by GitHub | 2026-10-07T16:16:03Z |
| Published by NVD | 2026-10-06T18:16:52Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @quasar/app-vite | introduced 0, fixed 3.3.0 | \<= 3.2.0 |

## Details

Several @quasar/app-vite SSR and SSG renderer paths interpolate `ssrContext.nonce` directly into quoted HTML attributes. An application that derives or overrides the nonce using untrusted data can allow a quote to terminate the nonce attribute and inject additional attributes or markup into generated HTML.

Cryptographically generated base64 or base64url nonces are not directly affected because they do not contain HTML attribute delimiters. Exploitation requires an application to place attacker-controlled or otherwise unsafe data in `ssrContext.nonce`.

The remediation centralizes nonce handling across development SSR/SSG, production SSR, production SSG, critical CSS, store-state scripts, and Vue Devtools. It validates the value as a non-empty base64/base64url CSP nonce and HTML-encodes the attribute value before rendering.

## References

- WEB: <https://github.com/quasarframework/quasar/security/advisories/GHSA-5m6h-8g35-p3m7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106107>
- WEB: <https://github.com/quasarframework/quasar/commit/91271c38859bec51e154b60c24497a637ce903d7>
- PACKAGE: <https://github.com/quasarframework/quasar>
- WEB: <https://github.com/quasarframework/quasar/releases/tag/@quasar/app-vite-v3.3.0>
