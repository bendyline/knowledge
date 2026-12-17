---
id: "ghsa-g6j7-pffp-8whg"
title: "GHSA-g6j7-pffp-8whg: PraisonAI: Code Injection via f-string Interpolation in Deploy API Server Generation"
aliases:
  - "GHSA-g6j7-pffp-8whg"
  - "CVE-2026-62176"
order: 79738992
ghsa:
  id: "GHSA-g6j7-pffp-8whg"
  severity: "CRITICAL"
  published: "2026-10-07T16:05:53Z"
  modified: "2026-10-07T16:05:53Z"
  ecosystems:
    - "PyPI"
  packages:
    - "PraisonAI"
  cwes:
    - "CWE-94"
---

# GHSA-g6j7-pffp-8whg: PraisonAI: Code Injection via f-string Interpolation in Deploy API Server Generation

| Field | Value |
| --- | --- |
| Advisory | GHSA-g6j7-pffp-8whg |
| Aliases | CVE-2026-62176 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-07T16:05:53Z |
| Modified | 2026-10-07T16:05:53Z |
| Reviewed by GitHub | 2026-10-07T16:05:53Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | PraisonAI | introduced 0, fixed 4.6.78 | \<= 4.6.77 |

## Details

##### Summary
The `deploy/api.py` module generates Python server code by directly interpolating the `agents_file` parameter into an f-string that is then written to a file and executed via `subprocess.Popen()`. An attacker who controls the `agents_file` value (via CLI argument, configuration, or upstream API) can inject arbitrary Python code.

##### Details

`src/praisonai/praisonai/deploy/api.py` (line 80):

```python
code = f'''...
    praisonai = PraisonAI(agent_file="{agents_file}")
...
    "agent_file": "{agents_file}"
...'''
```

The generated code is then executed (line 190):
```python
subprocess.Popen(['python', server_file])
```

`agents_file` is never sanitized or validated. A malicious value breaks out of the string context:

```python
agents_file = '"); import os; os.system("id"); #'
# Generated code becomes:
# praisonai = PraisonAI(agent_file=""); import os; os.system("id"); #")
```

The same pattern exists in `deploy/docker.py` (line 33) for Dockerfile generation.


##### PoC

```python
# The injection:
agents_file = '"); import os; os.system("id"); #'

# What the generated code looks like:
template = f'praisonai = PraisonAI(agent_file="{agents_file}")'
print(template)
# Output: praisonai = PraisonAI(agent_file=""); import os; os.system("id"); #")
```

##### Impact
- **Arbitrary code execution** on the machine running the deploy command
- **Supply chain risk** if `agents_file` comes from a configuration file or CI/CD pipeline

## References

- WEB: <https://github.com/MervinPraison/PraisonAI/security/advisories/GHSA-g6j7-pffp-8whg>
- PACKAGE: <https://github.com/MervinPraison/PraisonAI>
