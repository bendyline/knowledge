---
id: "ghsa-7r39-x8rp-x2hf"
title: "GHSA-7r39-x8rp-x2hf: debug: Remote debugger cookie is not checked for some kinds of clients"
aliases:
  - "GHSA-7r39-x8rp-x2hf"
  - "CVE-2026-162279"
order: 79738769
ghsa:
  id: "GHSA-7r39-x8rp-x2hf"
  severity: "CRITICAL"
  published: "2026-12-30T21:23:36Z"
  modified: "2026-12-30T21:23:37Z"
  ecosystems:
    - "RubyGems"
  packages:
    - "debug"
  cwes:
    - "CWE-288"
---

# GHSA-7r39-x8rp-x2hf: debug: Remote debugger cookie is not checked for some kinds of clients

| Field | Value |
| --- | --- |
| Advisory | GHSA-7r39-x8rp-x2hf |
| Aliases | CVE-2026-162279 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-288](https://cwe.mitre.org/data/definitions/288.html) |
| Published | 2026-12-30T21:23:36Z |
| Modified | 2026-12-30T21:23:37Z |
| Reviewed by GitHub | 2026-12-30T21:23:36Z |
| Published by NVD | 2026-12-29T22:19:39Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| RubyGems | debug | introduced 0, fixed 1.11.2 |  |

## Details

##### Impact

When the remote debugger is opened with a connection cookie (`--cookie`, `RUBY_DEBUG_COOKIE`, or the `cookie:` option of `DEBUGGER__.open`), the cookie is not checked for some kinds of clients. Such a client can connect without the cookie and execute arbitrary Ruby code in the debuggee process.

This issue is limited to the following situation. You are affected only if you rely on the cookie to keep other people out of the debugger, **and** one of these is true:

* the debugger listens on TCP/IP, and users you do not trust can reach that port (for example, other users on the same host or on the same internal network); or
* the debugger listens on TCP/IP on an interface reachable from outside (for example, an external network or the Internet).

Most deployments are not affected:

* The debugger does not accept remote connections unless it is explicitly opened (`rdbg --open`, `DEBUGGER__.open`, `RUBY_DEBUG_OPEN`, etc.).
* The default UNIX domain socket is created in a directory with mode `0700`, so only the same user can connect.
* TCP/IP listens on `127.0.0.1` by default.
* A debugger opened without a cookie accepts any client by design, so there is no cookie to bypass.

##### Patches

Fixed in debug 1.11.2. When a cookie is configured, DAP and CDP connections are rejected, because neither protocol can carry the cookie. Users who connect from VS Code or Chrome DevTools must not set a cookie.

##### Workarounds

Do not rely on the cookie for access control. Keep the debugger on the default UNIX domain socket, or bind TCP to `127.0.0.1` and restrict who can reach it.

## References

- WEB: <https://github.com/ruby/debug/security/advisories/GHSA-7r39-x8rp-x2hf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-162279>
- WEB: <https://github.com/ruby/debug/commit/868870de106aff824932d81a7af342a27d379413>
- PACKAGE: <https://github.com/ruby/debug>
- WEB: <https://github.com/ruby/debug/releases/tag/v1.11.2>
