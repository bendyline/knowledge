---
id: "ghsa-qhcq-9pm2-c9w9"
title: "GHSA-qhcq-9pm2-c9w9: ApostropheCMS: Unauthenticated CSV import requests leave rejected uploads in the system temporary directory"
aliases:
  - "GHSA-qhcq-9pm2-c9w9"
  - "CVE-2026-113658"
order: 79738979
ghsa:
  id: "GHSA-qhcq-9pm2-c9w9"
  severity: "HIGH"
  published: "2026-10-20T18:10:32Z"
  modified: "2026-10-20T18:10:32Z"
  ecosystems:
    - "npm"
  packages:
    - "apostrophe"
  cwes:
    - "CWE-400"
    - "CWE-459"
    - "CWE-770"
---

# GHSA-qhcq-9pm2-c9w9: ApostropheCMS: Unauthenticated CSV import requests leave rejected uploads in the system temporary directory

| Field | Value |
| --- | --- |
| Advisory | GHSA-qhcq-9pm2-c9w9 |
| Aliases | CVE-2026-113658 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-459](https://cwe.mitre.org/data/definitions/459.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-20T18:10:32Z |
| Modified | 2026-10-20T18:10:32Z |
| Reviewed by GitHub | 2026-10-20T18:10:32Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | apostrophe | introduced 0, fixed 4.33.0 |  |

## Details

##### Summary

A rejected upload can remain in the operating system temporary directory.

Multer writes the file before its extension is checked, and the rejection path does not remove that temporary file. An unauthenticated requester can repeat this with large files and steadily consume temporary disk space.

##### Details

The endpoint is:

```text
POST /api/v1/@apostrophecms/rich-text-widget/generate-csv-table
```

In `packages/apostrophe/modules/@apostrophecms/rich-text-widget/lib/apiRoutes.js`, Multer first writes the upload to `os.tmpdir()`. The handler then rejects filenames whose extension is not `csv`, but there is no cleanup of the Multer file on this error path.

The route does not require an authenticated user. A normal CSRF cookie is sufficient.

During testing, the request returned HTTP 400 with `Only csv files are supported`, while the complete uploaded content remained in a randomly named file in the configured temporary directory after the response.

##### Relationship to prior public work

I reviewed [PR #5013](https://github.com/apostrophecms/apostrophe/pull/5013), which migrated the Rich Text CSV upload path from `connect-multiparty` to Multer. This report concerns cleanup after that migration: the rejected Multer file remains on disk, a behavior not described in the PR or its review discussion.

##### POC

Create a small test file. A larger file can be used to demonstrate disk growth, but 1 MiB is enough for a safe local reproduction:

```bash
dd if=/dev/zero of=rejected.txt bs=1M count=1
```

Obtain the normal site cookies and send the rejected upload:

```bash
curl -c cookies.txt 'http://127.0.0.1:3000/' > /dev/null

curl -i -b cookies.txt \
  -F 'file=@rejected.txt;filename=rejected.txt;type=text/plain' \
  'http://127.0.0.1:3000/api/v1/@apostrophecms/rich-text-widget/generate-csv-table'
```

The response is HTTP 400. Compare the contents of the system temporary directory before and after the request:

```bash
ls -lt /tmp
```

A new randomly named file remains present and contains the uploaded bytes.

No login is required. Repeating the multipart request creates additional persistent temporary files.

##### Impact

A remote unauthenticated attacker can fill the partition used by the operating system temporary directory. Once that partition is exhausted, Apostrophe and unrelated services on the same host may fail to upload files, create temporary data, or continue operating normally.

The attack requires only repeated HTTP requests and the stored files remain after each rejected response.

## References

- WEB: <https://github.com/apostrophecms/apostrophe/security/advisories/GHSA-qhcq-9pm2-c9w9>
- WEB: <https://github.com/apostrophecms/apostrophe/commit/9500b8b0e1d630d5e07fbb5fd2c25ed0943845ce>
- WEB: <https://github.com/apostrophecms/apostrophe/commit/f84fd41cbf6c22eb8d0008fc9c25df1f7130b350>
- PACKAGE: <https://github.com/apostrophecms/apostrophe>
- WEB: <https://github.com/apostrophecms/apostrophe/releases/tag/apostrophe@4.33.0>
