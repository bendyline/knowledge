---
id: "ghsa-9vm9-pqxx-x83v"
title: "GHSA-9vm9-pqxx-x83v: KubeEdge: keadm DecompressTarGz path traversal enables arbitrary file write on Windows during edge node join"
aliases:
  - "GHSA-9vm9-pqxx-x83v"
  - "CVE-2026-62369"
order: 79739077
ghsa:
  id: "GHSA-9vm9-pqxx-x83v"
  severity: "HIGH"
  published: "2026-09-22T20:36:59Z"
  modified: "2026-09-22T20:36:59Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/kubeedge/kubeedge"
  cwes:
    - "CWE-22"
---

# GHSA-9vm9-pqxx-x83v: KubeEdge: keadm DecompressTarGz path traversal enables arbitrary file write on Windows during edge node join

| Field | Value |
| --- | --- |
| Advisory | GHSA-9vm9-pqxx-x83v |
| Aliases | CVE-2026-62369 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:N/I:H/A:H` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-09-22T20:36:59Z |
| Modified | 2026-09-22T20:36:59Z |
| Reviewed by GitHub | 2026-09-22T20:36:59Z |
| Published by NVD | 2026-09-21T18:17:09Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/kubeedge/kubeedge | introduced 1.16.0, fixed 1.21.2 |  |
| Go | github.com/kubeedge/kubeedge | introduced 1.22.0, fixed 1.22.2 |  |
| Go | github.com/kubeedge/kubeedge | introduced 1.23.0, fixed 1.23.1 |  |

## Details

#### Description

KubeEdge `keadm` contains a path traversal vulnerability in the `DecompressTarGz` archive extraction function.

Archive entry names were joined directly with the extraction destination without sufficient validation. A crafted tar.gz archive containing parent-directory components, Windows-style backslashes, absolute paths, or drive-prefixed paths could cause files to be written outside the intended extraction directory.

The issue is particularly relevant to Windows edge nodes during the `keadm join` or installation process when `keadm` extracts downloaded component archives.

#### Impact

An attacker who can cause an affected `keadm` process to extract a malicious archive may write or overwrite files outside the intended destination directory with the privileges of the user running `keadm`.

On Windows edge nodes, this may allow modification of configuration files, executable files, service-related files, or other writable system locations. Depending on the overwritten file and the privileges of the `keadm` process, successful exploitation could lead to persistent system modification or code execution.

Exploitation requires the attacker to influence the contents of an archive processed by `keadm`, such as through a compromised, replaced, or otherwise untrusted download source.

#### Patches

The extraction logic now:

* resolves the destination directory to an absolute path;
* rejects empty archive entry names;
* normalizes Windows-style path separators before validation;
* rejects parent-directory traversal paths;
* rejects absolute and Windows drive-prefixed paths;
* uses `filepath-securejoin` to ensure extracted files remain within the destination directory.

Fixes are planned for the following maintained releases:

* v1.23.1
* v1.22.2
* v1.21.2

#### Workarounds

Until a patched release is available:

* only install or join edge nodes using trusted KubeEdge package sources;
* verify the integrity and origin of downloaded archives before extraction;
* do not use custom or untrusted component archives with `keadm`;
* restrict write permissions and administrative privileges for the account running `keadm`;
* avoid performing Windows edge-node installation or join operations when the package source cannot be trusted.

#### Credits

KubeEdge thanks Sang-Hoon Choi ([KoreaSecurity](https://github.com/KoreaSecurity), Sejong University)
for responsibly reporting this issue and for coordinating with the KubeEdge
maintainers through the security disclosure process.

## References

- WEB: <https://github.com/kubeedge/kubeedge/security/advisories/GHSA-9vm9-pqxx-x83v>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-62369>
- WEB: <https://github.com/kubeedge/kubeedge/pull/7028>
- WEB: <https://github.com/kubeedge/kubeedge/pull/7029>
- WEB: <https://github.com/kubeedge/kubeedge/pull/7030>
- WEB: <https://github.com/kubeedge/kubeedge/commit/47767b7f2649afcfa3a856e87d556f7777e0428d>
- WEB: <https://github.com/kubeedge/kubeedge/commit/a524a66a1ae1691eb8ff16b6ff9a93fb370d4047>
- WEB: <https://github.com/kubeedge/kubeedge/commit/ee02dea9d08114afc4a8f401b1c2f30e84e1de40>
- PACKAGE: <https://github.com/kubeedge/kubeedge>
- WEB: <https://github.com/kubeedge/kubeedge/blob/master/CHANGELOG/CHANGELOG-1.21.md>
- WEB: <https://github.com/kubeedge/kubeedge/blob/master/CHANGELOG/CHANGELOG-1.22.md>
- WEB: <https://github.com/kubeedge/kubeedge/blob/master/CHANGELOG/CHANGELOG-1.23.md>
- WEB: <https://github.com/kubeedge/kubeedge/releases/tag/v1.21.2>
- WEB: <https://github.com/kubeedge/kubeedge/releases/tag/v1.22.2>
- WEB: <https://github.com/kubeedge/kubeedge/releases/tag/v1.23.1>
