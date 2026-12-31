---
id: "ghsa-h42g-x9f9-rgvr"
title: "GHSA-h42g-x9f9-rgvr: Validator has remote code execution in the checker service through request-supplied schemas"
aliases:
  - "GHSA-h42g-x9f9-rgvr"
  - "CVE-2026-161211"
order: 79738771
ghsa:
  id: "GHSA-h42g-x9f9-rgvr"
  severity: "CRITICAL"
  published: "2026-12-28T20:30:37Z"
  modified: "2026-12-30T15:54:32Z"
  ecosystems:
    - "Maven"
    - "npm"
  packages:
    - "nu.validator:validator"
    - "vnu-jar"
  cwes:
    - "CWE-73"
    - "CWE-94"
---

# GHSA-h42g-x9f9-rgvr: Validator has remote code execution in the checker service through request-supplied schemas

| Field | Value |
| --- | --- |
| Advisory | GHSA-h42g-x9f9-rgvr |
| Aliases | CVE-2026-161211 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-73](https://cwe.mitre.org/data/definitions/73.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-12-28T20:30:37Z |
| Modified | 2026-12-30T15:54:32Z |
| Reviewed by GitHub | 2026-12-28T20:30:37Z |
| Published by NVD | 2026-12-28T22:19:27Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Known exploitation

CVE-2026-161211 is in the CISA Known Exploited Vulnerabilities catalog: [KEV entry](../../../kev/2026/CVE-2026-161211.md)

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `nu.validator:validator` | introduced 0, last_affected 26.12.12 |  |
| npm | vnu-jar | introduced 0, fixed 26.12.22 |  |

## Details

##### Impact

When the checker runs as a web service — `nu.validator.servlet.Main`, `vnu.war`, or the Docker image — an unauthenticated request can run arbitrary commands on the server, as the user the checker runs as. It can also read any file that user can read.

The service’s `schema` and `preset` request parameters took arbitrary schema URLs, `data:` URLs included, and the checker fetched and compiled any schema named that way. A Schematron schema got compiled to XSLT and run by the bundled Saxon 9.1, which has reflexive Java extension functions enabled — so XPath expressions in the schema could call any Java method, `java.lang.Runtime.exec()` included. And calls to `unparsed-text()` in such a schema could read local files, since Saxon resolves them without the URI resolver the checker installs.

The Java calls need a Saxon edition that supports reflexive extension functions: the Saxon 9.1 that `vnu.jar`, `vnu.war`, the `vnu-jar` npm package, and the Docker image bundle, or Saxon-PE or Saxon-EE. With the `nu.validator:validator` Maven artifact and the Saxon-HE version its POM declares, Saxon refuses them — but `unparsed-text()` still reads local files there.

The command-line checker (`vnu`, or `java -jar vnu.jar`) isn’t affected by itself: Its `--schema` option takes schemas from the person running it. But a service that hands untrusted schema URLs to the CLI, or to `SimpleDocumentValidator`, is affected the same way.

##### Patches

Fixed in 26.12.22. The service now uses only the schemas it preloads at startup (from its presets file, and the built-in checkers), and reports “Only built-in schemas are supported.” for any other schema URL (cf8fa88594). And the bundled jing no longer includes Schematron support at all (d604c23c94), so the CLI’s `--schema` option no longer takes Schematron schemas either. Saxon itself is no longer bundled, or declared as a dependency (f180e4c48f).

The fixed version isn’t on Maven Central yet, since a limit on how much a project can release there per month is blocking it. Until it is, use the `vnu.jar` from the [GitHub release](https://github.com/validator/validator/releases/tag/latest) instead of the `nu.validator:validator` artifact — or apply the workaround below.

##### Workarounds

If you can’t upgrade right away, either don’t expose the checker service to untrusted clients, or have a reverse proxy in front of it reject every request whose `schema` or `preset` parameter is non-empty and isn’t exactly one of the values in the presets file. That has to cover POST bodies as well as query strings: The checker’s form posts both parameters as `multipart/form-data` fields.

##### If you run a public instance

Treat a server that’s been reachable this way as possibly compromised. Look in its access logs for `schema` or `preset` values that aren’t from the presets file — bearing in mind that a POST body doesn’t show up in most access logs — and rotate every credential the checker’s user could read. The checker fetches arbitrary URLs by design, so it shouldn’t be able to reach internal services at all.

## References

- WEB: <https://github.com/validator/validator/security/advisories/GHSA-h42g-x9f9-rgvr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161211>
- WEB: <https://github.com/validator/validator/commit/cf8fa88594121556003c3cd852aab6e014b925c1>
- WEB: <https://github.com/validator/validator/commit/d604c23c94a5430b094d41c2497657cb58ce3671>
- WEB: <https://github.com/validator/validator/commit/f180e4c48fecf49e4d19f5d87a5f93d16fc4abba>
- PACKAGE: <https://github.com/validator/validator>
- WEB: <https://github.com/validator/validator/releases/tag/26.12.22>
- WEB: <https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-161211>
