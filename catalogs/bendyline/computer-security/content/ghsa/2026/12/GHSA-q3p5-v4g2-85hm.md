---
id: "ghsa-q3p5-v4g2-85hm"
title: "GHSA-q3p5-v4g2-85hm: Bracex: Denial of Service via Omission of Empty Comma-Slot Counting"
aliases:
  - "GHSA-q3p5-v4g2-85hm"
  - "CVE-2026-62981"
order: 79738788
ghsa:
  id: "GHSA-q3p5-v4g2-85hm"
  severity: "HIGH"
  published: "2026-12-11T00:29:07Z"
  modified: "2026-12-11T00:29:08Z"
  ecosystems:
    - "PyPI"
  packages:
    - "bracex"
  cwes:
    - "CWE-1284"
    - "CWE-400"
    - "CWE-674"
    - "CWE-770"
---

# GHSA-q3p5-v4g2-85hm: Bracex: Denial of Service via Omission of Empty Comma-Slot Counting

| Field | Value |
| --- | --- |
| Advisory | GHSA-q3p5-v4g2-85hm |
| Aliases | CVE-2026-62981 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-1284](https://cwe.mitre.org/data/definitions/1284.html), [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-674](https://cwe.mitre.org/data/definitions/674.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-11T00:29:07Z |
| Modified | 2026-12-11T00:29:08Z |
| Reviewed by GitHub | 2026-12-11T00:29:07Z |
| Published by NVD | 2026-12-09T20:25:55Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | bracex | introduced 0, fixed 2.7 | \<= 2.6 |

## Details

##### Summary

`bracex` expands a brace pattern such as `a{1,2}b` into a list of strings (`['a1b', 'a2b']`). The library provides a `limit` option (default `1000`) that controls expansion, including the documented ability to disable it with `limit=0`.

An empty slot in a group (produced by `,,`, a leading `,`, or a trailing `,`) is added to the output without incrementing the counter. Inputs that are small relative to common request-size limits can therefore cause `bracex.expand` and `bracex.iexpand` to have the following effects:

- Return more results than `limit` permits, with unbounded memory use,
- Terminate the Python process with a segmentation fault that cannot be caught by exception handling.

The `limit` value does not prevent either behavior. Because empty slots are uncounted, the crash occurs at any `limit`, including the default and `limit=1`. An application that sets a strict `limit` and handles the documented exception remains affected.

All released versions up to and including 2.6 are affected. The issue appears to predate the `limit` feature (added in 2.0), and `limit` does not address it. Entry points are `bracex.expand`, `bracex.iexpand`, and the command line `python -m bracex`, which runs with `limit=0`.

##### Details

The library maintains an internal counter (`self.count`) and raises `ExpansionLimitException` when it exceeds `limit`. This counter is the sole mechanism bounding the work performed. Empty comma slots are added to the output without updating this counter, which both bypasses `limit` and removes the only bound on a separate, uncatchable crash.

###### Empty comma slots (`limit` bypass and unbounded results)

An empty slot in a group (produced by `,,`, a leading `,`, or a trailing `,`) adds an output item without incrementing the counter. The per-group calculation in `update_count_seq` multiplies group sizes. An empty group is assigned a size of 0, reducing the group's count to 0. Consequently, empty slots are both uncounted and able to zero the count of adjacent elements:

https://github.com/facelessuser/bracex/blob/6d109c55372f0d5086adb7cf84a951cc06391a69/bracex/__init__.py#L141-L145

As a result, a call can return more than `limit` items without raising an exception. `iexpand` does not mitigate this case since it constructs its result with `itertools.product`, which expands all combinations when the first item is requested.

With the default `limit=1000`, we have found the following inputs do not raise:

```python3
len(bracex.expand('-v{' + ','*5000 + '}'))  # 5001
len(bracex.expand('{1..50}{' + ','*30 + '}'))  # 1550 (the empty group zeros the counted range of 50).
len(bracex.expand('x' + '{,,}'*16))  # ca. 43 million
```

###### Many comma slots (uncatchable process termination)

Each slot in a group is added by wrapping the result in a new `itertools.chain`:

https://github.com/facelessuser/bracex/blob/6d109c55372f0d5086adb7cf84a951cc06391a69/bracex/__init__.py#L294

https://github.com/facelessuser/bracex/blob/6d109c55372f0d5086adb7cf84a951cc06391a69/bracex/__init__.py#L304

https://github.com/facelessuser/bracex/blob/6d109c55372f0d5086adb7cf84a951cc06391a69/bracex/__init__.py#L325

A large number of slots constructs a chain nested as deep as the slot count. Reading a deeply nested `itertools.chain` recurses in C past the C stack guard, terminating the process with a segmentation fault.

Because empty slots are uncounted, `limit` does not apply here. The crash occurs at any `limit`, including the default and `limit=1`. The number of commas required scales inversely with the size of the C stack available to the thread that performs the expansion:

- Tested on a glibc-based Linux system where the main thread stack defaults to 8 MiB (reported by `ulimit -s` as `8192`) `bracex.expand('{' + ','*500000 + '}')` overflows it and produces a segmentation fault.
- The threshold falls in proportion to a smaller stack. The PoC configures a 256 KiB thread stack with `threading.stack_size(256*1024)`, under which `bracex.expand('{' + ','*20000 + '}')` (~20 KB of input) is sufficient. To the best of our knowledge, this value could be even lower, e.g. with musl libc (e.g. Alpine Linux) defaulting to a 128 KiB thread stack.

`{a,a,...}` with many non-empty slots also terminates the process when `limit=0` (the command-line default). A positive `limit` bounds the non-empty case but not the empty case.

##### PoC

The unit tests below are written in a style similar to the repo's other tests. Every test asserts the secure behavior, so each one should fail on `bracex<=2.6` and pass once remediated. The tests use only the public API.

```sh
python -m venv .venv && .venv/bin/pip install "bracex==2.6" pytest
.venv/bin/python -m pytest test_security.py -v
```

```python3
# test_security.py
import subprocess
import sys
import textwrap

import pytest

import bracex
from bracex import ExpansionLimitException


def test_limit_is_enforced_for_empty_slots():
    """
    Empty comma slots must be counted. An input that yields 5001
    results under limit=1000 must raise, not return silently.
    """

    with pytest.raises(ExpansionLimitException):
        bracex.expand("-v{" + "," * 5000 + "}", limit=1000)


def test_empty_group_does_not_zero_a_counted_sibling():
    """
    An empty group must not multiply a counted range down to zero.
    """
    with pytest.raises(ExpansionLimitException):
        bracex.expand("{1..50}{" + "," * 30 + "}", limit=1000)  # 1550 > 1000


def test_many_commas_do_not_crash_the_interpreter():
    """
    A deeply nested itertools.chain must not overflow the C stack.
    Run in a child interpreter with a 256 KiB thread stack; an uncatchable
    crash shows up as a negative return code. limit=1 demonstrates that the
    empty-slot count bypass defeats the limit entirely.
    """

    code = textwrap.dedent(
        """
        import threading, bracex
        threading.stack_size(256 * 1024)
        def run():
            try:
                bracex.expand('{' + ',' * 40000 + '}', limit=1)
            except bracex.ExpansionLimitException:
                pass
        t = threading.Thread(target=run)
        t.start(); t.join()
        """
    )

    cp = subprocess.run([sys.executable, "-c", code], capture_output=True, timeout=60)
    assert cp.returncode == 0, f"interpreter crashed: returncode={cp.returncode}"
```

On `bracex==2.6` (CPython 3.14.6, glibc Linux), all three tests fail: the two count tests return over-limit results in process, and `test_many_commas_do_not_crash_the_interpreter` observes `returncode=-11` (SIGSEGV) from the child.

##### Impact

The impact is denial of service. Confidentiality and integrity are not affected.

Since `bracex` is a library, the issue affects any application that passes attacker-controlled input to `expand` or `iexpand`, including glob patterns (directly or via libraries built on `bracex`), file names, configuration values, and request fields. Each payload mentioned in this report should fit into any common request size limit. An application that sets a strict `limit` and handles `ExpansionLimitException`, as the documentation implies, remains affected: the empty-slot bypass returns over-limit results without raising, and the crash terminates the process so it cannot be caught at all.

## References

- WEB: <https://github.com/facelessuser/bracex/security/advisories/GHSA-q3p5-v4g2-85hm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-62981>
- WEB: <https://github.com/facelessuser/bracex/commit/1251f7b93b5de54cc3956ab37cb780dc1e5e1676>
- WEB: <https://github.com/facelessuser/bracex/commit/2e466c31385de3a0c7dd925dff05ce604733c48c>
- PACKAGE: <https://github.com/facelessuser/bracex>
- WEB: <https://github.com/facelessuser/bracex/blob/2.7/docs/src/markdown/about/changelog.md>
