---
id: "ghsa-7mx3-vvmw-hjmv"
title: "GHSA-7mx3-vvmw-hjmv: GraphQL Tools has prototype pollution in well-established utility function `mergeDeep`"
aliases:
  - "GHSA-7mx3-vvmw-hjmv"
  - "CVE-2026-104852"
order: 79738994
ghsa:
  id: "GHSA-7mx3-vvmw-hjmv"
  severity: "HIGH"
  published: "2026-10-05T22:56:46Z"
  modified: "2026-10-05T22:56:47Z"
  ecosystems:
    - "npm"
  packages:
    - "@graphql-tools/utils"
  cwes:
    - "CWE-1321"
---

# GHSA-7mx3-vvmw-hjmv: GraphQL Tools has prototype pollution in well-established utility function \`mergeDeep\`

| Field | Value |
| --- | --- |
| Advisory | GHSA-7mx3-vvmw-hjmv |
| Aliases | CVE-2026-104852 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1321](https://cwe.mitre.org/data/definitions/1321.html) |
| Published | 2026-10-05T22:56:46Z |
| Modified | 2026-10-05T22:56:47Z |
| Reviewed by GitHub | 2026-10-05T22:56:46Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @graphql-tools/utils | introduced 0, fixed 12.0.1 | \<= 12.0.0 |

## Details

Closed by https://github.com/ardatan/graphql-tools/pull/8423
Mitigated in Hive Gateway by https://github.com/graphql-hive/gateway/pull/2600

A client can alias fields to `constructor`, `__proto__` or `prototype` so that the response keys from two subgraphs collide on those names during result merging. Because `mergeDeep` recursed through inherited properties, the merge walked `{}.constructor` to `Object`, then `Object.__proto__` to `Function.prototype`, and wrote a subgraph-supplied value over `Function.prototype.call`, breaking every subsequent request in the process until restart. This is remotely triggerable by an unauthenticated client with a single query against any supergraph that merges an object from two subgraphs, which is the ordinary `@shareable` or entity case, so it is a denial of service rather than a theoretical hardening issue.


```graphql
{
  shared {
    fieldA
    constructor: fieldB {
      __proto__: child {
        call: value
      }
    }
  }
}
```

## References

- WEB: <https://github.com/ardatan/graphql-tools/security/advisories/GHSA-7mx3-vvmw-hjmv>
- WEB: <https://github.com/ardatan/graphql-tools/pull/8423>
- WEB: <https://github.com/graphql-hive/gateway/pull/2600>
- WEB: <https://github.com/ardatan/graphql-tools/commit/0b9529f1988fd36186a7c106a6efe0356f1b7f2e>
- PACKAGE: <https://github.com/ardatan/graphql-tools>
- WEB: <https://github.com/ardatan/graphql-tools/releases/tag/@graphql-tools/utils@12.0.1>
