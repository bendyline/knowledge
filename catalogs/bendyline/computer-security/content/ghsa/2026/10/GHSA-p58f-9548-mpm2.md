---
id: "ghsa-p58f-9548-mpm2"
title: "GHSA-p58f-9548-mpm2: virtualenv bash and fish activation scripts execute commands embedded in paths"
aliases:
  - "GHSA-p58f-9548-mpm2"
  - "CVE-2026-102925"
order: 79738998
ghsa:
  id: "GHSA-p58f-9548-mpm2"
  severity: "HIGH"
  published: "2026-10-01T15:09:17Z"
  modified: "2026-10-01T15:09:18Z"
  ecosystems:
    - "PyPI"
  packages:
    - "virtualenv"
  cwes:
    - "CWE-78"
---

# GHSA-p58f-9548-mpm2: virtualenv bash and fish activation scripts execute commands embedded in paths

| Field | Value |
| --- | --- |
| Advisory | GHSA-p58f-9548-mpm2 |
| Aliases | CVE-2026-102925 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-10-01T15:09:17Z |
| Modified | 2026-10-01T15:09:18Z |
| Reviewed by GitHub | 2026-10-01T15:09:17Z |
| Published by NVD | 2026-09-29T21:17:18Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | virtualenv | introduced 0, fixed 21.7.13 | \<= 21.7.12 |

## Details

##### Impact

The generated `activate` (bash/zsh) and `activate.fish` scripts interpolate a `shlex.quote`-ed value into a position that quotes it a second time. The extra quotes terminate the quoted run early and leave part of the value parsed as shell code, so a path containing shell metacharacters runs commands when a user sources the activation script.

`activate` is affected through the virtual environment's own path, on the branch that reports a relocated environment:

```sh
echo "Virtual environment directory __VIRTUAL_ENV__ does not exist!" >&2
```

For a destination named `x'$(id)'y`, `shlex.quote` emits `'x'"'"'$(id)'"'"'y'`. The inner `"` closes the enclosing double quote and `$(id)` is left unquoted. Backtick and `;` payloads reach the same result. This branch runs whenever the recorded path is absent, which is the normal case for a virtual environment copied or distributed to another machine.

`activate.fish` is affected through the interpreter's Tcl/Tk library paths:

```fish
set -gx TCL_LIBRARY '__TCL_LIBRARY__'
```

`shlex.quote` already returns `'/tcl/(cmd)/lib'`, so the rendered line is `''/tcl/(cmd)/lib''`. fish concatenates the adjacent quoted runs and expands the `(cmd)` left between them. The same doubling also splits a path containing a space into two list elements, corrupting `TCL_LIBRARY` and `TK_LIBRARY`.

This is the same defect class as GHSA-x78j-v8h9-3j2q, which covered `activate.bat`.

##### Patches

Fixed in 21.7.13 by moving the placeholders outside the surrounding quotes, so each value keeps only the quoting `shlex.quote` applied. Fix: https://github.com/pypa/virtualenv/pull/3252

##### Workarounds

Avoid creating or distributing virtual environments whose path contains `'`, `` ` ``, `$`, `;`, `(` or `)`, and inspect the generated activation script before sourcing one you did not create.

## References

- WEB: <https://github.com/pypa/virtualenv/security/advisories/GHSA-p58f-9548-mpm2>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102925>
- WEB: <https://github.com/pypa/virtualenv/pull/3252>
- WEB: <https://github.com/pypa/virtualenv/commit/4d5a105ec2a2723b8c7f4571bb68f4f71d01e3f6>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/virtualenv/PYSEC-2026-4013.yaml>
- PACKAGE: <https://github.com/pypa/virtualenv>
- WEB: <https://github.com/pypa/virtualenv/releases/tag/21.7.13>
- WEB: <https://pypi.org/project/virtualenv>
