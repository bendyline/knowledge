---
id: "ghsa-xwcw-j52r-34x4"
title: "GHSA-xwcw-j52r-34x4: Jane: Instantiation RCE via parameter description -> raw PHPDoc */ breakout (jane-php/open-api-3)"
aliases:
  - "GHSA-xwcw-j52r-34x4"
  - "CVE-2026-63411"
order: 79738880
ghsa:
  id: "GHSA-xwcw-j52r-34x4"
  severity: "CRITICAL"
  published: "2026-11-19T16:12:11Z"
  modified: "2026-11-19T16:12:11Z"
  ecosystems:
    - "Packagist"
  packages:
    - "jane-php/open-api-3"
  cwes:
    - "CWE-116"
    - "CWE-94"
    - "CWE-95"
---

# GHSA-xwcw-j52r-34x4: Jane: Instantiation RCE via parameter description -\> raw PHPDoc \*/ breakout (jane-php/open-api-3)

| Field | Value |
| --- | --- |
| Advisory | GHSA-xwcw-j52r-34x4 |
| Aliases | CVE-2026-63411 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html), [CWE-95](https://cwe.mitre.org/data/definitions/95.html) |
| Published | 2026-11-19T16:12:11Z |
| Modified | 2026-11-19T16:12:11Z |
| Reviewed by GitHub | 2026-11-19T16:12:11Z |
| Published by NVD | 2026-11-18T22:17:22Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | jane-php/open-api-3 | introduced 0, fixed 7.12.0 |  |

## Details

##### Summary
jane-php (open-api-3) builds PHP via nikic/php-parser (AST), so string literals are escaped -- but PHPDoc comment text is emitted RAW. The generated Client/Endpoint method docblocks embed the parameter description verbatim in a `@param array{ "<name>"?: ... }` block. A `*/` in the parameter description closes the `/** ... */` docblock early and lands in class-body position; because the name is a raw string key (not identifier-mangled), the `*/` and following PHP survive. Injecting `*/ public function __construct(){ <code> } /*` adds an attacker-controlled __construct to the generated Client class, which runs when the client is instantiated -> RCE (CWE-94). Verified 7.11.2/PHP8.1.

##### Impact
Generating a client from an attacker-influenced OpenAPI document and using the generated SDK (instantiating the client, which apps do on every call) runs attacker PHP. CWE-94/95/116.

##### PoC
`reproduce.sh` (+ `make_spec.py`, `gen.php`): scaffolds a composer project with jane-php/open-api-3, generates, instantiates the generated Client, shows the marker.

##### Suggested fix
Neutralize `*/` (e.g. `*/`->`* /`) in all generated PHPDoc text (parameter names, descriptions). Regression-test with a parameter name/description containing `*/`.
[maintainer-report.txt](https://github.com/user-attachments/files/29497314/maintainer-report.txt)
[reproduce.sh](https://github.com/user-attachments/files/29497317/reproduce.sh)
[gen.php](https://github.com/user-attachments/files/29497319/gen.php)
[make_spec.py](https://github.com/user-attachments/files/29497322/make_spec.py)

## References

- WEB: <https://github.com/janephp/janephp/security/advisories/GHSA-xwcw-j52r-34x4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63411>
- WEB: <https://github.com/janephp/janephp/pull/960>
- WEB: <https://github.com/janephp/janephp/commit/0ea379deab5689475d62653b408de62ad3611c7a>
- PACKAGE: <https://github.com/janephp/janephp>
- WEB: <https://github.com/janephp/janephp/releases/tag/v7.12.0>
