---
id: "ghsa-grm3-hcqf-hm28"
title: "GHSA-grm3-hcqf-hm28: EverOS: Path traversal in the knowledge document upload via unvalidated filename"
aliases:
  - "GHSA-grm3-hcqf-hm28"
  - "CVE-2026-115875"
order: 79738792
ghsa:
  id: "GHSA-grm3-hcqf-hm28"
  severity: "HIGH"
  published: "2026-12-07T20:17:25Z"
  modified: "2026-12-07T20:17:26Z"
  ecosystems:
    - "PyPI"
  packages:
    - "everos"
  cwes:
    - "CWE-22"
---

# GHSA-grm3-hcqf-hm28: EverOS: Path traversal in the knowledge document upload via unvalidated filename

| Field | Value |
| --- | --- |
| Advisory | GHSA-grm3-hcqf-hm28 |
| Aliases | CVE-2026-115875 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:L` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-12-07T20:17:25Z |
| Modified | 2026-12-07T20:17:26Z |
| Reviewed by GitHub | 2026-12-07T20:17:25Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | everos | introduced 0, fixed 1.1.4 |  |
| PyPI | everos | introduced 1.2.0rc1, fixed 1.2.1 |  |

## Details

**Action: upgrade to `everos` 1.2.1.** Every release except `1.1.4` is affected — see the table below for the exact ranges.

##### Impact

The knowledge document upload used the client-supplied filename to build the path where the original file is stored, without validating it. A filename containing `..` or an absolute path could therefore place the uploaded bytes outside the document directory — anywhere the server process is able to write.

Affected endpoints — the document create and replace routes under `/knowledge/documents`, on whichever API prefix a given release serves (`/api/v1` in all affected versions, `/api/v2` additionally from 1.2.0):

- `POST /knowledge/documents`
- `PUT /knowledge/documents/{doc_id}`

The trigger is the filename itself, so an installation is affected whenever it ingests documents from a source it does not control.

##### Affected versions

Version numbers refer to the `everos` releases on **PyPI**.

| Version | Status |
| --- | --- |
| `<= 1.1.3` | affected |
| `1.1.4` | not affected |
| `1.2.0` | affected |
| `>= 1.2.1` | fixed |

The fix first shipped in `1.1.4`. `1.2.0` was built without it and reintroduced the issue; `1.2.1` restores it. This is why the affected range is not simply "everything before 1.2.1" — `1.1.4` users are already protected, and `1.2.0` users are not.

##### Patches

Upgrade to **1.2.1**:

```
pip install --upgrade everos
```

Installing from source: check out `v1.2.1` or later.

The uploaded filename is now reduced to a safe basename, and the resolved target is verified to stay inside the document's `_original/` directory before any filesystem write. The read path that reconstructs the stored filename is validated the same way.

##### Workarounds

If you cannot upgrade:

- Sanitise upload filenames before they reach EverOS — strip path separators and reduce each filename to its basename.
- Run the server as an unprivileged user whose writable set excludes shell profiles, scheduled-task directories, and anything EverOS reads back as trusted input. This limits impact without removing the traversal.

##### Credits

Reported by [@ImDuong](https://github.com/ImDuong).

## References

- WEB: <https://github.com/EverMind-AI/EverOS/security/advisories/GHSA-grm3-hcqf-hm28>
- WEB: <https://github.com/EverMind-AI/EverOS/pull/366>
- WEB: <https://github.com/EverMind-AI/EverOS/commit/42629dfd4d06dc833cb662a6592aa4cb8e69828b>
- PACKAGE: <https://github.com/EverMind-AI/EverOS>
- WEB: <https://github.com/EverMind-AI/EverOS/releases/tag/v1.2.1>
