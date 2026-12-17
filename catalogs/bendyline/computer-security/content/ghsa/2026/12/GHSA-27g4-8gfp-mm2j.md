---
id: "ghsa-27g4-8gfp-mm2j"
title: "GHSA-27g4-8gfp-mm2j: parse-nested-form-data vulnerable to denial of service via large array indices"
aliases:
  - "GHSA-27g4-8gfp-mm2j"
  - "CVE-2026-150447"
order: 79738785
ghsa:
  id: "GHSA-27g4-8gfp-mm2j"
  severity: "HIGH"
  published: "2026-12-14T18:05:20Z"
  modified: "2026-12-14T18:05:21Z"
  ecosystems:
    - "npm"
  packages:
    - "parse-nested-form-data"
  cwes:
    - "CWE-400"
    - "CWE-770"
---

# GHSA-27g4-8gfp-mm2j: parse-nested-form-data vulnerable to denial of service via large array indices

| Field | Value |
| --- | --- |
| Advisory | GHSA-27g4-8gfp-mm2j |
| Aliases | CVE-2026-150447 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-14T18:05:20Z |
| Modified | 2026-12-14T18:05:21Z |
| Reviewed by GitHub | 2026-12-14T18:05:20Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | parse-nested-form-data | introduced 1.0.0, fixed 1.1.0 |  |

## Details

##### Impact

A single form field with a large array index in its name, such as `a[100000000]`, blocks the JavaScript event loop while `parseFormData` runs. The time grows with the index: about 1.4 s for `a[10000000]`, about 14 s for `a[100000000]`, and minutes for `a[4294967294]`. The field name is about 15 bytes, and several such fields add up.

Any server that parses untrusted `FormData` with this library (for example a Remix or React Router action) can be made unresponsive by one unauthenticated request. All builds (CJS, ESM, UMD) are affected.

Also fixed in the same release: 200 000 ordered entries threw a `RangeError`, and indices above `4294967294` were silently dropped.

##### Patches

Fixed in **1.1.0**. Arrays are now compacted in time proportional to the number of entries, not to the largest index. An index above `4294967294` (the largest JavaScript array index) throws the new `InvalidPathError`.

```sh
npm install parse-nested-form-data@^1.1.0
```

##### Workarounds

If you can't upgrade, reject field names with long digit runs inside brackets before calling `parseFormData`, for example names that match `/\[\d{7,}\]/`.

##### Details

`parseFormData` stored each value at the given array index and then compacted every ordered array with `orderedArray.splice(0, orderedArray.length, ...orderedArray.flat(0))`. Both `flat(0)` and `splice` visit every slot up to the array's `length`, so one value at a huge index made a sparse array whose compaction took seconds to minutes. Spreading many values into `splice` also overflowed the call stack.

##### Credits

Reported by Zachariah Mithani (@zachariah-mithani, AploSec).

## References

- WEB: <https://github.com/milamer/parse-nested-form-data/security/advisories/GHSA-27g4-8gfp-mm2j>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-150447>
- WEB: <https://github.com/milamer/parse-nested-form-data/commit/cd88e9e2f8ff087b6aff85904a581363fcc08834>
- PACKAGE: <https://github.com/milamer/parse-nested-form-data>
- WEB: <https://github.com/milamer/parse-nested-form-data/blob/v1.0.1/src/index.ts#L527-L531>
- WEB: <https://github.com/milamer/parse-nested-form-data/releases/tag/v1.1.0>
- WEB: <https://www.vulncheck.com/advisories/parse-nested-form-data-from-1.0.0-before-1.1.0-inefficient-algorithmic-complexity-via-parseformdata>
