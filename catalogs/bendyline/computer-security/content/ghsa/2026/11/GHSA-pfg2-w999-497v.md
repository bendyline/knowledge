---
id: "ghsa-pfg2-w999-497v"
title: "GHSA-pfg2-w999-497v: Flyto2 Core: SSRF guard validates the resolved IP but connects by hostname, allowing DNS-rebinding TOCTOU"
aliases:
  - "GHSA-pfg2-w999-497v"
  - "CVE-2026-77313"
order: 79738879
ghsa:
  id: "GHSA-pfg2-w999-497v"
  severity: "HIGH"
  published: "2026-11-20T00:09:23Z"
  modified: "2026-11-20T00:09:23Z"
  ecosystems:
    - "PyPI"
  packages:
    - "flyto-core"
  cwes:
    - "CWE-367"
    - "CWE-918"
---

# GHSA-pfg2-w999-497v: Flyto2 Core: SSRF guard validates the resolved IP but connects by hostname, allowing DNS-rebinding TOCTOU

| Field | Value |
| --- | --- |
| Advisory | GHSA-pfg2-w999-497v |
| Aliases | CVE-2026-77313 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:C/C:H/I:L/A:N` |
| Weaknesses | [CWE-367](https://cwe.mitre.org/data/definitions/367.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-11-20T00:09:23Z |
| Modified | 2026-11-20T00:09:23Z |
| Reviewed by GitHub | 2026-11-20T00:09:23Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | flyto-core | introduced 0, fixed 2.26.8 | \<= 2.26.7 |

## Details

#### Summary
`validate_url_ssrf` resolves the hostname, checks the IP against private ranges, then **discards the IP and returns the hostname URL string**. aiohttp performs a fresh, independent DNS resolution at connect time. An attacker controlling DNS for a hostname (TTL 0, alternating public IP and internal IP) passes validation on the first lookup and connects to the internal IP on the second — a classic check-then-use race. SECURITY_SSRF.md line 63 explicitly claims DNS-rebinding is prevented; it is not.

#### Root Cause
`src/core/utils.py:523` returns the hostname URL after validation; the resolved IP is never pinned. A repo grep of `http/` and `utils.py` for `TCPConnector` / `resolver` / `response.history` / `on_request_redirect` / IP-pinning returns NONE. Each module builds a fresh `ClientSession` per call → the connect-time `getaddrinfo` is independent of the validation-time lookup.

#### Impact
Defeats the SSRF guard on ALL modules that call it (readable internal fetch). Independent of IP-range completeness — the private IP is never presented to `is_private_ip`. Requires attacker DNS control + winning the resolution race → AC\:H.

#### Proof of Concept
Code-proven: `validate_url_ssrf` returns the hostname (utils.py:523); no pinned-IP connector anywhere. Two independent resolutions occur (validation-time and aiohttp connect-time).
```
attacker DNS: rebind.attacker.tld TTL 0, alternating public IP and the cloud metadata IP
execute_module http.get {"url":"http://rebind.attacker.tld/latest/meta-data/..."}
```

#### Attack Chain
1. Entry: `http.get {url:"http://rebind.attacker.tld/..."}`. Guard: `validate_url_with_env_config`. Bypass proof: `getaddrinfo(rebind.attacker.tld)` returns the public IP, `is_private_ip=False` (utils.py:511-519); returns the hostname URL (:523) — the IP is discarded.
2. Sink: `session.get("http://rebind.attacker.tld/...")` (get.py:116). aiohttp performs a FRESH independent `getaddrinfo` at connect → now resolves to the internal IP. Bypass proof: no `TCPConnector`/`AsyncResolver`/pinned-IP in `http/` (grep confirms none). Two lookups.
3. Impact: internal fetch, body returned.

#### Bypass Evidence
`utils.py:523` returns the hostname string, not a pinned IP; grep confirms no IP pinning or custom resolver anywhere on the path; fresh `ClientSession` per call guarantees an independent second resolution.

#### Affected Versions
`<= 2.26.6` — `utils.py:523` present on latest release tag; no pinning added on HEAD.

#### Suggested Fix
Resolve the hostname once, pin the validated IP, and connect to that IP (custom `TCPConnector`/resolver) — reject any connect-time resolution that differs. This is the fix SECURITY_SSRF.md already claims is in place.

#### Credit

Vulnerability discovered by zx (Jace).

## References

- WEB: <https://github.com/flytohub/flyto-core/security/advisories/GHSA-pfg2-w999-497v>
- WEB: <https://github.com/flytohub/flyto-core/commit/bf748df864d348004cf45d830bc59f62c5c4a58a>
- PACKAGE: <https://github.com/flytohub/flyto-core>
- WEB: <https://github.com/flytohub/flyto-core/releases/tag/v2.26.8>
