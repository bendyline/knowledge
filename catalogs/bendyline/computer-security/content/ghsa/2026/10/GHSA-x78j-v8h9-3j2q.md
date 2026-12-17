---
id: "ghsa-x78j-v8h9-3j2q"
title: "GHSA-x78j-v8h9-3j2q: virtualenv: Command injection via --prompt in activate.bat (batch activator)"
aliases:
  - "GHSA-x78j-v8h9-3j2q"
  - "CVE-2026-102937"
order: 79738998
ghsa:
  id: "GHSA-x78j-v8h9-3j2q"
  severity: "HIGH"
  published: "2026-10-01T15:08:29Z"
  modified: "2026-10-01T15:08:30Z"
  ecosystems:
    - "PyPI"
  packages:
    - "virtualenv"
  cwes:
    - "CWE-78"
---

# GHSA-x78j-v8h9-3j2q: virtualenv: Command injection via --prompt in activate.bat (batch activator)

| Field | Value |
| --- | --- |
| Advisory | GHSA-x78j-v8h9-3j2q |
| Aliases | CVE-2026-102937 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:P/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-10-01T15:08:29Z |
| Modified | 2026-10-01T15:08:30Z |
| Reviewed by GitHub | 2026-10-01T15:08:29Z |
| Published by NVD | 2026-09-29T21:17:18Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | virtualenv | introduced 0, fixed 21.7.12 | \<= 21.7.11 |

## Details

`BatchActivator.quote()` returned its input unchanged, the only activator with no escaping at all. `--prompt`, the `VIRTUALENV_PROMPT` environment variable, and the config file all set the prompt, and `activate.bat` writes it straight into `@set "VAR=value"`. A prompt containing a double quote closes that string early, and whatever follows runs as live cmd.exe syntax:

```console
$ virtualenv --prompt 'x" & calc & "' venv
$ venv\Scripts\activate.bat
```

runs `calc` the moment someone activates the environment. Confirmed on a real Windows runner. Anyone who templates a prompt from untrusted input (a CI job using a branch name, a wrapper script deriving an environment name from user input) hands an attacker code execution in the shell of anyone who activates the resulting venv on Windows.

Fixed in 21.7.12 by escaping the characters cmd.exe treats as live syntax inside this construct. Fix: https://github.com/pypa/virtualenv/pull/3250

## References

- WEB: <https://github.com/pypa/virtualenv/security/advisories/GHSA-x78j-v8h9-3j2q>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102937>
- WEB: <https://github.com/pypa/virtualenv/pull/3250>
- WEB: <https://github.com/pypa/virtualenv/commit/d721ff140ce4afdc2a9b76751e4584e25d9fbea6>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/virtualenv/PYSEC-2026-4014.yaml>
- PACKAGE: <https://github.com/pypa/virtualenv>
- WEB: <https://github.com/pypa/virtualenv/releases/tag/21.7.12>
- WEB: <https://pypi.org/project/virtualenv>
