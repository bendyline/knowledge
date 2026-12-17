---
id: "ghsa-wgw5-9p87-vhvp"
title: "GHSA-wgw5-9p87-vhvp: Duplicate Advisory: ScopingHttpClient Sends the Credentials of Its Default Scope to Other Origins Through Network-Path References"
aliases:
  - "GHSA-wgw5-9p87-vhvp"
order: 79738895
ghsa:
  id: "GHSA-wgw5-9p87-vhvp"
  severity: "HIGH"
  published: "2026-11-04T18:30:55Z"
  modified: "2026-12-01T21:24:57Z"
  withdrawn: "2026-12-01T21:24:57Z"
  ecosystems:
    - "Packagist"
  packages:
    - "symfony/http-client"
    - "symfony/symfony"
  cwes:
    - "CWE-200"
---

# GHSA-wgw5-9p87-vhvp: Duplicate Advisory: ScopingHttpClient Sends the Credentials of Its Default Scope to Other Origins Through Network-Path References

> This advisory was withdrawn on 2026-12-01T21:24:57Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-wgw5-9p87-vhvp |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html) |
| Published | 2026-11-04T18:30:55Z |
| Modified | 2026-12-01T21:24:57Z |
| Withdrawn | 2026-12-01T21:24:57Z |
| Reviewed by GitHub | 2026-12-01T21:24:57Z |
| Published by NVD | 2026-11-04T18:17:43Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | symfony/http-client | introduced 4.3.0, fixed 5.4.56 |  |
| Packagist | symfony/http-client | introduced 6.0.0, fixed 6.4.50 |  |
| Packagist | symfony/http-client | introduced 7.0.0, fixed 7.4.23 |  |
| Packagist | symfony/http-client | introduced 8.0.0, fixed 8.1.11 |  |
| Packagist | symfony/symfony | introduced 4.3.0, fixed 5.4.56 |  |
| Packagist | symfony/symfony | introduced 6.0.0, fixed 6.4.50 |  |
| Packagist | symfony/symfony | introduced 7.0.0, fixed 7.4.23 |  |
| Packagist | symfony/symfony | introduced 8.0.0, fixed 8.1.11 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-gq53-v8w2-gjhj. This link is maintained to preserve external references.

#### Original Description

The component ScopingHttpClient in Symfony HttpClient merges the options of its default scope (such as auth_bearer or auth_basic) into a request before resolving a relative URL against the base_uri, allowing a network-path reference such as "//evil.example/steal" to be sent to another origin together with the default scope’s credentials, and resulting in potential disclosure of those credentials to an attacker-controlled server. This affects Symfony in versions 5.x prior to 5.4.56, 6.x prior to 6.4.50, 7.x prior to 7.4.23, and 8.x prior to 8.1.11.



The resolved URL falls outside the origin of the base URI, yet it keeps the merged options, whereas the absolute spelling "https://evil.example/steal" receives none. The same happens with a different port or user-info part on the same host.









This is reachable whenever an attacker controls the beginning of a URL passed to a client built with a base_uri and credentials, including those created with HttpClient::createForBaseUri() or configured under framework.http_client.scoped_clients.

To solve the issue, after resolving a relative URL against the base URI of the default scope, ScopingHttpClient now compares the scheme and authority of the result with those of the base URI, parsed the way the request is sent.

## References

- WEB: <https://github.com/symfony/symfony/security/advisories/GHSA-gq53-v8w2-gjhj>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-121971>
- WEB: <https://github.com/symfony/symfony/commit/64c34e85bd03b3f8a735d8e1af393659dda91d7c>
- WEB: <https://github.com/FriendsOfPHP/security-advisories/blob/master/symfony/http-client/CVE-2026-121971.yaml>
- WEB: <https://github.com/FriendsOfPHP/security-advisories/blob/master/symfony/symfony/CVE-2026-121971.yaml>

## Additional data

- **aliases**: (none)
