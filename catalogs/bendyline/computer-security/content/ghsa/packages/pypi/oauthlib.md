---
id: "ghsa-package-pypi-oauthlib"
title: "oauthlib"
aliases:
  - "PyPI/oauthlib"
  - "oauthlib (PyPI)"
  - "pkg:pypi/oauthlib"
ghsaPackage:
  ecosystem: "PyPI"
  name: "oauthlib"
  advisories: 5
  high: 2
  moderate: 3
  latest: "2026-10-30"
---

# oauthlib

Security advisories reviewed by GitHub for the PyPI package oauthlib: 5 advisories (2 high, 3 moderate), most recently published 2026-10-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=oauthlib>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7984-qgvg-3j9c](../../2026/10/GHSA-7984-qgvg-3j9c.md) (CVE-2026-118669) | HIGH | OAuthLib: Token grants can use attacker-supplied client_id for authorization after authenticating a different client | introduced 0, fixed 4.0.0 | 4.0.0 | 2026-10-30 |
| [GHSA-3jp2-3mrg-2vxc](../../2026/10/GHSA-3jp2-3mrg-2vxc.md) (CVE-2026-49272) | HIGH | OAuthLib: Bearer token can be retrieved as long as client knows a valid client ID for device workflow | introduced 3.3.0, fixed 4.0.1 | 4.0.1 | 2026-10-27 |
| [GHSA-xpv3-w29h-x7cv](https://github.com/advisories/GHSA-xpv3-w29h-x7cv) (CVE-2026-49265) | MODERATE | Oauthlib: Timing Attack Vulnerability in PKCE code_verifier Comparison (CWE-208) | introduced 3.0.0, fixed 4.0.0 | 4.0.0 | 2026-09-29 |
| [GHSA-hj66-6f7g-4r5v](https://github.com/advisories/GHSA-hj66-6f7g-4r5v) (CVE-2026-49264) | MODERATE | Oauthlib : Unsafe JSONP callback injection in RevocationEndpoint allows arbitrary JavaScript response generation | introduced 0.6.1, fixed 4.0.0 | 4.0.0 | 2026-09-29 |
| [GHSA-3pgj-pg6c-r5p7](https://github.com/advisories/GHSA-3pgj-pg6c-r5p7) (CVE-2022-36087) | MODERATE | OAuthLib vulnerable to DoS when attacker provides malicious IPV6 URI | introduced 3.1.1, fixed 3.2.2 | 3.2.2 | 2022-09-16 |
