---
id: "ghsa-xjj6-f33q-929c"
title: "GHSA-xjj6-f33q-929c: undici vulnerable to Denial of Service via unhandled error on excessive content-encodings"
aliases:
  - "GHSA-xjj6-f33q-929c"
  - "CVE-2026-109869"
order: 79738976
ghsa:
  id: "GHSA-xjj6-f33q-929c"
  severity: "HIGH"
  published: "2026-10-23T22:14:31Z"
  modified: "2026-10-23T22:14:31Z"
  ecosystems:
    - "npm"
  packages:
    - "undici"
  cwes:
    - "CWE-248"
    - "CWE-459"
---

# GHSA-xjj6-f33q-929c: undici vulnerable to Denial of Service via unhandled error on excessive content-encodings

| Field | Value |
| --- | --- |
| Advisory | GHSA-xjj6-f33q-929c |
| Aliases | CVE-2026-109869 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html), [CWE-459](https://cwe.mitre.org/data/definitions/459.html) |
| Published | 2026-10-23T22:14:31Z |
| Modified | 2026-10-23T22:14:31Z |
| Reviewed by GitHub | 2026-10-23T22:14:31Z |
| Published by NVD | 2026-10-15T19:17:21Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | undici | introduced 6.23.0, fixed 6.29.1 |  |
| npm | undici | introduced 7.18.0, fixed 7.30.1 |  |
| npm | undici | introduced 8.0.0, fixed 8.12.2 |  |

## Details

##### Impact

undici's `fetch()` crashes the Node.js process when a malicious server returns a response with more than five content codings and closes the connection before sending the body. undici rejects such responses (a content-encoding limit), but it created the internal response stream before that check and returned without attaching an error listener or aborting the request. The early close then surfaces a content-length mismatch on that orphaned internal stream, which Node.js treats as an unhandled `error` and terminates the process. A remote, unauthenticated server can trigger this with a single response, even when the application correctly catches the `fetch()` rejection. undici 6.x, 7.x, and 8.x are affected.

##### Patches

Upgrade to `6.29.1`, `7.30.1`, or `8.12.2`. undici now validates the content-encoding chain before creating the internal body stream and aborts the response when the limit is exceeded, so no error can surface on an orphaned stream.

##### Workarounds

None.

## References

- WEB: <https://github.com/nodejs/undici/security/advisories/GHSA-xjj6-f33q-929c>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-109869>
- WEB: <https://github.com/nodejs/undici/commit/07ded4941b1e72afec862958c3b8ddf468f3b429>
- WEB: <https://github.com/nodejs/undici/commit/1325a87dfb3492f8e87e6b0a84b3bda4e82e3436>
- WEB: <https://github.com/nodejs/undici/commit/b5084c7dc239172d75c336b1cd51ddac023938a5>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/nodejs/undici>
- WEB: <https://github.com/nodejs/undici/releases/tag/v6.29.1>
- WEB: <https://github.com/nodejs/undici/releases/tag/v7.30.1>
- WEB: <https://github.com/nodejs/undici/releases/tag/v8.12.2>
