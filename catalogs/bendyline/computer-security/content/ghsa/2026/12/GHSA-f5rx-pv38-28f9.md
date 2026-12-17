---
id: "ghsa-f5rx-pv38-28f9"
title: "GHSA-f5rx-pv38-28f9: Bracex: Denial of Service via Exponential-Time Backtracking on Unbalanced Braces"
aliases:
  - "GHSA-f5rx-pv38-28f9"
  - "CVE-2026-63185"
order: 79738788
ghsa:
  id: "GHSA-f5rx-pv38-28f9"
  severity: "HIGH"
  published: "2026-12-11T00:33:22Z"
  modified: "2026-12-11T00:33:23Z"
  ecosystems:
    - "PyPI"
  packages:
    - "bracex"
  cwes:
    - "CWE-400"
    - "CWE-407"
    - "CWE-770"
---

# GHSA-f5rx-pv38-28f9: Bracex: Denial of Service via Exponential-Time Backtracking on Unbalanced Braces

| Field | Value |
| --- | --- |
| Advisory | GHSA-f5rx-pv38-28f9 |
| Aliases | CVE-2026-63185 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-11T00:33:22Z |
| Modified | 2026-12-11T00:33:23Z |
| Reviewed by GitHub | 2026-12-11T00:33:22Z |
| Published by NVD | 2026-12-09T20:25:56Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | bracex | introduced 0, fixed 3.0 |  |

## Details

##### Summary

`bracex` expands a brace pattern such as `a{1,2}b` into a list of strings (`['a1b', 'a2b']`). The library provides a `limit` option (default `1000`) that controls expansion, including the documented ability to disable it with `limit=0`.

When the parser encounters a `{` that does not form a valid group, it rewinds and re-parses the remainder of the string from the next character. Each additional unmatched `{` doubles the work, so an input that is small relative to common request-size limits causes `bracex.expand` and `bracex.iexpand` to consume CPU time without bound (triggered by inputs of approximately 24 bytes).

The `limit` value does not prevent this behavior: the output is a single string, so the counter is not incremented during the failing re-parses, and no `limit` value (including `0`) constrains them.

All released versions up to and including 2.6 are affected. The issue appears to predate the `limit` feature (added in 2.0), and `limit` does not address it. Entry points are `bracex.expand`, `bracex.iexpand`, and the command line `python -m bracex`, which runs with `limit=0`.

##### Details

The library maintains an internal counter (`self.count`) and raises `ExpansionLimitException` when it exceeds `limit`. This counter is the sole mechanism bounding the work performed. It is not an accurate measure of the work a call will use, because it counts only produced output strings, not parse attempts.

When the parser encounters a `{` that does not form a valid group, it rewinds and re-parses the remainder of the string from the next character:

https://github.com/facelessuser/bracex/blob/6d109c55372f0d5086adb7cf84a951cc06391a69/bracex/__init__.py#L235-L238

Each unmatched `{` triggers the same failing reparse, doubling the work for each additional `{`. For a run of N opening braces, the inner parse routine executes `2^(N-1)` times. The counter is not incremented during this work (the output is a single string), so no `limit` value constrains it. Tested calls:

```python3
bracex.expand('{' * 20)  # ca. 4 seconds
bracex.expand('{' * 24)  # ca. 1 minute
bracex.expand('{' * 40)  # does not return within practical time limits
```

Other inputs containing literals:

- `'a' + '{'*18`
- `'{a'*18` (`{a{a{a…`)
- `'x{'*18+'y'`
- `'{'*18 + '}'`

##### PoC

Here is an attempted to provide unit tests for each aspect in a similar style to the repo's other tests. Every test asserts the secure behavior, so each one should fail on `bracex<=2.6` and pass once remediated. Hopefully, this will also be helpful to detect potential regressions in the future.

```sh
python -m venv .venv && .venv/bin/pip install "bracex==2.6" pytest
.venv/bin/python -m pytest test_security.py -v
```

```python3
# test_security.py
import bracex


def test_unbalanced_braces_parse_is_not_exponential():
    """
    Parsing N unmatched '{' must not invoke the parser 2**(N-1) times.
    A bounded parser is roughly linear in input length.
    """

    EB = bracex.ExpandBrace
    original = EB.get_sequence
    calls = [0]

    def counting(self, *args, **kwargs):
        calls[0] += 1
        return original(self, *args, **kwargs)

    EB.get_sequence = counting
    try:
        n = 16
        bracex.expand("{" * n)
        assert calls[0] < 100 * n, calls[0]  # 2**15 == 32768 on a vulnerable build
    finally:
        EB.get_sequence = original
```

On `bracex==2.6` (CPython 3.14.6), the test fails: parsing `'{' * 16` invokes `get_sequence` 32767 times (roughly `2^(N-1)`), far above the linear bound.

##### Impact

The impact is denial of service. Confidentiality and integrity are not affected.

Since `bracex` is a library, the issue affects any application that passes attacker-controlled input to `expand` or `iexpand`, including glob patterns (directly or via libraries built on `bracex`), file names, configuration values, and request fields. The payload mentioned in this report should fit into any common request size limit: a single ~30-byte request can pin a CPU core indefinitely, and no `limit` setting helps.

## References

- WEB: <https://github.com/facelessuser/bracex/security/advisories/GHSA-f5rx-pv38-28f9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63185>
- WEB: <https://github.com/facelessuser/bracex/commit/bb8a15a9449f119c1b388f8ed2147500b83e3108>
- PACKAGE: <https://github.com/facelessuser/bracex>
- WEB: <https://github.com/facelessuser/bracex/blob/3.0/docs/src/markdown/about/changelog.md>
