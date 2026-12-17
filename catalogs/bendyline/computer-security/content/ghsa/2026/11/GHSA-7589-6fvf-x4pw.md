---
id: "ghsa-7589-6fvf-x4pw"
title: "GHSA-7589-6fvf-x4pw: Effect: ReDoS in Schema.TemplateLiteral compiled regex"
aliases:
  - "GHSA-7589-6fvf-x4pw"
  - "CVE-2026-121707"
order: 79738880
ghsa:
  id: "GHSA-7589-6fvf-x4pw"
  severity: "HIGH"
  published: "2026-11-19T20:51:01Z"
  modified: "2026-11-19T20:51:01Z"
  ecosystems:
    - "npm"
  packages:
    - "effect"
  cwes:
    - "CWE-1333"
---

# GHSA-7589-6fvf-x4pw: Effect: ReDoS in Schema.TemplateLiteral compiled regex

| Field | Value |
| --- | --- |
| Advisory | GHSA-7589-6fvf-x4pw |
| Aliases | CVE-2026-121707 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html) |
| Published | 2026-11-19T20:51:01Z |
| Modified | 2026-11-19T20:51:01Z |
| Reviewed by GitHub | 2026-11-19T20:51:01Z |
| Published by NVD | 2026-11-17T20:17:36Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | effect | introduced 0, fixed 3.22.1 | \<= 3.22.0 |

## Details

##### Impact

`Schema.TemplateLiteral` compiles each `Schema.String` span to the lazy wildcard `[\s\S]*?` and decodes input by running the resulting regular expression against it. When a template has two or more `Schema.String` spans, for example:

```ts
Schema.TemplateLiteral(Schema.String, ":", Schema.String, ":", Schema.String, "X")
```

the regex contains several ambiguous wildcards. A non-matching input makes the backtracking engine try combinations across all of them, so matching time grows cubically with input length. A 5,000-character string of `:` characters blocks the event loop for about 15 seconds.

Applications that decode untrusted input with such a schema are affected. That includes `Schema.decodeUnknown`, `Schema.decodeUnknownSync` and `Schema.is`, and anything built on them, such as `HttpApi` request payloads and `@effect/rpc` payloads.

##### Patches

Fixed in `effect@3.22.1` (#6761). Template literals whose spans are all `Schema.String` are now matched with a linear left-to-right scan instead of a regular expression.

##### Workarounds

If you can't upgrade, check the input length before the template literal runs. Adding `Schema.maxLength` with `.pipe` doesn't help, because the filter runs after the regex. Put the length check on the input side instead:

```ts
Schema.compose(Schema.String.pipe(Schema.maxLength(256)), MyTemplateLiteral)
```

Rejecting oversized request bodies before they reach the schema also works.

## References

- WEB: <https://github.com/Effect-TS/effect/security/advisories/GHSA-7589-6fvf-x4pw>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-121707>
- WEB: <https://github.com/Effect-TS/effect/pull/6761>
- WEB: <https://github.com/Effect-TS/effect/commit/3cc3c6e1a64cbdc360e9d28e44f3ec3ce0ece6e3>
- PACKAGE: <https://github.com/Effect-TS/effect>
- WEB: <https://github.com/Effect-TS/effect/releases/tag/effect@3.22.1>
