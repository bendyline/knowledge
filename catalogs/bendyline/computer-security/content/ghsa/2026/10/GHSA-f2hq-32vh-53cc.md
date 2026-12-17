---
id: "ghsa-f2hq-32vh-53cc"
title: "GHSA-f2hq-32vh-53cc: postal-mime: Quadratic CPU consumption when decoding a header of many joinable RFC 2047 base64 encoded words"
aliases:
  - "GHSA-f2hq-32vh-53cc"
order: 79738976
ghsa:
  id: "GHSA-f2hq-32vh-53cc"
  severity: "HIGH"
  published: "2026-10-23T21:54:36Z"
  modified: "2026-10-23T21:54:36Z"
  ecosystems:
    - "npm"
  packages:
    - "postal-mime"
  cwes:
    - "CWE-400"
    - "CWE-407"
---

# GHSA-f2hq-32vh-53cc: postal-mime: Quadratic CPU consumption when decoding a header of many joinable RFC 2047 base64 encoded words

| Field | Value |
| --- | --- |
| Advisory | GHSA-f2hq-32vh-53cc |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-10-23T21:54:36Z |
| Modified | 2026-10-23T21:54:36Z |
| Reviewed by GitHub | 2026-10-23T21:54:36Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | postal-mime | introduced 3.0.0, fixed 4.0.8 |  |

## Details

##### Impact

Decoding a header that holds a long run of joinable RFC 2047 base64 encoded words, such as `=?utf-8?B?QUJD?=` repeated tens of thousands of times in a `Subject`, `From`, `To`, a filename or a description, took time quadratic in the number of words. The join check ran a regex over the text joined so far for every word, which flattens the accumulated string each time. A single well formed message of about 1.6 MB blocked the event loop for one to twenty seconds depending on the host, and inline `message/rfc822` parts multiplied the cost, since each nested message carried its own header budget.

Any application that parses untrusted mail with postal-mime 3.0.0 through 4.0.7, including the exported `decodeWords()` helper, is affected. There is no confidentiality or integrity impact.

##### Patches

Fixed in 4.0.8. The pad check now tracks the last appended word instead of testing the joined text, so decoding is linear in the header length. The same release also counts the parts and header bytes of inline `message/rfc822` sub-messages against the limits of the message as a whole, counts every header line for at least 64 bytes of `maxHeadersSize`, and adds a scaling test that measures every stage of the parser at two input sizes.

##### Workarounds

Lower `maxHeadersSize` from its 2 MiB default to bound the cost per message, or parse untrusted mail in a worker that can be terminated.

##### Credits

Reported by Felipe Fernández.

## References

- WEB: <https://github.com/postalsys/postal-mime/security/advisories/GHSA-f2hq-32vh-53cc>
- WEB: <https://github.com/postalsys/postal-mime/commit/9eb25a66bb3cc8b631421be651b9648796f19136>
- PACKAGE: <https://github.com/postalsys/postal-mime>
- WEB: <https://github.com/postalsys/postal-mime/releases/tag/v4.0.8>

## Additional data

- **aliases**: (none)
