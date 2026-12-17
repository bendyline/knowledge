---
id: "ghsa-c3wx-c55w-pxjq"
title: "GHSA-c3wx-c55w-pxjq: Hydra logging configuration permits unsafe callable resolution"
aliases:
  - "GHSA-c3wx-c55w-pxjq"
  - "CVE-2026-106441"
order: 79738992
ghsa:
  id: "GHSA-c3wx-c55w-pxjq"
  severity: "HIGH"
  published: "2026-10-07T18:03:55Z"
  modified: "2026-10-07T18:03:55Z"
  ecosystems:
    - "PyPI"
  packages:
    - "hydra-core"
  cwes:
    - "CWE-94"
---

# GHSA-c3wx-c55w-pxjq: Hydra logging configuration permits unsafe callable resolution

| Field | Value |
| --- | --- |
| Advisory | GHSA-c3wx-c55w-pxjq |
| Aliases | CVE-2026-106441 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-07T18:03:55Z |
| Modified | 2026-10-07T18:03:55Z |
| Reviewed by GitHub | 2026-10-07T18:03:55Z |
| Published by NVD | 2026-10-06T19:18:13Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | hydra-core | introduced 0, fixed 1.3.6 |  |
| PyPI | hydra-core | introduced 1.4.0.dev0, fixed 1.4.0.dev9 |  |

## Details

#### Summary

Hydra passed its Python logging configuration to `logging.config.dictConfig()`. Python's logging configurator can resolve and invoke importable classes and factories named by configuration, including handler `class` values and formatter, filter, handler, queue, and listener `()` factories.

This logging path was not mediated by Hydra's target policy. In versions that already protected `instantiate()`, logging resolution bypassed those controls because it did not use `instantiate()`.

An attacker who can control a Hydra logging configuration can use a custom class or factory to execute code with the application's privileges when Hydra configures logging.

#### Fix

Hydra now applies its target policy to callable resolution and invocation in Hydra-configured Python logging. It authorizes custom factories, handlers, formatters, filters, queues, listeners, aliases, discovery results, and callable results before they can be used.

Hydra 1.3.6 uses the hardened blacklist. The Hydra 1.3 blacklist is a best-effort, defense-in-depth measure. It is not a complete security boundary and does not make untrusted logging configuration safe.

Hydra 1.4.0.dev9 introduces the execution whitelist as the recommended primary boundary, with the blacklist retained as a deprecated compatibility fallback. When an execution whitelist is supplied, Hydra automatically permits targets used by its built-in logging configurations, while custom logging integrations must be explicitly authorized by trusted Python code. If no whitelist is supplied, Hydra warns and preserves legacy fallback behavior.

#### Remediation

Upgrade to Hydra 1.3.6, or to Hydra 1.4.0.dev9 or later when testing the 1.4 prerelease line.

On Hydra 1.3, do not compose logging configuration from untrusted sources. On Hydra 1.4 and later, constrain custom logging targets with a narrow execution whitelist supplied by trusted Python code. The execution whitelist controls callable selection; it is not general validation of all logging settings.

For Hydra 1.4 execution-whitelist configuration, see:

https://hydra.cc/docs/advanced/execution_whitelist/

## References

- WEB: <https://github.com/hydra-ecosystem/hydra/security/advisories/GHSA-c3wx-c55w-pxjq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106441>
- WEB: <https://github.com/hydra-ecosystem/hydra/pull/3420>
- WEB: <https://github.com/hydra-ecosystem/hydra/commit/76bfc30ce1f3105416941dd2e3a562568e369120>
- WEB: <https://github.com/hydra-ecosystem/hydra/commit/ff3e4dba890c29a21d8c2bb867ee87d37ccf21d0>
- PACKAGE: <https://github.com/hydra-ecosystem/hydra>
- WEB: <https://github.com/hydra-ecosystem/hydra/releases/tag/v1.3.6>
