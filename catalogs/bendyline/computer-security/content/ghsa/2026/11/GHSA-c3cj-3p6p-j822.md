---
id: "ghsa-c3cj-3p6p-j822"
title: "GHSA-c3cj-3p6p-j822: Jane: $ref resolution performs SSRF + LFI (path traversal) at code-generation time (jane-php)"
aliases:
  - "GHSA-c3cj-3p6p-j822"
  - "CVE-2026-63415"
order: 79738879
ghsa:
  id: "GHSA-c3cj-3p6p-j822"
  severity: "HIGH"
  published: "2026-11-20T00:07:32Z"
  modified: "2026-11-20T00:07:32Z"
  ecosystems:
    - "Packagist"
  packages:
    - "jane-php/open-api-3"
  cwes:
    - "CWE-22"
    - "CWE-611"
    - "CWE-918"
    - "CWE-98"
---

# GHSA-c3cj-3p6p-j822: Jane: \$ref resolution performs SSRF + LFI (path traversal) at code-generation time (jane-php)

| Field | Value |
| --- | --- |
| Advisory | GHSA-c3cj-3p6p-j822 |
| Aliases | CVE-2026-63415 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:A/VC:H/VI:L/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html), [CWE-611](https://cwe.mitre.org/data/definitions/611.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html), [CWE-98](https://cwe.mitre.org/data/definitions/98.html) |
| Published | 2026-11-20T00:07:32Z |
| Modified | 2026-11-20T00:07:32Z |
| Reviewed by GitHub | 2026-11-20T00:07:32Z |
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
jane-php resolves external `$ref` targets at code-generation time via `file_get_contents($ref)` (jane-php/json-schema-runtime/Reference.php::doResolve) with no scheme/path restriction. An attacker-controlled OpenAPI document can therefore cause: `$ref: 'http://attacker/x'` -> SSRF (HTTP GET at gen time; response inlined = RFI); `$ref: '/abs/file'` -> LFI; `$ref: '../secret.yaml'` -> path-traversal LFI (CWE-22, arbitrary local JSON/YAML read). Verified 7.11.2/PHP8.1 (listener records the fetch; remote + `../` local content inlined into the generated code). `file://` rejected. CWE-918/CWE-98/CWE-611/CWE-22.

##### Details
```php
// Reference.php::doResolve()
$contents = file_get_contents($fragment); // $fragment = attacker-controlled $ref URI
```

##### Impact
Generating PHP with jane from an attacker-influenced OpenAPI document issues HTTP requests to attacker-chosen URLs (SSRF — internal services, cloud metadata) and reads arbitrary local files (LFI via `../`), at build/CI time, inlining results into the output.

##### PoC
`reproduce.sh` (+ `make_spec.py`, `gen.php`): runs jane on a remote-\$ref spec (local listener records the SSRF, output checked for the inlined response) and a `../`-traversal local-\$ref spec (output checked for the leaked file).

##### Suggested fix
Disable remote `$ref` fetching by default (or allow-list); confine local `$ref` to the spec directory (reject absolute paths and `..`). Don't `file_get_contents($ref)` on attacker-controlled URIs.

[maintainer-report.txt](https://github.com/user-attachments/files/29497381/maintainer-report.txt)
[reproduce.sh](https://github.com/user-attachments/files/29497382/reproduce.sh)
[gen.php](https://github.com/user-attachments/files/29497384/gen.php)
[make_spec.py](https://github.com/user-attachments/files/29497385/make_spec.py)

## References

- WEB: <https://github.com/janephp/janephp/security/advisories/GHSA-c3cj-3p6p-j822>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63415>
- WEB: <https://github.com/janephp/janephp/pull/961>
- WEB: <https://github.com/janephp/janephp/commit/75f2bbf79ca2f2eeb13080a2cebded1263396b49>
- PACKAGE: <https://github.com/janephp/janephp>
- WEB: <https://github.com/janephp/janephp/releases/tag/v7.12.0>
