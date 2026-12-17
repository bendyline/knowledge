---
id: "ghsa-package-pypi-flyto-core"
title: "flyto-core"
aliases:
  - "PyPI/flyto-core"
  - "flyto-core (PyPI)"
  - "pkg:pypi/flyto-core"
ghsaPackage:
  ecosystem: "PyPI"
  name: "flyto-core"
  advisories: 12
  high: 9
  critical: 3
  latest: "2026-11-20"
---

# flyto-core

Security advisories reviewed by GitHub for the PyPI package flyto-core: 12 advisories (3 critical, 9 high), most recently published 2026-11-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=flyto-core>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6pm8-6f34-9v3g](../../2026/11/GHSA-6pm8-6f34-9v3g.md) (CVE-2026-77316) | HIGH | Flyto2 Core: SSRF guard bypass via DNS rebinding (validate_url_ssrf resolves-then-connects without pinning) | introduced 0, fixed 2.26.8 | 2.26.8 | 2026-11-20 |
| [GHSA-2mr3-rxrq-238c](../../2026/11/GHSA-2mr3-rxrq-238c.md) (CVE-2026-77315) | HIGH | Flyto2 Core: http.paginate follows server-supplied next-page URLs (Link header / cursor) without SSRF revalidation | introduced 0, fixed 2.26.8 | 2.26.8 | 2026-11-20 |
| [GHSA-pfg2-w999-497v](../../2026/11/GHSA-pfg2-w999-497v.md) (CVE-2026-77313) | HIGH | Flyto2 Core: SSRF guard validates the resolved IP but connects by hostname, allowing DNS-rebinding TOCTOU | introduced 0, fixed 2.26.8 | 2.26.8 | 2026-11-20 |
| [GHSA-p34x-fmph-9fjx](../../2026/11/GHSA-p34x-fmph-9fjx.md) (CVE-2026-77312) | CRITICAL | Flyto2 Core: Arbitrary file write via unguarded data.\*/file.\* modules (incomplete fix of CVE-2026-67429) | introduced 0, fixed 2.26.8 | 2.26.8 | 2026-11-20 |
| [GHSA-c9hr-64h3-gxpc](https://github.com/advisories/GHSA-c9hr-64h3-gxpc) (CVE-2026-67424) | HIGH | Flyto2 Core: Guarded HTTP modules follow redirects into internal space without per-hop SSRF revalidation | introduced 0, fixed 2.26.7 | 2.26.7 | 2026-07-30 |
| [GHSA-pgwh-4jj4-qm8v](https://github.com/advisories/GHSA-pgwh-4jj4-qm8v) (CVE-2026-67428) | HIGH | Flyto2 Core: Multiple HTTP-family modules fetch client-controlled URLs without the SSRF guard their siblings apply (SSRF to internal/metadata) | introduced 0, fixed 2.26.7 | 2.26.7 | 2026-07-30 |
| [GHSA-jx74-cqjv-2c67](https://github.com/advisories/GHSA-jx74-cqjv-2c67) (CVE-2026-67426) | CRITICAL | Flyto2 Core: Unauthenticated flyto-verification /run: callback_url SSRF and internal runner-secret exfiltration | introduced 2.26.6, fixed 2.26.7 | 2.26.7 | 2026-07-30 |
| [GHSA-qq9q-xgm3-xv9g](https://github.com/advisories/GHSA-qq9q-xgm3-xv9g) (CVE-2026-67425) | HIGH | Flyto2 Core: LLM/API keys leak to an attacker-controlled base_url | introduced 0, fixed 2.26.7 | 2.26.7 | 2026-07-30 |
| [GHSA-hr7p-wg7r-hg9m](https://github.com/advisories/GHSA-hr7p-wg7r-hg9m) (CVE-2026-67427) | HIGH | Flyto2 Core: \$\{env.VAR\} interpolation reads any env secret despite env.get being denylisted | introduced 0, fixed 2.26.7 | 2.26.7 | 2026-07-30 |
| [GHSA-2956-977x-2w3r](https://github.com/advisories/GHSA-2956-977x-2w3r) (CVE-2026-67429) | CRITICAL | Flyto2 Core: Arbitrary file write via image.download (and other file-writing modules) | introduced 0, fixed 2.26.7 | 2.26.7 | 2026-07-30 |
| [GHSA-h9f9-h6gm-wc85](https://github.com/advisories/GHSA-h9f9-h6gm-wc85) (CVE-2026-55786) | HIGH | flyto-core has Unauthenticated Command Execution via HTTP MCP \`execute_module\` | introduced 2.26.2, fixed 2.26.4 | 2.26.4 | 2026-07-06 |
| [GHSA-794r-5rp2-fpg8](https://github.com/advisories/GHSA-794r-5rp2-fpg8) (CVE-2026-55787) | HIGH | flyto-core has SSRF guard bypass via IPv6 transition addresses (IPv4-mapped / 6to4 / NAT64) in validate_url_ssrf | introduced 0, fixed 2.26.3 | 2.26.3 | 2026-07-06 |
