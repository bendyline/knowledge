---
id: "ghsa-pxh3-4qqv-58mg"
title: "GHSA-pxh3-4qqv-58mg: Servo Sandbox bypass: declarative refresh can auto-navigate a sandboxed iframe"
aliases:
  - "GHSA-pxh3-4qqv-58mg"
  - "CVE-2026-61713"
order: 79738880
ghsa:
  id: "GHSA-pxh3-4qqv-58mg"
  severity: "HIGH"
  published: "2026-11-19T20:45:22Z"
  modified: "2026-11-19T20:45:22Z"
  ecosystems:
    - "crates.io"
  packages:
    - "servo"
  cwes:
    - "CWE-693"
---

# GHSA-pxh3-4qqv-58mg: Servo Sandbox bypass: declarative refresh can auto-navigate a sandboxed iframe

| Field | Value |
| --- | --- |
| Advisory | GHSA-pxh3-4qqv-58mg |
| Aliases | CVE-2026-61713 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:L` |
| Weaknesses | [CWE-693](https://cwe.mitre.org/data/definitions/693.html) |
| Published | 2026-11-19T20:45:22Z |
| Modified | 2026-11-19T20:45:22Z |
| Reviewed by GitHub | 2026-11-19T20:45:22Z |
| Published by NVD | 2026-11-17T22:19:20Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | servo | introduced 0, fixed 0.3.0 |  |

## Details

A sandboxed iframe can auto-navigate itself via declarative refresh even when automatic features should be blocked. This allows attacker-controlled embedded content to redirect itself without user action.

##### Summary
Servo allows a sandboxed iframe to auto-navigate itself via declarative refresh in configurations that should block automatic features.

The issue reproduces in the must-block rows of the matrix:

- `sandbox=""`
- `sandbox="allow-same-origin"`
- `sandbox="allow-forms"`
- `sandbox="allow-same-origin allow-forms"`

This is a client-side sandbox-policy bypass. It does not by itself prove script execution or parent DOM access, but it does let attacker-controlled sandboxed content redirect itself without user action.

##### Details
The declarative refresh path is missing sandbox enforcement:

- [components/script/dom/document/document.rs:239] `RefreshRedirectDue::invoke()` contains `TODO: check sandbox`
- [components/script/dom/document/document.rs:4522] the refresh scheduler contains `TODO: handle active sandboxing flag`

The implementation currently schedules and executes the refresh without enforcing the sandboxed automatic-features restriction described by the HTML spec comments in the same code.

What I observed:

- In Servo, the must-block rows above navigated successfully.
- In Chrome, the same rows were blocked.

##### PoC
Serve the HTML files in this folder over HTTP.

Files:
- [child.html](https://github.com/user-attachments/files/27770907/child.html)
- [success.html](https://github.com/user-attachments/files/27770910/success.html)
- [viewer.html](https://github.com/user-attachments/files/27770911/viewer.html)

Steps:

1. Open `viewer.html` over HTTP.
2. The page shows a visible sandboxed iframe.
3. In a correct browser, the iframe stays on `child.html`.
4. In Servo, the iframe visibly turns into the `success.html` page.

##### Impact
This is a client-side sandbox-policy bypass.

Confirmed impact:

- autonomous iframe self-navigation in sandbox configurations that should block it
- framed phishing / content swap after initial render
- redirect loops / annoyance / limited DoS

## References

- WEB: <https://github.com/servo/servo/security/advisories/GHSA-pxh3-4qqv-58mg>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-61713>
- WEB: <https://github.com/servo/servo/pull/45116>
- WEB: <https://github.com/servo/servo/commit/70df09e72f40fab45493ffee3821e7a1a31ae4d2>
- PACKAGE: <https://github.com/servo/servo>
- WEB: <https://github.com/servo/servo/releases/tag/v0.3.0>
