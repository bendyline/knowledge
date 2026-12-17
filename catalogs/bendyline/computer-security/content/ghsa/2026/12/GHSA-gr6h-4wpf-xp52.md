---
id: "ghsa-gr6h-4wpf-xp52"
title: "GHSA-gr6h-4wpf-xp52: Apollo Router: Stack overflow (DoS) in query planner via duplicate `@defer` labels"
aliases:
  - "GHSA-gr6h-4wpf-xp52"
  - "CVE-2026-102287"
order: 79738790
ghsa:
  id: "GHSA-gr6h-4wpf-xp52"
  severity: "HIGH"
  published: "2026-12-09T19:37:09Z"
  modified: "2026-12-09T19:37:10Z"
  ecosystems:
    - "crates.io"
  packages:
    - "apollo-router"
  cwes:
    - "CWE-20"
    - "CWE-400"
    - "CWE-674"
---

# GHSA-gr6h-4wpf-xp52: Apollo Router: Stack overflow (DoS) in query planner via duplicate \`@defer\` labels

| Field | Value |
| --- | --- |
| Advisory | GHSA-gr6h-4wpf-xp52 |
| Aliases | CVE-2026-102287 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html), [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-674](https://cwe.mitre.org/data/definitions/674.html) |
| Published | 2026-12-09T19:37:09Z |
| Modified | 2026-12-09T19:37:10Z |
| Reviewed by GitHub | 2026-12-09T19:37:09Z |
| Published by NVD | 2026-12-08T17:17:21Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | apollo-router | introduced 2.11.0, fixed 2.16.1 |  |
| crates.io | apollo-router | introduced 1.8.0, fixed 2.10.5 |  |

## Details

##### Impact
This is a denial-of-service vulnerability. It does not permit unauthorized access to data, does not allow modification of data, and does not permit code execution.

When an operation contains two nested `@defer` inline fragments sharing an identical `label` value, the query planner enters unbounded recursion, resulting in a stack overflow and abnormal termination of the affected process.

Any party capable of submitting a GraphQL operation to a supergraph served by an affected version of Apollo Router with `@defer` enabled (`enable_defer`, which is enabled by default) may be able to trigger this condition. No privileges beyond the ability to submit GraphQL operations to the endpoint are required. If the endpoint permits unauthenticated access, the condition can be triggered without authentication. The result is termination of the Router process handling the request, which may disrupt service availability for that instance until it is restarted or otherwise recovers, consistent with the affected deployment's fault-tolerance configuration.

No evidence of exploitation in the wild is known to Apollo at the time of publication. This advisory is issued as a precautionary disclosure following internal discovery.

##### Patches

This vulnerability has been patched in two release lines of Apollo Router:
- v2.16.1 and later (latest release line and current LTS)
- v2.10.5 and later, for users on the v2.10 LTS release line, for which the end of support is September 2026

Users on Router versions between v2.10 and v2.16 — specifically v2.11 through v2.15 — are not covered by a patch release and remain affected. Apollo recommends that users on any affected version either upgrade to v2.16.1+ or move to the v2.10 LTS line at v2.10.5+, whichever is more practical for their environment. Apollo recommends that all users of affected versions upgrade at their earliest opportunity.

##### Workarounds
Users who are unable to upgrade immediately may mitigate this vulnerability by disabling `@defer` support entirely. In the router's YAML configuration, under the `supergraph` key:

```yaml 
supergraph:
  defer_support: false
```
More information is available https://www.apollographql.com/docs/graphos/routing/operations/defer#disabling-defer.

This configuration change disables all `@defer`-based incremental delivery functionality, including legitimate use, and should be treated as an interim measure pending upgrade rather than a permanent remediation.

##### Related
- Apollo Router `@defer` directive support documentation: https://www.apollographql.com/docs/graphos/routing/operations/defer

## References

- WEB: <https://github.com/apollographql/router/security/advisories/GHSA-gr6h-4wpf-xp52>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102287>
- WEB: <https://github.com/apollographql/router/commit/004f3a72725e15d5f96555f9ee0c2d3c5b650533>
- WEB: <https://github.com/apollographql/router/commit/3c28f43d8259c1bc3d5e620572d9980f7a213e2f>
- PACKAGE: <https://github.com/apollographql/router>
- WEB: <https://github.com/apollographql/router/releases/tag/v2.10.5>
- WEB: <https://github.com/apollographql/router/releases/tag/v2.16.1>
