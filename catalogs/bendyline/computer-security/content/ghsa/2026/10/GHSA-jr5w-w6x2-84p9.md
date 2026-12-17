---
id: "ghsa-jr5w-w6x2-84p9"
title: "GHSA-jr5w-w6x2-84p9: Electron: Mitigation for compromised eMudhra intermediate certificates"
aliases:
  - "GHSA-jr5w-w6x2-84p9"
  - "CVE-2026-115570"
order: 79738976
ghsa:
  id: "GHSA-jr5w-w6x2-84p9"
  severity: "HIGH"
  published: "2026-10-23T20:53:41Z"
  modified: "2026-10-23T20:53:41Z"
  ecosystems:
    - "npm"
  packages:
    - "electron"
  cwes:
    - "CWE-299"
---

# GHSA-jr5w-w6x2-84p9: Electron: Mitigation for compromised eMudhra intermediate certificates

| Field | Value |
| --- | --- |
| Advisory | GHSA-jr5w-w6x2-84p9 |
| Aliases | CVE-2026-115570 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-299](https://cwe.mitre.org/data/definitions/299.html) |
| Published | 2026-10-23T20:53:41Z |
| Modified | 2026-10-23T20:53:41Z |
| Reviewed by GitHub | 2026-10-23T20:53:41Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | electron | introduced 45.0.0-alpha.1, fixed 45.0.0-beta.6 |  |
| npm | electron | introduced 44.0.0-alpha.1, fixed 44.9.1 |  |
| npm | electron | introduced 43.0.0-alpha.1, fixed 43.8.1 |  |
| npm | electron | introduced 0, fixed 42.11.16 |  |

## Details

##### Impact

A set of eMudhra intermediate certificates were compromised and are being blocked by browsers and other TLS clients. This Electron update adds the same block to both Chromium networking and Node.js `tls`, `https` and `fetch`. On earlier versions, an attacker holding a certificate issued through these intermediates and able to intercept network traffic could impersonate a TLS server to an app.

Apps are only affected if they make TLS connections over a network an attacker can intercept. Apps that make no network connections are not affected.

Other software has shipped the same mitigation, including Go (CVE-2026-111943) and Firefox (CVE-2026-113470).

##### Workarounds

There are no app side workarounds, you must update to a patched version of Electron.

##### Fixed Versions

* `45.0.0-beta.6`
* `44.9.1`
* `43.8.1`
* `42.11.16`

##### For more information

If you have any questions or comments about this advisory, email us at [security@electronjs.org](mailto:security@electronjs.org)

## References

- WEB: <https://github.com/electron/electron/security/advisories/GHSA-jr5w-w6x2-84p9>
- WEB: <https://github.com/electron/electron/pull/55127>
- WEB: <https://github.com/electron/electron/pull/55128>
- WEB: <https://github.com/electron/electron/pull/55129>
- WEB: <https://github.com/electron/electron/pull/55130>
- WEB: <https://github.com/electron/electron/commit/093583c71be71c85453e6e225137bf2af755fbcc>
- WEB: <https://github.com/electron/electron/commit/1d2f13b1985444a38abf389db38228ac42f5bcad>
- WEB: <https://github.com/electron/electron/commit/817c43f925677eb88034bfba4f0b8dfd28e7ad20>
- WEB: <https://github.com/electron/electron/commit/e02265be96c5e13ae43644ef482b718e1e800499>
- PACKAGE: <https://github.com/electron/electron>
- WEB: <https://github.com/electron/electron/releases/tag/v42.11.16>
- WEB: <https://github.com/electron/electron/releases/tag/v43.8.1>
- WEB: <https://github.com/electron/electron/releases/tag/v44.9.1>
- WEB: <https://github.com/electron/electron/releases/tag/v45.0.0-beta.6>
