---
id: "ghsa-72px-j8gh-p79x"
title: "GHSA-72px-j8gh-p79x: mail-parser: Sender IP address spoofing in get_server_ipaddress()"
aliases:
  - "GHSA-72px-j8gh-p79x"
  - "CVE-2026-129297"
order: 79738883
ghsa:
  id: "GHSA-72px-j8gh-p79x"
  severity: "HIGH"
  published: "2026-11-16T22:11:54Z"
  modified: "2026-11-16T22:11:54Z"
  ecosystems:
    - "PyPI"
  packages:
    - "mail-parser"
  cwes:
    - "CWE-20"
    - "CWE-345"
---

# GHSA-72px-j8gh-p79x: mail-parser: Sender IP address spoofing in get_server_ipaddress()

| Field | Value |
| --- | --- |
| Advisory | GHSA-72px-j8gh-p79x |
| Aliases | CVE-2026-129297 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N` |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html), [CWE-345](https://cwe.mitre.org/data/definitions/345.html) |
| Published | 2026-11-16T22:11:54Z |
| Modified | 2026-11-16T22:11:54Z |
| Reviewed by GitHub | 2026-11-16T22:11:54Z |
| Published by NVD | 2026-11-16T18:17:30Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | mail-parser | introduced 0, fixed 4.6.2 | \<= 4.6.1 |

## Details

##### Patches

Fixed in **4.6.2**. Upgrade with `pip install --upgrade mail-parser`.

Candidate addresses are now selected by position, not by appearance — a bracketed address
the sender wrote is byte-identical to one the MTA wrote, so no amount of pattern matching
can tell them apart:

- the first token of the `from` clause is the HELO name, whatever its shape, and is never a
  candidate;
- an explicit HELO marker inside a comment group is sender text and is excluded;
- a candidate must sit inside a `(` / `[` group;
- IPv4 and IPv6 matches are merged positionally, never family-first;
- the walk stops at the first trusted hop naming no address, rather than continuing into
  sender-written headers.

The IPv6 pattern was corrected to skip the `IPv6:` tag and to prefer the longest valid form.

**Behaviour change.** `get_server_ipaddress()` now returns `None` rather than an unreliable
value in two cases that previously returned an address: a `from` clause consisting of a bare
address with no HELO marker (indistinguishable from `EHLO <that address>`), and a trusted hop
naming no address at all. Callers must handle `None`.

##### Workarounds

None within mail-parser. Callers who cannot upgrade should not treat the return value of
`get_server_ipaddress()` as trustworthy, and should derive sender attribution from an
authenticated signal instead — the MTA's own logs, or SPF/DKIM/DMARC results computed
outside this library.

## References

- WEB: <https://github.com/SpamScope/mail-parser/security/advisories/GHSA-72px-j8gh-p79x>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-129297>
- WEB: <https://github.com/SpamScope/mail-parser/pull/167>
- WEB: <https://github.com/SpamScope/mail-parser/commit/ce3cf3559db1ff806bda598b378de9f8c2a5be96>
- PACKAGE: <https://github.com/SpamScope/mail-parser>
- WEB: <https://github.com/SpamScope/mail-parser/releases/tag/4.6.2>
