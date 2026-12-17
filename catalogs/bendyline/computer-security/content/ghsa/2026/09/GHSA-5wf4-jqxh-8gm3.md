---
id: "ghsa-5wf4-jqxh-8gm3"
title: "GHSA-5wf4-jqxh-8gm3: mcp-atlassian has an incomplete SSRF remediation"
aliases:
  - "GHSA-5wf4-jqxh-8gm3"
  - "CVE-2026-77267"
order: 79739077
ghsa:
  id: "GHSA-5wf4-jqxh-8gm3"
  severity: "HIGH"
  published: "2026-09-22T20:36:17Z"
  modified: "2026-09-22T20:36:17Z"
  ecosystems:
    - "PyPI"
  packages:
    - "mcp-atlassian"
  cwes:
    - "CWE-918"
---

# GHSA-5wf4-jqxh-8gm3: mcp-atlassian has an incomplete SSRF remediation

| Field | Value |
| --- | --- |
| Advisory | GHSA-5wf4-jqxh-8gm3 |
| Aliases | CVE-2026-77267 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:H/SI:N/SA:N` |
| Weaknesses | [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-09-22T20:36:17Z |
| Modified | 2026-09-22T20:36:17Z |
| Reviewed by GitHub | 2026-09-22T20:36:17Z |
| Published by NVD | 2026-09-22T18:17:18Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | mcp-atlassian | introduced 0, fixed 0.22.0 |  |

## Details

##### Summary

The `UserTokenMiddleware` extracts URLs from `X-Atlassian-Jira-Url` and `X-Atlassian-Confluence-Url` HTTP headers and passes them directly to API client constructors without any SSRF validation.

##### Affected Package

- **Ecosystem:** PyPI
- **Package:** mcp-atlassian
- **Affected versions:** all versions before fix commit 5cd697dfce91
- **Patched versions:** >= commit 5cd697dfce91

##### Details

In `main.py`, `_process_authentication_headers()` extracts URLs from ASGI headers without validation. In `dependencies.py`, `get_jira_fetcher()` creates `JiraConfig` with `url=jira_url_header` directly. There is no `validate_url` call, no IP range check, no hostname validation.

The fix adds URL validation to some paths but the header-based URL extraction in `_process_authentication_headers()` still passes raw URLs through. The derived config objects use the header URL directly and the fetcher makes HTTP requests to that URL.

##### PoC

```python
jira_url_header = headers.get(b"x-atlassian-jira-url")
jira_url_str = jira_url_header.decode("latin-1") if jira_url_header else None
service_headers["X-Atlassian-Jira-Url"] = jira_url_str
```

**Steps to reproduce:**
1. `git clone https://github.com/sooperset/mcp-atlassian /tmp/mcp-atlassian_test`
2. `cd /tmp/mcp-atlassian_test && git checkout 5cd697dfce91~1`
3. `pip install -e .`
4. `python3 poc.py`

**Expected output:**
```
VULNERABILITY CONFIRMED
User-supplied URLs from HTTP headers passed directly to JiraConfig/JiraFetcher with no SSRF validation
```

##### Impact

An attacker can set `X-Atlassian-Jira-Url: http://169.254.169.254/latest/meta-data/` to access AWS instance metadata, or target any internal service. The server makes authenticated HTTP requests to the attacker-specified URL.

##### Suggested Remediation

Validate all user-supplied URLs against an allowlist of permitted hostnames or reject private/loopback/link-local IP ranges. Consider requiring server-side configuration of allowed Atlassian instance URLs.

## References

- WEB: <https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-5wf4-jqxh-8gm3>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-77267>
- WEB: <https://github.com/sooperset/mcp-atlassian/pull/1448>
- WEB: <https://github.com/sooperset/mcp-atlassian/commit/b041733473f95119dd539542a43c280737a8e460>
- PACKAGE: <https://github.com/sooperset/mcp-atlassian>
- WEB: <https://github.com/sooperset/mcp-atlassian/releases/tag/v0.22.0>
