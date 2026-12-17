---
id: "ghsa-9fpm-3445-2vx4"
title: "GHSA-9fpm-3445-2vx4: Langflow: Prompt injection in Langflow Smart Transform can lead to code execution"
aliases:
  - "GHSA-9fpm-3445-2vx4"
  - "CVE-2026-7700"
order: 79738994
ghsa:
  id: "GHSA-9fpm-3445-2vx4"
  severity: "HIGH"
  published: "2026-10-05T22:30:41Z"
  modified: "2026-10-05T22:30:41Z"
  ecosystems:
    - "PyPI"
  packages:
    - "langflow"
  cwes:
    - "CWE-94"
---

# GHSA-9fpm-3445-2vx4: Langflow: Prompt injection in Langflow Smart Transform can lead to code execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-9fpm-3445-2vx4 |
| Aliases | CVE-2026-7700 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-05T22:30:41Z |
| Modified | 2026-10-05T22:30:41Z |
| Reviewed by GitHub | 2026-10-05T22:30:41Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | langflow | introduced 1.3.0, fixed 1.10.3 |  |

## Details

#### Summary

Langflow versions 1.3.0 through 1.10.2 contain a code-injection vulnerability in the Smart Transform (`LambdaFilterComponent`) component.

Smart Transform places flow-author instructions and a preview of its input data into a prompt asking an LLM to generate a Python lambda. It then extracts a one-line lambda from the model response, applies only syntactic format checks, evaluates it with Python's full builtins, and invokes the resulting function inside the Langflow process.

A malicious flow author can exploit this directly through the Instructions field. In deployments where an exposed flow passes attacker-controlled content into Smart Transform, an attacker may also exploit it indirectly through prompt injection, subject to the configured model following the injected instruction.

#### Vulnerability details

**Vulnerable Code Location**: `src/lfx/src/lfx/components/llm_operations/lambda_filter.py` (line 242 in v1.10.2)

```python
def _validate_lambda(self, lambda_text: str) -> bool:
    """Validate the provided lambda function text."""
    return lambda_text.strip().startswith("lambda") and ":" in lambda_text

# ...
return eval(lambda_text)  # noqa: S307
```

For example, an attacker can attempt to make the model return:

`lambda x: __import__("os").system("id")`

This expression satisfies the vulnerable format checks. `eval()` creates the lambda with access to Python's default builtins, and the subsequent `fn(data)` invocation (in `_execute_lambda`) executes the command.

Successful exploitation allows code execution with the privileges of the Langflow service process. This can expose or modify credentials, files, application data, and network resources accessible to that process, and may affect other tenants in shared deployments.

#### PoC

https://github.com/user-attachments/assets/13c48fe1-7225-4e0d-9687-2d2df1e87f0e

#### Fix

The reported path was addressed by validating the generated code's AST and evaluating it with a restricted builtins mapping.

The mainline fix is in PR #13530 (`1641b28f`) and shipped in Langflow 1.11.0. The 1.10.3 backport is in PR #14071 (`94859df3`). Users should upgrade to Langflow 1.10.3 or later.

#### Workarounds

Until an upgrade is possible:
- Remove Smart Transform from runnable flows.
- Restrict flow creation, editing, and execution to trusted users.
- Do not route untrusted or externally controlled data through Smart Transform.
- Limit the Langflow process's filesystem, network, and credential access.

#### Credit

- **Peyton Kennedy ([p80n-sec](https://github.com/p80n-sec)) of Endor Labs** — reporter (original finder)
- **[SZXSec](https://github.com/SZXSec)** — reporter (duplicate report)
- **[cyjhhh](https://github.com/cyjhhh)** — reporter (duplicate report)
- **[0gur1](https://github.com/0gur1)** — reporter (duplicate report)
- **[ajm4n](https://github.com/ajm4n)** — reporter (duplicate report, Finding 1 of a multi-finding submission)
- **[andifilhohub](https://github.com/andifilhohub)** — analyst
- **Jordan Frazier ([jordanrfrazier](https://github.com/jordanrfrazier))** — remediation developer

## References

- WEB: <https://github.com/langflow-ai/langflow/security/advisories/GHSA-9fpm-3445-2vx4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-7700>
- WEB: <https://github.com/langflow-ai/langflow/pull/13530>
- WEB: <https://github.com/langflow-ai/langflow/commit/1641b28f33e2c47b9a0c6855922d44d1b8418b9d>
- WEB: <https://github.com/langflow-ai/langflow/commit/94859df33acd70b2a1f816e26d68f5e89a7e5639>
- PACKAGE: <https://github.com/langflow-ai/langflow>
- WEB: <https://github.com/langflow-ai/langflow/releases/tag/v1.10.3>
- WEB: <https://vuldb.com/submit/804305>
- WEB: <https://vuldb.com/vuln/360869>
- WEB: <https://www.yuque.com/mengnanbulalei/ognlsk/hte2a98ro5gf8tp9?singleDoc#%20%E3%80%8AFirst%20release%20of%20Langflow%201.8.3%20Smart%20Transform%20eval()/Lambda%20injection%20RCE%20vulnerability%20analysis+POC%E3%80%8B>
