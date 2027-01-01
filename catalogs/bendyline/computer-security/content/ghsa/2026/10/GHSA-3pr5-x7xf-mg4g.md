---
id: "ghsa-3pr5-x7xf-mg4g"
title: "GHSA-3pr5-x7xf-mg4g: openapi-typescript-codegen generates executable JavaScript from unescaped OpenAPI strings"
aliases:
  - "GHSA-3pr5-x7xf-mg4g"
  - "CVE-2026-108551"
order: 79738989
ghsa:
  id: "GHSA-3pr5-x7xf-mg4g"
  severity: "CRITICAL"
  published: "2026-10-10T15:30:23Z"
  modified: "2026-12-23T19:21:11Z"
  ecosystems:
    - "npm"
  packages:
    - "openapi-typescript-codegen"
  cwes:
    - "CWE-94"
---

# GHSA-3pr5-x7xf-mg4g: openapi-typescript-codegen generates executable JavaScript from unescaped OpenAPI strings

| Field | Value |
| --- | --- |
| Advisory | GHSA-3pr5-x7xf-mg4g |
| Aliases | CVE-2026-108551 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-10T15:30:23Z |
| Modified | 2026-12-23T19:21:11Z |
| Reviewed by GitHub | 2026-12-23T19:21:10Z |
| Published by NVD | 2026-10-10T15:16:58Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | openapi-typescript-codegen | introduced 0, last_affected 0.32.0 |  |

## Details

openapi-typescript-codegen through 0.31.0 contains a code injection vulnerability that allows attackers controlling an OpenAPI document to inject JavaScript by supplying unescaped values interpolated into single-quoted string literals. Attackers can embed a single quote in path keys, parameter names, servers[0].url, or info.version to execute arbitrary JavaScript when generated clients are imported or service methods called.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-108551>
- WEB: <https://github.com/ferdikoomen/openapi-typescript-codegen/issues/2809>
- WEB: <https://github.com/ferdikoomen/openapi-typescript-codegen/pull/2808>
- PACKAGE: <https://github.com/ferdikoomen/openapi-typescript-codegen>
- WEB: <https://github.com/ferdikoomen/openapi-typescript-codegen/blob/v0.31.0/src/templates/core/OpenAPI.hbs#L20-L23>
- WEB: <https://github.com/ferdikoomen/openapi-typescript-codegen/blob/v0.31.0/src/templates/exportService.hbs#L89-L110>
- WEB: <https://www.vulncheck.com/advisories/openapi-typescript-codegen-through-0.31.0-code-injection-via-handlebars-templates>
