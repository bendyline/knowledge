---
id: "ghsa-x376-cmxx-85c7"
title: "GHSA-x376-cmxx-85c7: python-arango-async: AQL injection via unsanitized filter field names in find, update_match, replace_match and delete_match"
aliases:
  - "GHSA-x376-cmxx-85c7"
  - "CVE-2026-161175"
order: 79738771
ghsa:
  id: "GHSA-x376-cmxx-85c7"
  severity: "HIGH"
  published: "2026-12-28T19:07:13Z"
  modified: "2026-12-28T19:07:14Z"
  ecosystems:
    - "PyPI"
  packages:
    - "python-arango-async"
  cwes:
    - "CWE-943"
---

# GHSA-x376-cmxx-85c7: python-arango-async: AQL injection via unsanitized filter field names in find, update_match, replace_match and delete_match

| Field | Value |
| --- | --- |
| Advisory | GHSA-x376-cmxx-85c7 |
| Aliases | CVE-2026-161175 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-943](https://cwe.mitre.org/data/definitions/943.html) |
| Published | 2026-12-28T19:07:13Z |
| Modified | 2026-12-28T19:07:14Z |
| Reviewed by GitHub | 2026-12-28T19:07:13Z |
| Published by NVD | 2026-12-28T18:19:53Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | python-arango-async | introduced 0, fixed 1.2.4 | \<= 1.2.3 |

## Details

##### Vendor advisory

**Fixed in python-arango-async 1.2.4.**

Affected: python-arango-async 0.0.1 through 1.2.3. This is the same defect as GHSA-p3g4-mcgr-866r in python-arango (affected 7.6.1 through 8.3.3, fixed in 8.3.4).

##### Details

`StandardCollection._build_filter_conditions` in `arangoasync/collection.py` writes each key of the caller's `filters` dict into the AQL query text:

```python
for k, v in filters.items():
    field = k if "." in k else f"`{k}`"
    conditions.append(f"doc.{field} == {self.serializer.dumps(v)}")
```

A backtick inside a key closes the quoted identifier, and the rest of the key is parsed as AQL. An application that passes untrusted input as a filter field name lets that input rewrite the `FILTER`, which can return every document of the collection (`find`) or update, replace or delete every document (`update_match`, `replace_match`, `delete_match`) with the permissions of the application's database user.

At 1.2.4 every field name is passed as a bind parameter (`doc[@filter_field_N]`, and for dotted keys each part as its own bind parameter), so no caller-supplied key reaches the query text. Dotted keys still resolve nested attributes.

##### Remediation

Upgrade to python-arango-async 1.2.4 or later. Until then, do not pass untrusted input as filter field names.

## References

- WEB: <https://github.com/arangodb/python-arango-async/security/advisories/GHSA-x376-cmxx-85c7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161175>
- WEB: <https://github.com/arangodb/python-arango-async/pull/98>
- WEB: <https://github.com/arangodb/python-arango-async/commit/7fd33cfd7f48df064de4e85cbe441c7ecab12c70>
- PACKAGE: <https://github.com/arangodb/python-arango-async>
- WEB: <https://github.com/arangodb/python-arango-async/releases/tag/1.2.4>
