---
id: "ghsa-c57w-9q2x-54pc"
title: "GHSA-c57w-9q2x-54pc: Morgan: Path traversal via attacker-controlled filenames and URLs from a package index"
aliases:
  - "GHSA-c57w-9q2x-54pc"
  - "CVE-2026-77284"
order: 79738792
ghsa:
  id: "GHSA-c57w-9q2x-54pc"
  severity: "HIGH"
  published: "2026-12-07T22:55:38Z"
  modified: "2026-12-07T22:55:39Z"
  ecosystems:
    - "PyPI"
  packages:
    - "morgan"
  cwes:
    - "CWE-22"
---

# GHSA-c57w-9q2x-54pc: Morgan: Path traversal via attacker-controlled filenames and URLs from a package index

| Field | Value |
| --- | --- |
| Advisory | GHSA-c57w-9q2x-54pc |
| Aliases | CVE-2026-77284 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-12-07T22:55:38Z |
| Modified | 2026-12-07T22:55:39Z |
| Reviewed by GitHub | 2026-12-07T22:55:38Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | morgan | introduced 0, fixed 0.15.0 | \<= 0.14.4 |

## Details

##### Impact
Morgan's `mirror` command trusts the `filename` and `url` fields returned by a
package index without validation. A malicious or compromised index — or a
network attacker able to tamper with index responses — can supply a filename
containing path separators or `..`, or a non-HTTP download URL, causing Morgan
to write attacker-controlled content to arbitrary locations outside the index
directory.

When mirroring, Morgan reads the PEP 691 Simple API JSON from the configured
index and, for each file, builds a destination path by joining the index path,
the package name, and the index-supplied filename:

```python
filepath = os.path.join(self.index_path, requirement.name, fileinfo["filename"])
```

The filename is used as-is. A crafted filename such as `../../evil-1.0.tar.gz`
survives `packaging`'s sdist/wheel filename parsing and directs the subsequent
download to write outside the intended directory. Because the write can target
files such as a user's shell profile, a cron directory, or a Python
`site-packages` directory, this can escalate to arbitrary code execution with
the privileges of the user running the mirror. Separately, the download step
honors whatever scheme the index provides in the `url` field: a `file://` URL
causes Morgan to copy a local file into the index, disclosing its contents.

Exploitation requires control of, or the ability to tamper with, the package
index that the victim mirrors from. Deployments that mirror from the default
index (pypi.org) over HTTPS are not exposed to arbitrary third parties, since
PyPI validates its own filenames and TLS prevents tampering; the risk applies
to users mirroring from untrusted, internal, or third-party indexes, or facing
a man-in-the-middle.

##### Patches
The vulnerability is fixed in **0.15.0**; all versions up to and including
0.14.4 are affected. Users should upgrade to 0.15.0 or later. The fix:

1. Rejects filenames that contain path separators (`/`, `\`), the Windows drive
   and NTFS alternate-data-stream separator (`:`), NUL bytes, or that consist
   only of dots, before building the target path.
2. Adds a containment check: the resolved target path (`os.path.realpath`) must
   remain inside the package's directory within the index
   (`os.path.commonpath`), independent of platform-specific path quirks.
3. Restricts download URLs to the `http` and `https` schemes.

##### Workarounds
Users who cannot upgrade immediately should mirror only from trusted indexes
reached over HTTPS (e.g. pypi.org), and audit the index directory for
unexpected files written outside package subdirectories.

## References

- WEB: <https://github.com/python-morgan/morgan/security/advisories/GHSA-c57w-9q2x-54pc>
- WEB: <https://github.com/python-morgan/morgan/commit/d10c6a433df45d903f40069fe87dcadd9734f82e>
- PACKAGE: <https://github.com/python-morgan/morgan>
- WEB: <https://github.com/python-morgan/morgan/releases/tag/v0.15.0>
