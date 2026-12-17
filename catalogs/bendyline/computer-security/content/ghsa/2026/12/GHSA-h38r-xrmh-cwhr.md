---
id: "ghsa-h38r-xrmh-cwhr"
title: "GHSA-h38r-xrmh-cwhr: Symfony: The Serializer Builds UploadedFile Objects From Request Data, Letting a Client Point an Upload at Any Server File"
aliases:
  - "GHSA-h38r-xrmh-cwhr"
  - "CVE-2026-118515"
order: 79738798
ghsa:
  id: "GHSA-h38r-xrmh-cwhr"
  severity: "HIGH"
  published: "2026-12-01T21:17:23Z"
  modified: "2026-12-01T21:17:24Z"
  ecosystems:
    - "Packagist"
  packages:
    - "symfony/serializer"
    - "symfony/symfony"
  cwes:
    - "CWE-73"
---

# GHSA-h38r-xrmh-cwhr: Symfony: The Serializer Builds UploadedFile Objects From Request Data, Letting a Client Point an Upload at Any Server File

| Field | Value |
| --- | --- |
| Advisory | GHSA-h38r-xrmh-cwhr |
| Aliases | CVE-2026-118515 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:L/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-73](https://cwe.mitre.org/data/definitions/73.html) |
| Published | 2026-12-01T21:17:23Z |
| Modified | 2026-12-01T21:17:24Z |
| Reviewed by GitHub | 2026-12-01T21:17:23Z |
| Published by NVD | 2026-11-06T17:17:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | symfony/serializer | introduced 0, fixed 5.4.56 |  |
| Packagist | symfony/serializer | introduced 6.0.0, fixed 6.4.50 |  |
| Packagist | symfony/serializer | introduced 7.0.0, fixed 7.4.23 |  |
| Packagist | symfony/serializer | introduced 8.0.0, fixed 8.1.11 |  |
| Packagist | symfony/symfony | introduced 0, fixed 5.4.56 |  |
| Packagist | symfony/symfony | introduced 6.0.0, fixed 6.4.50 |  |
| Packagist | symfony/symfony | introduced 7.0.0, fixed 7.4.23 |  |
| Packagist | symfony/symfony | introduced 8.0.0, fixed 8.1.11 |  |

## Details

##### Description

`DataUriNormalizer` builds `\SplFileInfo`, `\SplFileObject` and `Symfony\Component\HttpFoundation\File\File` objects from data URIs, for those exact types only. A property typed with a subclass of them, like `UploadedFile`, was left to `ObjectNormalizer`, which instantiated it through its constructor from the denormalized data, path, original name and `test` flag included. With `#[MapRequestPayload]` and a DTO holding an `UploadedFile` property, which is how uploads are mapped in Symfony 8.1, a request needs no upload at all to make the application handle any file of the server as one:

```json
{"name": "x", "image": {"path": "/path/to/project/.env.local", "originalName": "a.png", "test": true}}
```

The same works with a form body, and with any code that deserializes untrusted data into a type holding such a property, on every maintained branch. `test: true` makes `UploadedFile::isValid()` skip `is_uploaded_file()` and `move()` fall back to `rename()`; code that reads the file without calling `isValid()` does not even need it. Depending on what the application does with the upload, this exposes any file readable by PHP, for instance when uploads are stored and served back, moves any such file when `move()` is called as the upload documentation shows, and reveals whether a path exists. `Assert\File` does not prevent it, since it validates the real server file.

##### Resolution

`DataUriNormalizer` now handles every subclass of `\SplFileInfo` as well: it passes through an instance of the expected type, as the files of a request are, and rejects any other data with a `NotNormalizableValueException`, which `#[MapRequestPayload]` turns into a 422. `File`, `\SplFileInfo` and `\SplFileObject` are still built from data URIs when the type is spelled as their `::class` constant. Any other spelling of these classes, like a leading backslash, a different case or a class alias, is handled like a subclass.

A serializer built without `DataUriNormalizer` ahead of the object normalizer does not get this protection; the serializer configured by FrameworkBundle has it.

The patches for this issue are available [here](https://github.com/symfony/symfony/commit/72ece5bb3084e8233325166357f85c8c0650ee86) for branch 5.4 and [here](https://github.com/symfony/symfony/commit/c459104eb18ebda31e112c5490970da3f30bd668) for branch 6.4 (and forward-ported to 7.4, 8.1 and 8.2).

##### Credits

Symfony would like to thank Oliver Wenzel for reporting the issue and Nicolas Grekas for providing the fix.

Symfony would also like to thank [Bruno Dias](https://github.com/cx-bruno-dias) and [Miguel Neves](https://github.com/cx-miguel-neves) from Checkmarx for their help getting a CVE assigned.

## References

- WEB: <https://github.com/symfony/symfony/security/advisories/GHSA-h38r-xrmh-cwhr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-118515>
- WEB: <https://github.com/symfony/symfony/commit/72ece5bb3084e8233325166357f85c8c0650ee86>
- WEB: <https://github.com/symfony/symfony/commit/c459104eb18ebda31e112c5490970da3f30bd668>
- WEB: <https://github.com/FriendsOfPHP/security-advisories/blob/master/symfony/serializer/CVE-2026-118515.yaml>
- WEB: <https://github.com/FriendsOfPHP/security-advisories/blob/master/symfony/symfony/CVE-2026-118515.yaml>
- PACKAGE: <https://github.com/symfony/symfony>
- WEB: <https://github.com/symfony/symfony/releases/tag/v5.4.56>
- WEB: <https://github.com/symfony/symfony/releases/tag/v6.4.50>
- WEB: <https://github.com/symfony/symfony/releases/tag/v7.4.23>
- WEB: <https://github.com/symfony/symfony/releases/tag/v8.1.11>
- WEB: <https://symfony.com/cve-2026-118515>
