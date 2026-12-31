---
id: "ghsa-4vv7-w5fq-6r65"
title: "GHSA-4vv7-w5fq-6r65: browser-use: SecurityWatchdog allowed-domains bypass through raw URL prefix matching"
aliases:
  - "GHSA-4vv7-w5fq-6r65"
  - "CVE-2026-136453"
order: 79738875
ghsa:
  id: "GHSA-4vv7-w5fq-6r65"
  severity: "HIGH"
  published: "2026-11-24T21:31:24Z"
  modified: "2026-12-21T23:22:05Z"
  ecosystems:
    - "npm"
  packages:
    - "browser-use"
  cwes:
    - "CWE-187"
---

# GHSA-4vv7-w5fq-6r65: browser-use: SecurityWatchdog allowed-domains bypass through raw URL prefix matching

| Field | Value |
| --- | --- |
| Advisory | GHSA-4vv7-w5fq-6r65 |
| Aliases | CVE-2026-136453 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:N/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-187](https://cwe.mitre.org/data/definitions/187.html) |
| Published | 2026-11-24T21:31:24Z |
| Modified | 2026-12-21T23:22:05Z |
| Reviewed by GitHub | 2026-12-21T23:22:05Z |
| Published by NVD | 2026-11-24T20:18:53Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | browser-use | introduced 0.6.0rc1, fixed 1.0.0 |  |

## Details

browser-use before 1.0.0 contains an allowlist bypass vulnerability in the SecurityWatchdog's _is_url_match function that allows attackers to bypass domain restrictions by exploiting a raw-string startswith() comparison instead of parsed hostname validation. Attackers can craft URLs using userinfo injection or domain prefix confusion (e.g..com@attacker.com or .com.attacker.com) to redirect an LLM-controlled navigation to an arbitrary host, exfiltrating sensitive data such as secrets embedded in the URL to an attacker-controlled endpoint.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-136453>
- WEB: <https://github.com/browser-use/browser-use/pull/6314>
- WEB: <https://github.com/browser-use/browser-use/commit/3752f0e3193926c986c3e5d2a07d40bf2439c5cf>
- WEB: <https://github.com/browser-use/browser-use/releases/tag/1.0.0>
- PACKAGE: <https://github.com/webllm/browser-use>
- WEB: <https://www.vulncheck.com/advisories/browser-use-before-1.0.0-allowlist-bypass-via-is-url-match>
