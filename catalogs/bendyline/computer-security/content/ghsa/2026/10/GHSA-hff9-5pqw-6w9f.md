---
id: "ghsa-hff9-5pqw-6w9f"
title: "GHSA-hff9-5pqw-6w9f: imgproxy has integer overflow in imgproxy ICO loader that causes denial of service and may permit remote code execution"
aliases:
  - "GHSA-hff9-5pqw-6w9f"
order: 79738969
ghsa:
  id: "GHSA-hff9-5pqw-6w9f"
  severity: "CRITICAL"
  published: "2026-10-30T22:57:00Z"
  modified: "2026-10-30T22:57:00Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/imgproxy/imgproxy/v3"
    - "github.com/imgproxy/imgproxy/v2"
    - "github.com/imgproxy/imgproxy"
  cwes:
    - "CWE-122"
    - "CWE-190"
---

# GHSA-hff9-5pqw-6w9f: imgproxy has integer overflow in imgproxy ICO loader that causes denial of service and may permit remote code execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-hff9-5pqw-6w9f |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-122](https://cwe.mitre.org/data/definitions/122.html), [CWE-190](https://cwe.mitre.org/data/definitions/190.html) |
| Published | 2026-10-30T22:57:00Z |
| Modified | 2026-10-30T22:57:00Z |
| Reviewed by GitHub | 2026-10-30T22:57:00Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/imgproxy/imgproxy/v3 | introduced 4.0.0, fixed 4.0.16 |  |
| Go | github.com/imgproxy/imgproxy/v2 | introduced 4.0.0, fixed 4.0.16 |  |
| Go | github.com/imgproxy/imgproxy | introduced 4.0.0, fixed 4.0.16 |  |

## Details

#### Summary

The ICO loader allocates `data_size + BMP_FILE_HEADER_LEN` bytes after reading a 32-bit attacker-controlled `data_size`. For `data_size > UINT32_MAX - BMP_FILE_HEADER_LEN`, the addition wraps before allocation. imgproxy then writes the ICO prefix and reads up to the original declared size starting 14 bytes into the undersized allocation. A network client can turn this heap overflow into remote denial of service or remote code execution.

#### Technical details

The vulnerable path is in [`vips/icoload.c` at commit `f4fedbb`](https://github.com/imgproxy/imgproxy/blob/f4fedbb5c7f6684e7a8e0a9bb7e666773f3c40c0/vips/icoload.c#L154-L164):

```c
uint32_t data_size = GUINT32_FROM_LE(largest_image_header.data_size);

VipsPel *data = (VipsPel *) VIPS_MALLOC(NULL, data_size + BMP_FILE_HEADER_LEN);
void *actual_data = data + BMP_FILE_HEADER_LEN;

if (vips_foreign_load_read_full(ico->source, actual_data, data_size) <= 0) {
  vips_error("vips_foreign_load_ico_header", "unable to read ICO image data from the source");
  return -1;
}
```

The crafted directory entry contains:

```text
data_size       = 0xfffffff5 (4294967285)
data_offset     = 22
BMP header size = 14
32-bit result   = (0xfffffff5 + 14) mod 2^32 = 3
```

The allocation is therefore three bytes. `actual_data` points 14 bytes after the allocation base. The fixture contains 64 bytes after the ICO header, so the source callback copies those 64 bytes to an invalid destination before it can report that the declared multi-gigabyte payload is incomplete.

The complete source-to-sink path is:

1. Attacker-controlled bytes begin with the ICO magic `00 00 01 00`.
2. imgproxy identifies the source as ICO and dispatches it to `vips_icoload_source_go`.
3. `vips_foreign_load_ico_header` reads the attacker-controlled `data_size`.
4. The 32-bit addition wraps, and `VIPS_MALLOC` receives the value three.
5. `vips_foreign_load_read_full` passes the original `data_size` to the Go source callback.
6. The callback writes the available source bytes through the invalid pointer, corrupting the process heap.

#### Impact

A crafted image can terminate the imgproxy process handling it or potentially lead to remote code execution due to heap corruption.

## References

- WEB: <https://github.com/imgproxy/imgproxy/security/advisories/GHSA-hff9-5pqw-6w9f>
- WEB: <https://github.com/imgproxy/imgproxy/commit/a821b6a4cb07a1bf2bb9077431d1c1e734d79917>
- PACKAGE: <https://github.com/imgproxy/imgproxy>
- WEB: <https://github.com/imgproxy/imgproxy/releases/tag/v4.0.16>

## Additional data

- **aliases**: (none)
