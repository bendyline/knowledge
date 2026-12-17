---
id: "ghsa-qx66-fv34-fjm8"
title: "GHSA-qx66-fv34-fjm8: TanStack Router: Unauthenticated reflected XSS in TanStack Start server-function responses"
aliases:
  - "GHSA-qx66-fv34-fjm8"
  - "CVE-2026-102989"
order: 79738984
ghsa:
  id: "GHSA-qx66-fv34-fjm8"
  severity: "CRITICAL"
  published: "2026-10-15T20:22:20Z"
  modified: "2026-10-15T20:22:21Z"
  ecosystems:
    - "npm"
  packages:
    - "@tanstack/start-server-core"
    - "@tanstack/react-start"
    - "@tanstack/solid-start"
    - "@tanstack/vue-start"
  cwes:
    - "CWE-79"
---

# GHSA-qx66-fv34-fjm8: TanStack Router: Unauthenticated reflected XSS in TanStack Start server-function responses

| Field | Value |
| --- | --- |
| Advisory | GHSA-qx66-fv34-fjm8 |
| Aliases | CVE-2026-102989 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:H/A:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-15T20:22:20Z |
| Modified | 2026-10-15T20:22:21Z |
| Reviewed by GitHub | 2026-10-15T20:22:20Z |
| Published by NVD | 2026-10-13T17:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @tanstack/start-server-core | introduced 1.143.12, fixed 1.169.39 |  |
| npm | @tanstack/react-start | introduced 1.143.12, fixed 1.168.60 |  |
| npm | @tanstack/solid-start | introduced 1.143.12, fixed 1.168.57 |  |
| npm | @tanstack/vue-start | introduced 1.143.12, fixed 1.168.56 |  |

## Details

#### Impact

An unauthenticated attacker can craft a URL to a server function in an affected TanStack Start app. If someone opens the link, the app can return attacker-controlled HTML from its own origin and run the attacker's JavaScript there. The script can access same-origin data available to that visitor and make requests with their authority.

#### Cause

The server-function transport can pass request payload fields into internal middleware state instead of limiting them to public input fields. A malformed payload can leave an attacker-controlled result in the error path. Response handling can then treat a response-shaped object as an HTTP response.

#### Affected versions

Published versions of `@tanstack/start-server-core`, `@tanstack/react-start`, `@tanstack/solid-start`, and `@tanstack/vue-start` from `1.143.12` up to, but not including, their respective patched versions are affected. The patched versions are `@tanstack/start-server-core@1.169.39`, `@tanstack/react-start@1.168.60`, `@tanstack/solid-start@1.168.57`, and `@tanstack/vue-start@1.168.56`.

#### Fix

The fix limits client-supplied server-function input to public fields and validates responses at the server boundary. Upgrade to the corresponding patched package version.

#### Temporary mitigations

For the configured server-function path, usually `/_serverFn/*`, an edge or WAF rule can consider blocking requests without the literal `x-tsr-serverFn: true` header and browser document navigations such as `Sec-Fetch-Mode: navigate` or `Accept: text/html`. A restrictive Content Security Policy on server-function responses can provide another browser-side restriction. These are mitigation suggestions, not a complete fix. The header is client-controlled and is not authentication. Test rules against legitimate GET and POST server functions and use a matching version-specific backport where possible.

#### Credits

Lovable helped us discover and report this issue. We thank them for their help.

## References

- WEB: <https://github.com/TanStack/router/security/advisories/GHSA-qx66-fv34-fjm8>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102989>
- WEB: <https://github.com/TanStack/router/pull/8573>
- WEB: <https://github.com/TanStack/router/commit/d521abd71c69f1ff010bb3def4d417cb5fa058cb>
- PACKAGE: <https://github.com/TanStack/router>
- WEB: <https://github.com/TanStack/router/releases/tag/release-2026-09-30-1747>
