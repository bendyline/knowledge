---
id: "ghsa-9q7f-p82q-6r7x"
title: "GHSA-9q7f-p82q-6r7x: Tapflow: Unauthenticated relay crash from a truncated multipart upload"
aliases:
  - "GHSA-9q7f-p82q-6r7x"
  - "CVE-2026-161183"
order: 79738771
ghsa:
  id: "GHSA-9q7f-p82q-6r7x"
  severity: "HIGH"
  published: "2026-12-28T19:09:33Z"
  modified: "2026-12-28T19:09:34Z"
  ecosystems:
    - "npm"
  packages:
    - "@tapflowio/relay"
    - "tapflow"
  cwes:
    - "CWE-248"
---

# GHSA-9q7f-p82q-6r7x: Tapflow: Unauthenticated relay crash from a truncated multipart upload

| Field | Value |
| --- | --- |
| Advisory | GHSA-9q7f-p82q-6r7x |
| Aliases | CVE-2026-161183 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-12-28T19:09:33Z |
| Modified | 2026-12-28T19:09:34Z |
| Reviewed by GitHub | 2026-12-28T19:09:33Z |
| Published by NVD | 2026-12-28T18:19:54Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @tapflowio/relay | introduced 0, fixed 0.27.1 |  |
| npm | tapflow | introduced 0, fixed 0.27.1 |  |

## Details

##### Summary
A client that can reach the relay port can stop the relay process without signing in, ending every session on it.

##### Impact
Upload handlers listened for errors on the multipart parser but not on each file's stream. A request body that ends inside a file part makes the parser destroy that stream with an error, and Node turns an `'error'` event with no listener into an uncaught exception.

The invitation-accept endpoint takes uploads without a session, so this needs no sign-in. Profile, settings, comments, builds and recordings uploads had the same pattern behind authentication.

The relay listens on all interfaces by default, so anyone on the LAN can reach it, and with a tunnel configured so can anyone on the internet. No data is read or changed. The relay stops until it is restarted, and the crash can be repeated.

The `tapflow` CLI runs this relay (`tapflow start`, `tapflow relay start`), and so does the Docker image.

A related crash through malformed WebSocket frames, fixed in the same release, is tracked separately in GHSA-m7wx-fpvw-c4pp.

##### Patches
Fixed in **0.27.1**: every uploaded file stream now has an `'error'` listener, so a truncated body ends only that request.

##### What to do
Upgrade to 0.27.1: the `tapflow` CLI, `@tapflowio/relay`, or the Docker image `tapflow/tapflow:0.27.1` / `ghcr.io/jo-duchan/tapflow:0.27.1`.

##### Workarounds
Limit who can reach the relay port (firewall, or a reverse proxy on a trusted network) and run it under a supervisor that restarts it. Neither prevents the crash.

##### Credits
Found during an internal review of the relay's connection handling.

## References

- WEB: <https://github.com/jo-duchan/tapflow/security/advisories/GHSA-9q7f-p82q-6r7x>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161183>
- WEB: <https://github.com/jo-duchan/tapflow/pull/940>
- WEB: <https://github.com/jo-duchan/tapflow/commit/020a9ef382e8ad00d531f4ad29658fb6d680ed05>
- WEB: <https://github.com/jo-duchan/tapflow/commit/ce820c50edb57881fd282c1d7cb2f83c6f9acf07>
- PACKAGE: <https://github.com/jo-duchan/tapflow>
- WEB: <https://github.com/jo-duchan/tapflow/releases/tag/v0.27.1>
