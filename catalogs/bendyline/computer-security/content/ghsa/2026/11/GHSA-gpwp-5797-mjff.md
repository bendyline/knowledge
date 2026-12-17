---
id: "ghsa-gpwp-5797-mjff"
title: "GHSA-gpwp-5797-mjff: AutoMapper: Denial of Service via uncontrolled recursion that bypasses MaxDepth"
aliases:
  - "GHSA-gpwp-5797-mjff"
  - "CVE-2026-128081"
order: 79738886
ghsa:
  id: "GHSA-gpwp-5797-mjff"
  severity: "HIGH"
  published: "2026-11-13T18:47:17Z"
  modified: "2026-11-13T18:47:17Z"
  ecosystems:
    - "NuGet"
  packages:
    - "AutoMapper"
  cwes:
    - "CWE-674"
---

# GHSA-gpwp-5797-mjff: AutoMapper: Denial of Service via uncontrolled recursion that bypasses MaxDepth

| Field | Value |
| --- | --- |
| Advisory | GHSA-gpwp-5797-mjff |
| Aliases | CVE-2026-128081 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-674](https://cwe.mitre.org/data/definitions/674.html) |
| Published | 2026-11-13T18:47:17Z |
| Modified | 2026-11-13T18:47:17Z |
| Reviewed by GitHub | 2026-11-13T18:47:17Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | AutoMapper | introduced 16.0.0, fixed 16.3.0 |  |
| NuGet | AutoMapper | introduced 0, fixed 15.1.4 |  |

## Details

##### Summary
The default and explicit `MaxDepth` limits added for CVE-2026-32933 don't apply to several mapping paths. Mapping a deeply nested source through any of them recurses without bound and throws a `StackOverflowException`, which can't be caught and terminates the process.

##### Affected paths
- **Polymorphic maps:** derived type maps (`Include` / `IncludeBase`) didn't inherit the base map's `MaxDepth`, and the default limit for self-referential maps was only applied to the base map. A chain of derived objects was mapped without a limit, even with `MaxDepth` set on the base map.
- **Runtime-typed members:** members typed as `object` or an interface aren't seen by self-reference detection, so the default limit isn't applied.
- **Dictionary and dynamic sources:** mapping a nested `Dictionary<string, object>` or `ExpandoObject` (for example, deserialized JSON) onto typed destinations recurses with no depth tracking. `MaxDepth` has no effect.
- **Recursive type converters:** `ConvertUsing` that calls `context.Mapper.Map` ignores `MaxDepth`.

##### Impact
An application that maps attacker-influenced, deeply nested data through one of these paths can be crashed. On a 1 MB stack (the Windows default), a few thousand levels of nesting are enough.

##### Fix
- Derived type maps inherit `MaxDepth`, and the default limit is applied to them.
- Every runtime map call checks for sufficient stack, and fails with a catchable `InsufficientExecutionStackException` instead of overflowing.

##### Workarounds
Set `MaxDepth` explicitly on derived maps and on maps reached through `object` or interface members. There is no configuration workaround for dictionary or dynamic sources, or for recursive type converters, other than limiting input depth before mapping.

##### Related
- CVE-2026-32933 (GHSA-rvv3-g6hj-g44x)
- GHSA-6vhm-j9h7-f9gh: `MaxDepth` not enforced through constructor parameters and positional records, fixed in the same releases.

## References

- WEB: <https://github.com/LuckyPennySoftware/AutoMapper/security/advisories/GHSA-gpwp-5797-mjff>
- WEB: <https://github.com/LuckyPennySoftware/AutoMapper/commit/aee81b50574c3c7005283cca2b2396e295bd8ed9>
- PACKAGE: <https://github.com/LuckyPennySoftware/AutoMapper>
- WEB: <https://github.com/LuckyPennySoftware/AutoMapper/releases/tag/v15.1.4>
- WEB: <https://github.com/LuckyPennySoftware/AutoMapper/releases/tag/v16.3.0>
