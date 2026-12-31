---
id: "ghsa-p86c-663x-5pxq"
title: "GHSA-p86c-663x-5pxq: Apache Airflow SSH and SFTP providers disable host-key verification by default"
aliases:
  - "GHSA-p86c-663x-5pxq"
  - "CVE-2026-94134"
order: 79738983
ghsa:
  id: "GHSA-p86c-663x-5pxq"
  severity: "CRITICAL"
  published: "2026-10-16T00:31:59Z"
  modified: "2026-12-22T22:52:11Z"
  ecosystems:
    - "PyPI"
  packages:
    - "apache-airflow-providers-ssh"
    - "apache-airflow-providers-sftp"
  cwes:
    - "CWE-322"
---

# GHSA-p86c-663x-5pxq: Apache Airflow SSH and SFTP providers disable host-key verification by default

| Field | Value |
| --- | --- |
| Advisory | GHSA-p86c-663x-5pxq |
| Aliases | CVE-2026-94134 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-322](https://cwe.mitre.org/data/definitions/322.html) |
| Published | 2026-10-16T00:31:59Z |
| Modified | 2026-12-22T22:52:11Z |
| Reviewed by GitHub | 2026-12-22T22:52:10Z |
| Published by NVD | 2026-10-15T22:21:12Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | apache-airflow-providers-ssh | introduced 0, fixed 7.0.0 |  |
| PyPI | apache-airflow-providers-sftp | introduced 0, fixed 7.0.0 |  |

## Details

The Apache Airflow SSH provider hook disables SSH host-key verification by default: unless `host_key` is configured or `no_host_key_check` is explicitly set to false, it accepts any server key. This affects SSH and SFTP connections that rely on the default. An attacker in a machine-in-the-middle position between the worker and the SSH or SFTP server can impersonate the server and capture the credentials or data a task sends.

Users of apache-airflow-providers-ssh and apache-airflow-providers-sftp are recommended to upgrade to apache-airflow-providers-ssh 7.0.0 and apache-airflow-providers-sftp 7.0.0 or later. The deferrable SFTP code paths had the same default and are covered separately by CVE-2026-94135; apache-airflow-providers-sftp 7.0.0 fixes both.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-94134>
- WEB: <https://github.com/apache/airflow/pull/73419>
- WEB: <https://github.com/apache/airflow/commit/522cad1f248400c5dcc72c198bea89ea52704cd9>
- WEB: <https://airflow.apache.org/docs/apache-airflow-providers-sftp/stable/changelog.html>
- WEB: <https://airflow.apache.org/docs/apache-airflow-providers-ssh/stable/changelog.html>
- PACKAGE: <https://github.com/apache/airflow>
- WEB: <https://lists.apache.org/thread/ksr1lztvd3zr74f8xd1hzch1ssl0l3lj>
- WEB: <https://www.cve.org/CVERecord?id=CVE-2026-94135>
