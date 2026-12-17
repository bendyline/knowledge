---
id: "ghsa-5vjq-rrrf-7h2q"
title: "GHSA-5vjq-rrrf-7h2q: virtualenv activate runs commands from the environment name in zsh with PROMPT_SUBST"
aliases:
  - "GHSA-5vjq-rrrf-7h2q"
  - "CVE-2026-113726"
order: 79738978
ghsa:
  id: "GHSA-5vjq-rrrf-7h2q"
  severity: "HIGH"
  published: "2026-10-21T16:46:23Z"
  modified: "2026-10-21T16:46:23Z"
  ecosystems:
    - "PyPI"
  packages:
    - "virtualenv"
  cwes:
    - "CWE-116"
    - "CWE-78"
---

# GHSA-5vjq-rrrf-7h2q: virtualenv activate runs commands from the environment name in zsh with PROMPT_SUBST

| Field | Value |
| --- | --- |
| Advisory | GHSA-5vjq-rrrf-7h2q |
| Aliases | CVE-2026-113726 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-10-21T16:46:23Z |
| Modified | 2026-10-21T16:46:23Z |
| Reviewed by GitHub | 2026-10-21T16:46:23Z |
| Published by NVD | 2026-10-20T22:19:29Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | virtualenv | introduced 0, fixed 21.14.4 | \<= 21.14.3 |

## Details

##### Impact

zsh users activate an environment with the bash `activate` script, which puts the environment name into `PS1`. Since
21.13.0 the script escapes backslashes, dollar signs and backticks in that name, but only when `BASH_VERSION` is set, so
zsh gets the raw value. With the `PROMPT_SUBST` option set, zsh runs parameter expansion, command substitution and
arithmetic expansion on `PS1` each time it draws the prompt. A name that contains `$(...)`, backticks or `${...}` then
runs as commands in the user's shell, once per prompt.

The name comes from the environment directory, or from `--prompt` or `VIRTUALENV_PROMPT`. After you create an
environment with:

```console
$ virtualenv 'x$(touch PWNED)y'
```

`source 'x$(touch PWNED)y/bin/activate'` in a zsh session with `PROMPT_SUBST` set creates `PWNED`, and the prompt shows
`(xy)`. Passing that value as `--prompt` to an environment with a plain name has the same effect. Without
`PROMPT_SUBST`, zsh shows the name as text and runs nothing. bash runs nothing either.

A plain zsh starts with `PROMPT_SUBST` off. oh-my-zsh users have it on: oh-my-zsh loads
[`lib/theme-and-appearance.zsh`](https://github.com/ohmyzsh/ohmyzsh/blob/4d4cfc287e9d887b81242c0e431b5f49f9cec5c1/lib/theme-and-appearance.zsh#L5)
at startup, and that file sets it. An attacker needs to influence the environment path or prompt: a CI job or wrapper
tool that passes a branch, project or job name through, or a directory in a cloned repository or unpacked archive.
`--prompt .` takes the current directory's name.

zsh also reads `%` in `PS1` as a prompt escape, so a name with `%n` showed the user name in place of those characters,
though without running commands.

The bug is in releases up to and including 21.14.3. The payload runs on 20.26.6 and 21.14.3, and the reporter confirmed
21.9.1.

##### Patches

Fixed in 21.14.4. Under zsh, `activate` now escapes the name the way it does under bash and doubles
`%`, so the example above runs nothing and the prompt shows the name as given. zsh gets the escaping even when
`PROMPT_SUBST` is off, because a user can set the option after activation; a name with a backslash, dollar sign or
backtick then shows the added backslashes.
Fix: https://github.com/pypa/virtualenv/commit/5b915367da82bd024b2a0d28d2f98007034b4aa2

##### Workarounds

Set `VIRTUAL_ENV_DISABLE_PROMPT=1` before you source `activate`, which leaves `PS1` alone, or run
`unsetopt prompt_subst` if your prompt does not need it. Check the name of an environment you did not create before you
source its `activate`.

##### Credits

Kaya Emre Arikan (@kemrec) reported this issue.

## References

- WEB: <https://github.com/pypa/virtualenv/security/advisories/GHSA-5vjq-rrrf-7h2q>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-113726>
- WEB: <https://github.com/pypa/virtualenv/commit/5b915367da82bd024b2a0d28d2f98007034b4aa2>
- PACKAGE: <https://github.com/pypa/virtualenv>
- WEB: <https://github.com/pypa/virtualenv/releases/tag/21.14.4>
