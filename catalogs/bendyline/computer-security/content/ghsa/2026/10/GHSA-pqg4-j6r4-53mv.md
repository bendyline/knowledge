---
id: "ghsa-pqg4-j6r4-53mv"
title: "GHSA-pqg4-j6r4-53mv: shell-quote: `quote()` command injection via a line terminator in a token after a `{ comment }` token"
aliases:
  - "GHSA-pqg4-j6r4-53mv"
  - "CVE-2026-102422"
order: 79738993
ghsa:
  id: "GHSA-pqg4-j6r4-53mv"
  severity: "CRITICAL"
  published: "2026-10-06T13:40:36Z"
  modified: "2026-10-06T13:40:36Z"
  ecosystems:
    - "npm"
  packages:
    - "shell-quote"
  cwes:
    - "CWE-78"
---

# GHSA-pqg4-j6r4-53mv: shell-quote: \`quote()\` command injection via a line terminator in a token after a \`\{ comment \}\` token

| Field | Value |
| --- | --- |
| Advisory | GHSA-pqg4-j6r4-53mv |
| Aliases | CVE-2026-102422 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-10-06T13:40:36Z |
| Modified | 2026-10-06T13:40:36Z |
| Reviewed by GitHub | 2026-10-06T13:40:36Z |
| Published by NVD | 2026-09-29T04:17:55Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | shell-quote | introduced 1.8.4, fixed 1.11.0 |  |

## Details

##### Impact

`quote()` emits a `{ comment }` token as `#` followed by its text, which comments out the rest of the shell line, including the opening quote of any later string token. A line terminator in that later string ends the comment, and the rest of the string is parsed as shell input:

```js
quote(['echo', 'ok', { comment: 'x' }, 'a\nid;#']);
// echo ok #x 'a
// id;#'
```

Passed to `sh`, `bash`, `dash`, `ksh`, or `zsh`, this runs `id`.

`parse()` emits a comment token for a `#` in the middle of a word (for example `http://example.com/#frag`), so callers that combine `parse()` output with another untrusted string, such as `quote(parse(untrustedCommand).concat(untrustedArg))`, are affected. The fix for CVE-2026-9277 rejected line terminators in the comment's own text, but not in the tokens after it.

Exploitation requires an attacker-controlled string containing a line terminator that follows a `{ comment }` token in the same `quote()` call.

##### Patches

Fixed in v1.11.0: `quote()` throws a `TypeError` when a string after a `{ comment }` token contains a line terminator (`\n`, `\r`, U+2028, or U+2029).

##### Workarounds

Drop every token after a `{ comment }` token before calling `quote()`, or reject line terminators in untrusted strings. Separately, do not append other shell text after `quote()` output that contains a comment, since the comment swallows it.

## References

- WEB: <https://github.com/ljharb/shell-quote/security/advisories/GHSA-pqg4-j6r4-53mv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102422>
- WEB: <https://github.com/ljharb/shell-quote/commit/6002b2ed90c6b83095eb272b6b0adaf3a172b0bc>
- PACKAGE: <https://github.com/ljharb/shell-quote>
