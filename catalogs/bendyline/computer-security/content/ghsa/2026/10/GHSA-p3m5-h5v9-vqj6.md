---
id: "ghsa-p3m5-h5v9-vqj6"
title: "GHSA-p3m5-h5v9-vqj6: Datadog dd-trace-py: IAST instrumentation can lead to application DOS"
aliases:
  - "GHSA-p3m5-h5v9-vqj6"
  - "CVE-2026-116589"
order: 79738972
ghsa:
  id: "GHSA-p3m5-h5v9-vqj6"
  severity: "HIGH"
  published: "2026-10-27T15:37:24Z"
  modified: "2026-10-27T15:37:24Z"
  ecosystems:
    - "PyPI"
  packages:
    - "ddtrace"
  cwes:
    - "CWE-248"
---

# GHSA-p3m5-h5v9-vqj6: Datadog dd-trace-py: IAST instrumentation can lead to application DOS

| Field | Value |
| --- | --- |
| Advisory | GHSA-p3m5-h5v9-vqj6 |
| Aliases | CVE-2026-116589 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-10-27T15:37:24Z |
| Modified | 2026-10-27T15:37:24Z |
| Reviewed by GitHub | 2026-10-27T15:37:24Z |
| Published by NVD | 2026-10-26T22:16:55Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | ddtrace | introduced 3.13.0, fixed 4.15.5 |  |

## Details

##### Summary

A flaw in dd-trace-py’s IAST instrumentation can cause the Python application process to terminate unexpectedly when processing certain attacker-controlled input. Only applications with IAST enabled are affected. IAST is disabled by default.

##### Details

The affected IAST string-processing instrumentation does not properly handle certain internal errors, allowing an error to terminate the application process. Exploitation requires IAST to be enabled and application code to perform an affected string-processing operation on attacker-controlled input.

If you are unable to upgrade to a patched version of dd-trace-py, you can mitigate this issue by either disabling IAST (setting DD_IAST_ENABLED=false) or by replacing replace % string interpolations with str.format or f-strings for user inputs in your monitored application.

##### Proof of concept

Detailed triggering inputs and reproduction steps are omitted from this advisory. The linked fix (#20786) includes regression coverage for the affected behavior.

##### Impact

Denial of service affecting applications that use a vulnerable version of dd-trace-py with IAST enabled and expose the affected operation to attacker-controlled input. Successful exploitation terminates the affected Python process and interrupts the work it is handling.

## References

- WEB: <https://github.com/DataDog/dd-trace-py/security/advisories/GHSA-p3m5-h5v9-vqj6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-116589>
- WEB: <https://github.com/DataDog/dd-trace-py/pull/20786>
- WEB: <https://github.com/DataDog/dd-trace-py/pull/20823>
- WEB: <https://github.com/DataDog/dd-trace-py/commit/69dc19853247434ceab83e0c1c4e279a2eb2a3f7>
- WEB: <https://github.com/DataDog/dd-trace-py/commit/ace972489b57dd020ff52b706bb548a354f2dd69>
- PACKAGE: <https://github.com/DataDog/dd-trace-py>
- WEB: <https://github.com/DataDog/dd-trace-py/releases/tag/v4.15.5>
