---
id: "ghsa-g8j9-wcpg-fwqf"
title: "GHSA-g8j9-wcpg-fwqf: ReactNative Run: Untrusted npm lifecycle scripts executed server-side and service bound to all interfaces in reactnative-esm"
aliases:
  - "GHSA-g8j9-wcpg-fwqf"
  - "CVE-2026-161965"
order: 79738770
ghsa:
  id: "GHSA-g8j9-wcpg-fwqf"
  severity: "HIGH"
  published: "2026-12-29T17:48:00Z"
  modified: "2026-12-29T17:48:01Z"
  ecosystems:
    - "npm"
  packages:
    - "rnrun"
  cwes:
    - "CWE-1327"
    - "CWE-829"
---

# GHSA-g8j9-wcpg-fwqf: ReactNative Run: Untrusted npm lifecycle scripts executed server-side and service bound to all interfaces in reactnative-esm

| Field | Value |
| --- | --- |
| Advisory | GHSA-g8j9-wcpg-fwqf |
| Aliases | CVE-2026-161965 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:H` |
| Weaknesses | [CWE-1327](https://cwe.mitre.org/data/definitions/1327.html), [CWE-829](https://cwe.mitre.org/data/definitions/829.html) |
| Published | 2026-12-29T17:48:00Z |
| Modified | 2026-12-29T17:48:01Z |
| Reviewed by GitHub | 2026-12-29T17:48:00Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | rnrun | introduced 0, fixed 0.4.0 |  |

## Details

##### Impact
reactnative-esm ran `npm install` and `bun install` of user-requested packages without `--ignore-scripts`, so a malicious package's lifecycle scripts (preinstall/postinstall) executed on the server. Separately, the service listened on `0.0.0.0:5200`, making it reachable directly from the internet and bypassing the reverse proxy and any edge filtering in front of it. Anyone self-hosting reactnative-esm from a commit before the fix is affected.

##### Patches
Fixed in rnrun-v0.4.0 (commit f9b8a5b5ba6290720ccbf50a86b9c89fa98e746e, PR #75). All installs now pass `--ignore-scripts`, the service binds to `127.0.0.1` by default (override with `ESM_BIND_HOST`), and it runs as an unprivileged sandboxed user. Upgrade to rnrun-v0.4.0 or later.

##### Workarounds
Set `ignore-scripts=true` in the `.npmrc` of the service user and firewall port 5200 from all external interfaces.

##### Credit
Shai Dvash (https://www.linkedin.com/in/shaidv/) for the responsible disclosure.

## References

- WEB: <https://github.com/RapidNative/reactnative-run/security/advisories/GHSA-g8j9-wcpg-fwqf>
- WEB: <https://github.com/RapidNative/reactnative-run/pull/75>
- WEB: <https://github.com/RapidNative/reactnative-run/commit/f9b8a5b5ba6290720ccbf50a86b9c89fa98e746e>
- PACKAGE: <https://github.com/RapidNative/reactnative-run>
- WEB: <https://github.com/RapidNative/reactnative-run/releases/tag/rnrun-v0.4.0>
