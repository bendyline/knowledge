---
id: "ghsa-jpf2-wjmq-x6cf"
title: "GHSA-jpf2-wjmq-x6cf: MantisBT: Private Bugnote Files Disclosure via Issue Cloning or Bulk Copying"
aliases:
  - "GHSA-jpf2-wjmq-x6cf"
  - "CVE-2026-161167"
order: 79738771
ghsa:
  id: "GHSA-jpf2-wjmq-x6cf"
  severity: "HIGH"
  published: "2026-12-28T19:05:10Z"
  modified: "2026-12-28T19:05:11Z"
  ecosystems:
    - "Packagist"
  packages:
    - "mantisbt/mantisbt"
  cwes:
    - "CWE-862"
---

# GHSA-jpf2-wjmq-x6cf: MantisBT: Private Bugnote Files Disclosure via Issue Cloning or Bulk Copying

| Field | Value |
| --- | --- |
| Advisory | GHSA-jpf2-wjmq-x6cf |
| Aliases | CVE-2026-161167 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-12-28T19:05:10Z |
| Modified | 2026-12-28T19:05:11Z |
| Reviewed by GitHub | 2026-12-28T19:05:10Z |
| Published by NVD | 2026-12-28T18:19:52Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | mantisbt/mantisbt | introduced 0, fixed 2.29.0 | \<= 2.28.4 |

## Details

##### Summary

A low-privileged user can clone a public issue, copying attachments linked to private notes on the parent issue that they do not have access to. These copied attachments lose their association with the private note and become public.

Hidden parent notes are also copied into the child issue, creating additional metadata leakage through child-issue history, even though the copied private note remains hidden.

##### Details

file_copy_attachments() function copies every row from the *bug_file* table belonging to the source issue, and re-inserts each row without the bugnote_id column.

This is a distinct code path from CVE-2026-42071  (Issue [#36985](https://mantisbt.org/bugs/view.php?id=36985), [GHSA-pw5x-2mf9-3xc8](https://github.com/mantisbt/mantisbt/security/advisories/GHSA-pw5x-2mf9-3xc8)).

##### Proof of concept

1. Fresh MantisBT 2.28.4 with default configuration.
2. Create users: 
    * _attacker_ = REPORTER member of project P; 
    * _victim_dev_ = DEVELOPER; 
    * _victim_viewer_ = VIEWER.
3. Create a public issue in project P (id = 1).
4. As _victim_dev_, add a PRIVATE bugnote to the issue, with a file attached (assume file_id = 4)
5. As attacker, request: `GET /file_download.php?file_id=4&type=bug`
6. Observed: HTTP 403 Access Denied (correct behaviour).
7. As _attacker_, open `/bug_report_page.php?m_id=1`, tick "copy attachments from parent" and submit
8. MantisBT creates a new issue (id = 5) with view_state = VS_PUBLIC and copies the attachment with bugnote_id = 0.
9. As _attacker_, download the new attachment: HTTP 200, body "SECRET-BUGNOTE-ATTACHMENT-9271"
10. As _victim_viewer_, download the same new attachment: HTTP 200, same content.

##### Impact

Information disclosure.

##### Credits
MantisBT thanks the following security researchers for responsibly reporting the vulnerability:
- Vishal Shukla (@shukla304)
- Ahmed Mahmoud from Haktrak Networks (@ahmedxmahmoud2)
- Tang Cheuk Hei (@siunam321) 
- Tony from EZO Labs Security (https://ezolabs.net)

## References

- WEB: <https://github.com/mantisbt/mantisbt/security/advisories/GHSA-jpf2-wjmq-x6cf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161167>
- WEB: <https://github.com/mantisbt/mantisbt/commit/28751247dca57dad3a4dd7cf7489f191ba48bdae>
- WEB: <https://github.com/mantisbt/mantisbt/commit/81da78e8c69770a959d5fed4a335dd8371de736d>
- WEB: <https://github.com/mantisbt/mantisbt/commit/c51801bbdc02c42dd216fcdea40cd7f41a04af4e>
- PACKAGE: <https://github.com/mantisbt/mantisbt>
- WEB: <https://github.com/mantisbt/mantisbt/releases/tag/release-2.29.0>
- WEB: <https://mantisbt.org/bugs/view.php?id=37027>
- WEB: <https://mantisbt.org/bugs/view.php?id=37096>
- WEB: <https://mantisbt.org/bugs/view.php?id=37499>
- WEB: <https://mantisbt.org/bugs/view.php?id=37505>
