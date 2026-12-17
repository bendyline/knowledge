---
id: "ghsa-pfvf-fwfp-25mp"
title: "GHSA-pfvf-fwfp-25mp: Strawberry GraphQL: Synchronous permission checks can treat an awaitable authorization result as truthy"
aliases:
  - "GHSA-pfvf-fwfp-25mp"
  - "CVE-2026-107728"
order: 79738990
ghsa:
  id: "GHSA-pfvf-fwfp-25mp"
  severity: "HIGH"
  published: "2026-10-09T14:07:16Z"
  modified: "2026-10-09T14:07:17Z"
  ecosystems:
    - "PyPI"
  packages:
    - "strawberry-graphql"
  cwes:
    - "CWE-863"
---

# GHSA-pfvf-fwfp-25mp: Strawberry GraphQL: Synchronous permission checks can treat an awaitable authorization result as truthy

| Field | Value |
| --- | --- |
| Advisory | GHSA-pfvf-fwfp-25mp |
| Aliases | CVE-2026-107728 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-10-09T14:07:16Z |
| Modified | 2026-10-09T14:07:17Z |
| Reviewed by GitHub | 2026-10-09T14:07:16Z |
| Published by NVD | 2026-10-08T23:16:58Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | strawberry-graphql | introduced 0.217.0, fixed 0.326.1 | \<= 0.326.0 |

## Details

##### Summary

`PermissionExtension.resolve()` evaluates the return value of `has_permission()` for truthiness on the synchronous path. `supports_sync` only classifies a permission as asynchronous when `has_permission` is declared with `async def` (via `inspect.iscoroutinefunction`), so a plain `def` that returns an awaitable is treated as synchronous. An awaitable is always truthy, so the check passes even when it resolves to `False` and the protected resolver runs.

The resolve path is chosen by the field resolver, not by the execution method, so any field with a synchronous resolver is affected under both `execute_sync()` and `execute()`. Permissions declared with `async def has_permission()`, or a plain `def` returning a boolean, are not affected.

##### Details

The affected code is `PermissionExtension.resolve()` in `strawberry/permission.py`. A permission attached to a field whose `has_permission` is a normal `def` returning an awaitable reaches this path; the awaitable is never awaited and its truthiness grants access. `resolve_async()` is not affected because it uses `await_maybe()`.

##### PoC

```python
import strawberry
from strawberry.permission import BasePermission


class DenyViaAwaitable(BasePermission):
    message = "denied"

    def has_permission(self, source, info, **kwargs):
        async def result():
            return False

        return result()


@strawberry.type
class Query:
    @strawberry.field(permission_classes=[DenyViaAwaitable])
    def secret(self) -> str:
        return "secret"


schema = strawberry.Schema(Query)
print(schema.execute_sync("{ secret }").data)  # {'secret': 'secret'} instead of a permission error
```

##### Impact

An application using a custom permission whose `has_permission` is a normal `def` returning an awaitable can unintentionally grant access to the protected field. Standard permissions (a `def` returning a boolean, or an `async def`) are not affected, so exploitability depends on the application using this specific permission shape.

##### Fix

The synchronous path now fails closed: if `has_permission()` returns an awaitable, an error is raised instead of granting access.

## References

- WEB: <https://github.com/strawberry-graphql/strawberry/security/advisories/GHSA-pfvf-fwfp-25mp>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-107728>
- WEB: <https://github.com/strawberry-graphql/strawberry/pull/4605>
- WEB: <https://github.com/strawberry-graphql/strawberry/commit/2ebb79796c0e5ebb43cae1abd2b5a21363b1c00e>
- PACKAGE: <https://github.com/strawberry-graphql/strawberry>
- WEB: <https://github.com/strawberry-graphql/strawberry/releases/tag/0.326.1>
