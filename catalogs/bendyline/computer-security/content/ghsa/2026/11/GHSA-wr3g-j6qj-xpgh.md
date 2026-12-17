---
id: "ghsa-wr3g-j6qj-xpgh"
title: "GHSA-wr3g-j6qj-xpgh: NLTK: ZIP package extraction follows in-root hardlinks and overwrites files outside the NLTK data root"
aliases:
  - "GHSA-wr3g-j6qj-xpgh"
  - "CVE-2026-128135"
order: 79738880
ghsa:
  id: "GHSA-wr3g-j6qj-xpgh"
  severity: "HIGH"
  published: "2026-11-19T23:59:15Z"
  modified: "2026-11-19T23:59:15Z"
  ecosystems:
    - "PyPI"
  packages:
    - "nltk"
  cwes:
    - "CWE-59"
    - "CWE-73"
---

# GHSA-wr3g-j6qj-xpgh: NLTK: ZIP package extraction follows in-root hardlinks and overwrites files outside the NLTK data root

| Field | Value |
| --- | --- |
| Advisory | GHSA-wr3g-j6qj-xpgh |
| Aliases | CVE-2026-128135 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:H` |
| Weaknesses | [CWE-59](https://cwe.mitre.org/data/definitions/59.html), [CWE-73](https://cwe.mitre.org/data/definitions/73.html) |
| Published | 2026-11-19T23:59:15Z |
| Modified | 2026-11-19T23:59:15Z |
| Reviewed by GitHub | 2026-11-19T23:59:15Z |
| Published by NVD | 2026-11-19T18:18:05Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | nltk | introduced 3.9.4, fixed 3.10.4 | \<= 3.10.3 |

## Details

#### Summary

NLTK ships a security wrapper, `nltk.pathsec.ZipFile`, that is meant to confine archive extraction to trusted data roots and to block link-based escapes. When `nltk.download()` installs a package, the extraction write opens each member's target path without checking whether that path is a hardlink to a file located outside the data root. A local actor who can write inside a shared or predictable NLTK data root (for example `~/nltk_data`, a group-writable `/usr/share/nltk_data`, or a shared container volume) can pre-plant an in-root hardlink at a member path that a soon-to-be-installed package will write. When the victim later runs the download, extraction truncates and overwrites the outside-root target through that hardlink. This is the same weakness class as the previously fixed downloader hardlink issue, but the fix did not reach the package-extraction write sink, so the latest published release remains exploitable through this path.

#### Root Cause

The prior fix added an `st_nlink > 1` refusal to the file-open helpers (`nltk.pathsec.open` / `_hardened_open`) and routed the downloader temporary-file write through that hardened opener, so a multiply-linked inode is refused on those paths. The extraction write sink was never given the same check. On published releases, `nltk.pathsec.ZipFile.extract` validates member names with `validate_zip_archive` and then delegates to the standard library extractor, whose plain `open(targetpath, "wb")` opens and truncates a pre-existing hardlink. The containment guard `validate_zip_archive` relies on `Path.resolve()` and name checks; `resolve()` follows symlinks (so a symlinked member is correctly refused) but a hardlink has a legitimate in-root name and in-root resolved path, so it passes. No code on the extraction path performs the `st_nlink` fstat that the sibling open helper performs.

```text
Affected component: nltk.pathsec (archive extraction), driven by nltk.downloader
Released sink (<= 3.10.3): nltk/pathsec.py ZipFile.extract -> stdlib zipfile._extract_member -> open(targetpath, "wb")
Containment guard that fails open for hardlinks: nltk/pathsec.py validate_zip_archive (name checks + Path.resolve())
Development-branch sink: nltk/pathsec.py ZipFile._extract_member leaf reopen with O_WRONLY|O_TRUNC|O_NOFOLLOW (no st_nlink fstat)
```

#### Impact

An unprivileged local user who can create a file inside a data root that the victim's NLTK installation will extract into can cause the victim's process to truncate and overwrite a file outside that root. The attacker chooses which outside file is destroyed by selecting the hardlink target, so the integrity impact is complete for the chosen path (arbitrary outside-root file destruction). Where the victim resolves packages through an attacker-influenced mirror or index, the overwritten bytes are also attacker-chosen, which plausibly enables targeted file replacement and later code execution if the victim subsequently consumes the replaced file; that escalation is plausible rather than demonstrated here. Practical exploitation requires either that kernel hardlink protection (`fs.protected_hardlinks`) is disabled, or that the outside target is one the planting actor is permitted to hardlink (owned, writable, or group-shared), which is the same precondition carried by the previously accepted advisory for this weakness class.

#### Proof of Concept

`Dependencies: a released nltk (3.10.3) installed from PyPI. The demonstration creates a data root, a victim file outside it, and a package archive whose member path is pre-planted as a hardlink to the victim file, then extracts through the security wrapper. It runs as a single user and succeeds even with fs.protected_hardlinks=1.`

Steps:
1. Register a data root with `nltk.data.path` and create an extraction subtree inside it.
2. Create a victim file outside the data root.
3. Pre-plant an in-root hardlink at the member path the archive will write.
4. Extract the archive through `nltk.pathsec.ZipFile.extract`.

```python
import os, sys, tempfile, zipfile
import nltk
import nltk.pathsec as ps

work = tempfile.mkdtemp()
data_root = os.path.join(work, "nltk_data")
extract_root = os.path.join(data_root, "corpora")
os.makedirs(os.path.join(extract_root, "pkgid"))
nltk.data.path.insert(0, data_root)

outside = os.path.join(work, "victim.txt")
open(outside, "w").write("ORIGINAL-VICTIM-CONTENT")

zippath = os.path.join(data_root, "pkg.zip")
with zipfile.ZipFile(zippath, "w") as z:
    z.writestr("pkgid/target", "PWNED-BY-EXTRACTION")

member_abs = os.path.join(extract_root, "pkgid/target")
os.link(outside, member_abs)  # pre-planted in-root hardlink

with ps.ZipFile(zippath, "r") as z:
    z.extract("pkgid/target", path=extract_root)

print("victim now:", open(outside).read())
```

```text
victim now: PWNED-BY-EXTRACTION
```

The equivalent test using a symlink instead of a hardlink is refused by `validate_zip_archive` with a Security Violation, isolating the missing guard to hardlinks on the extraction write.

#### Attack Chain

1. **Exposure:** `nltk.download()` (and `python -m nltk.downloader`) is the shipped, default entry point; extraction of `.zip` packages into a data root is default behavior and is reachable by a local actor who can write inside a shared or predictable data root.
2. **Control:** the attacker controls the target inode by pre-planting an in-root hardlink at `<download_dir>/<subdir>/<pkg_id>/<member>`, and (under an attacker-influenced mirror) the written bytes; the member name stays `<pkg_id>/...` so it satisfies every name guard.
3. **Path:** the install path does not wipe the destination before extraction (the tree is only removed on a STALE status, and that cleanup unlinks names rather than truncating the victim inode), so the planted hardlink survives to the write. The value flows through the downloader `expected_root` check and `_validate_member` (which uses `realpath`, so a hardlink stays in-root), then through `validate_zip_archive` (which uses `resolve()`), to the extraction write.
4. **Guard:** every guard on the path inspects names or resolved paths; none performs the `st_nlink > 1` fstat. `resolve()`, `realpath()`, and `O_NOFOLLOW` all fail to detect a hardlink because a hardlink is an ordinary regular file with a legitimate in-root name.
5. **Primitive:** the member write opens the pre-existing hardlink and truncates plus overwrites the outside-root inode.
6. **Result:** the victim-owned file chosen by the planting actor is destroyed and replaced with the extracted member's bytes, crossing from the managed data root out to the general filesystem.

#### Bypass Evidence

The prior remediation for this weakness is the canonical reference here: it added `st_nlink > 1` refusals to `nltk.pathsec.open` / `_hardened_open` and routed the downloader temporary-file write through that opener. The new evidence is that the extraction write sink was never covered by that fix. On the released 3.10.3 wheel obtained from PyPI, the only `st_nlink` occurrences are inside the open helper; `ZipFile.extract` validates names and then calls the standard library extractor with no `st_nlink` check. Attempts to disprove the finding were made and failed:

- Hypothesis that the released 3.10.3 routes extraction through a hardened or `st_nlink` path: refuted by inspecting the released wheel (`ZipFile.extract` delegates to the standard library, no override, no `st_nlink` on the extraction path) and by dynamic reproduction (hardlink overwrote the outside file; symlink refused).
- Hypothesis that `validate_zip_archive` or `_validate_member` catch the hardlink: refuted because both use `resolve()` / `realpath()`, which cannot reveal a hardlink; the symlink-refused versus hardlink-overwritten asymmetry was reproduced.
- Hypothesis that the download flow wipes the destination before extraction: refuted because the wipe runs only on a STALE status and uses name unlink, which does not truncate the victim inode.
- Hypothesis that `O_NOFOLLOW` / `O_EXCL` on the development branch block it: refuted because `O_NOFOLLOW` guards only against a symlink final component and `O_EXCL` merely diverts to the truncate reopen branch; neither performs the `st_nlink` fstat.
- Hypothesis that kernel hardlink protection makes it a non-issue: retained as a severity bound, not a disqualifier, because the same precondition applies to the previously accepted advisory for this weakness class.

#### Affected Versions

- `Ecosystem: pip`
- `Package: nltk`
- `Confirmed affected range: >= 3.9.4, <= 3.10.3`
- `Latest release checked: 3.10.3 (PyPI, nltk-3.10.3-py3-none-any.whl)`
- `Fix status: not fixed (latest published release is affected; no fixed version exists)`

The latest published release (3.10.3) carries the open-helper fix for the related downloader issue yet remains exploitable through the extraction sink, so the upper bound is the current release and no fixed version exists. Releases 3.9.4 through 3.10.2 have no `st_nlink` guard at all and follow the hardlink through the same extraction path (confirmed by wheel inspection); the range floor 3.9.4 is the earliest release carrying this `nltk.pathsec` extraction path. The development branch adds a hardened extraction override that still omits the `st_nlink` check, so the same vector persists there through a different sink symbol; a fixed release should not be inferred from that development-branch change.

#### Suggested Fix

Enforce the invariant that an extraction write must never land on a multiply-linked inode. Extend the existing `st_nlink > 1` refusal (as implemented in the hardened open helper) to the extraction write descriptor: after opening or creating the leaf target, `fstat` the descriptor and refuse an inode with `st_nlink > 1` before truncating or writing. Apply this on both the released delegation path and the development-branch `_extract_member` override, or alternatively have `validate_zip_archive` / the downloader member validator `fstat` each existing target and refuse a multiply-linked inode. As an interim mitigation, operators should ensure `fs.protected_hardlinks=1` is enabled and avoid shared, group-writable, or predictable data roots for accounts that run untrusted downloads.

Reported by zx (GitHub: @manus-pi).

#### Fix status (2026-09-28)

Status: IN PROGRESS (fix on an open pull request, not yet on develop).

PR: #3753 "[Do not merge yet] Fix GHSA-8mgp-746c-j5xp: URL-scheme bypass of pathsec.validate_path", open; head da55cab0e at the time of this note (a develop merge on top of 238f81500, the head on which the verdicts below were measured).

Fix commit: cf12a5e6a (pathsec.ZipFile._extract_member resolves member names to ZipInfo so the hardened extraction path actually runs, refuses a target with st_nlink greater than 1, and replaces through unlink plus O_EXCL; the downloader adds an lstat pre-check).

Probe: nltk/test/unit/security_probes/ghsa_wr3g_j6qj_xpgh.py (on the PR). Verdict on the PR head: FIXED (hardlinked member target refused with PermissionError). The same probe run against develop 2fa3f48fe: VULNERABLE (extraction wrote through the hardlink to the outside secret).

Release: none.

## References

- WEB: <https://github.com/nltk/nltk/security/advisories/GHSA-wr3g-j6qj-xpgh>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-128135>
- WEB: <https://github.com/nltk/nltk/pull/3753>
- WEB: <https://github.com/nltk/nltk/commit/0e9898b7615b4ab3b023e868212316a489ece4f0>
- WEB: <https://github.com/nltk/nltk/commit/cf12a5e6a439fe1d722acd53d4309911faaaaf78>
- PACKAGE: <https://github.com/nltk/nltk>
- WEB: <https://github.com/nltk/nltk/releases/tag/v3.10.4>
