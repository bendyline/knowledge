---
id: "ghsa-jrfj-fhj2-jjvm"
title: "GHSA-jrfj-fhj2-jjvm: Excelize: Unbounded spinCount in agile decryption burns CPU during OpenFile"
aliases:
  - "GHSA-jrfj-fhj2-jjvm"
  - "CVE-2026-107219"
order: 79738992
ghsa:
  id: "GHSA-jrfj-fhj2-jjvm"
  severity: "HIGH"
  published: "2026-10-07T20:23:22Z"
  modified: "2026-10-07T20:23:22Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/xuri/excelize/v2"
  cwes:
    - "CWE-400"
---

# GHSA-jrfj-fhj2-jjvm: Excelize: Unbounded spinCount in agile decryption burns CPU during OpenFile

| Field | Value |
| --- | --- |
| Advisory | GHSA-jrfj-fhj2-jjvm |
| Aliases | CVE-2026-107219 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-10-07T20:23:22Z |
| Modified | 2026-10-07T20:23:22Z |
| Reviewed by GitHub | 2026-10-07T20:23:22Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/xuri/excelize/v2 | introduced 2.3.1, fixed 2.11.1-0.20260906004932-2badfcd5841d |  |

## Details

Opening a file whose first eight bytes are the OLE magic number sends excelize down the decryption path whether or not the caller set a password, or supports encrypted workbooks at all. `openReaderAt` (excelize.go:198-215) branches on the header alone, and `agileDecrypt` calls `convertPasswdToKey` before the verifier hash is checked, so the key-derivation loop runs `spinCount` times regardless.

`spinCount` (crypt.go:98) is a plain `int` filled by a bare `xml.Unmarshal` of the file's own EncryptionInfo stream. Nothing bounds it.

A 3072-byte file with spinCount 100000000 makes `OpenFile` take 58.65s on v2.11.0 with default options, then return `zip: not a valid zip file`. It is linear at about 0.6 microseconds per iteration and the attacker picks the number, so 1e9 is roughly ten minutes. Nothing on the path takes a `context.Context`, so the caller cannot cancel it; in an HTTP handler the write timeout returns a response while the goroutine keeps spinning. Memory stays flat at 24 MB, so nothing reclaims it either.

```
v2.5.0   spinCount=10000000   5.307s
v2.9.1   spinCount=10000000   5.444s
v2.11.0  spinCount=10000000   7.529s
v2.11.0  spinCount=100000000  58.654s
```

The loop arrived with `crypt.go` in v2.3.1 and is unchanged through v2.11.0.

Excel and LibreOffice write spinCount 100000, which costs 61ms here, so a ceiling well above the legitimate value would cost real files nothing. 

This is availability only, and it is not a vulnerability for a program that only opens files its own operator produced.

## References

- WEB: <https://github.com/qax-os/excelize/security/advisories/GHSA-jrfj-fhj2-jjvm>
- WEB: <https://github.com/qax-os/excelize/pull/2389>
- WEB: <https://github.com/qax-os/excelize/commit/2badfcd5841d0d88b0ffea119f5a2f3c53b4910b>
- PACKAGE: <https://github.com/qax-os/excelize>
