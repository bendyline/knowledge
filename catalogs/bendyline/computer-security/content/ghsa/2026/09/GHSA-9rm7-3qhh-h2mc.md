---
id: "ghsa-9rm7-3qhh-h2mc"
title: "GHSA-9rm7-3qhh-h2mc: Wire: Unauthenticated decoder crash via 32-bit length integer overflow in ByteArrayProtoReader32 (incomplete fix of CVE-2026-45799)"
aliases:
  - "GHSA-9rm7-3qhh-h2mc"
  - "CVE-2026-63126"
order: 79739082
ghsa:
  id: "GHSA-9rm7-3qhh-h2mc"
  severity: "HIGH"
  published: "2026-09-17T14:52:52Z"
  modified: "2026-09-17T14:52:52Z"
  ecosystems:
    - "Maven"
  packages:
    - "com.squareup.wire:wire-runtime"
  cwes:
    - "CWE-190"
---

# GHSA-9rm7-3qhh-h2mc: Wire: Unauthenticated decoder crash via 32-bit length integer overflow in ByteArrayProtoReader32 (incomplete fix of CVE-2026-45799)

| Field | Value |
| --- | --- |
| Advisory | GHSA-9rm7-3qhh-h2mc |
| Aliases | CVE-2026-63126 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-190](https://cwe.mitre.org/data/definitions/190.html) |
| Published | 2026-09-17T14:52:52Z |
| Modified | 2026-09-17T14:52:52Z |
| Reviewed by GitHub | 2026-09-17T14:52:52Z |
| Published by NVD | 2026-09-16T19:17:24Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `com.squareup.wire:wire-runtime` | introduced 0, fixed 6.4.5 | \<= 6.4.4 |
| Maven | `com.squareup.wire:wire-runtime` | introduced 7.0.0-alpha01, fixed 7.0.0-alpha04 |  |

## Details

Wire's protobuf decoders did not consistently validate attacker-controlled length-delimited sizes against the current reader bounds before computing cursor, limit, or pointer positions.

In the Kotlin runtime, `ProtoAdapter.decode(ByteArray)` and `ProtoAdapter.decode(ByteString)` use the `ProtoReader32` fast path implemented by `ByteArrayProtoReader32`. In `ByteArrayProtoReader32.internalNextLengthDelimited()`, Wire read an untrusted varint length into an `Int` and rejected only negative values. A length such as `2147483647` is non-negative, so it passed that check, but `pos + length` overflowed the signed 32-bit cursor and produced a negative `limit`. The following `if (limit > pushedLimit)` guard did not catch this because the overflowed value was negative.

That invalid limit then reached string, bytes, skip, and scalar-reading paths as an invalid byte count or invalid range. Instead of failing as a checked decode error such as `IOException`, malformed input could throw unchecked runtime exceptions including `IllegalArgumentException` and `ArrayIndexOutOfBoundsException`. Applications commonly treat malformed protobuf input as an expected decode failure; unchecked runtime exceptions escaping that boundary can crash request handling or the process.

The original report is a sibling of the negative-length skipped-group bug fixed as CVE-2026-45799. It is not the same bug. The length in this advisory is positive, and the overflow occurs when setting a length-delimited message limit, not only when skipping a group.

While auditing for the same bug class, related boundary flaws were also found and fixed:

- Kotlin `ProtoReader` now validates logical message limits before varint, fixed32, fixed64, and skip operations. The originally reported byte-array overflow payload did not reproduce as the same signed overflow in `ProtoReader`, because that reader tracks positions as `Long`, but the streaming reader still needed consistent current-message-limit enforcement.
- Swift `ReadBuffer.readVarint()` read `pointer.pointee` before checking that one byte remained. A tag-only varint field could read past the end of the buffer.
- Swift `ReadBuffer.verifyAdditional(count:)` formed `pointer.advanced(by: count)` before proving the requested `count` fit within the remaining buffer, so pointer arithmetic ran before the bounds were established. (The distinct Swift negative-length `skipGroup()` crash is tracked separately as GHSA-86wm-r4c5-2rc9 / CVE-2026-61695; this advisory covers the positive/oversized-length boundary failures.)
- Swift nested-message decoding and packed-repeated decoding computed end pointers from untrusted lengths before validating that the bytes were present.
- Swift packed-repeated decoding reserved array capacity from an untrusted length before validating that the length existed in the current buffer.
- Swift size-delimited decoding converted an untrusted `UInt64` varint size to `Int` without exactness or availability checks. On platforms where the value is not representable, this could trap.

The fix enforces a single invariant across the hardened readers: every decoded or skipped byte count must be non-negative and no larger than the remaining bytes in the current logical message limit before any cursor, pointer, limit, allocation, or slice is advanced.

##### Impact

An attacker who can supply protobuf bytes to an application using affected Wire decoders can trigger a denial of service by causing decode to fail with unchecked runtime failures or traps rather than normal malformed-input decode errors.

Known impact:

- Availability impact only.
- No known confidentiality impact.
- No known integrity impact.
- No known code execution.

Attack requirements:

- The application decodes attacker-controlled protobuf bytes with Wire.
- No authentication is required if the decoding endpoint is reachable without authentication.
- A single short malformed protobuf payload is sufficient for the Kotlin byte-array fast path.

Most directly affected Kotlin entry points:

- `ProtoAdapter.decode(ByteArray)`
- `ProtoAdapter.decode(ByteString)`

Adjacent Kotlin path hardened by this fix:

- `ProtoAdapter.decode(BufferedSource)`
- direct use of `ProtoReader`

Affected Swift entry points:

- Swift `ProtoDecoder` and `ProtoReader` APIs when decoding attacker-controlled `Data` or buffers.

##### Proof of concept and regression payloads

These payloads are intentionally small and should be treated as malformed protobuf input. After the fix, they must fail with normal decode errors such as `IOException`, `EOFException`, or `ProtoDecoder.Error.unexpectedEndOfData`, not unchecked runtime exceptions, traps, out-of-bounds reads, or large allocations.

###### Kotlin byte-array known length-delimited field

Hex:

```text
0A FF FF FF FF 07
```

Meaning:

- `0A`: field 1, length-delimited
- `FF FF FF FF 07`: varint length `2147483647`

Pre-fix behavior observed through `Person.ADAPTER.decode(byteArray)`:

```text
java.lang.IllegalArgumentException: startIndex: 6 > endIndex: -2147483643
```

Expected fixed behavior:

```text
IOException / EOFException
```

###### Kotlin byte-array unknown length-delimited field

Hex:

```text
1A FF FF FF FF 07
```

Meaning:

- `1A`: field 3, length-delimited
- `FF FF FF FF 07`: varint length `2147483647`

Pre-fix behavior observed:

```text
ArrayIndexOutOfBoundsException
```

Expected fixed behavior:

```text
IOException / EOFException
```

###### Kotlin byte-array skipped group containing oversized positive length

Hex:

```text
0B 0A FF FF FF FF 07 0C
```

Meaning:

- `0B`: start group, field 1
- `0A`: nested field 1, length-delimited
- `FF FF FF FF 07`: varint length `2147483647`
- `0C`: end group, field 1

Expected fixed behavior:

```text
IOException / EOFException
```

###### Kotlin current-message-limit fixed32 boundary

Hex:

```text
02 0D 05 00 00 00
```

Meaning:

- `02`: outer length-delimited message length is 2 bytes
- `0D`: nested field 1, fixed32
- `05 00 00 00`: enough bytes remain in the underlying source, but not inside the current logical message limit

Expected fixed behavior:

```text
EOFException
```

This covers the invariant that scalar reads must not cross the current length-delimited message boundary even when the underlying source has more bytes available.

###### Swift tag-only varint value

Hex:

```text
08
```

Meaning:

- `08`: field 1, varint
- Missing varint value byte

Pre-fix risk:

- `ReadBuffer.readVarint()` could dereference `pointer.pointee` before verifying that a byte remained.

Expected fixed behavior:

```text
ProtoDecoder.Error.unexpectedEndOfData
```

###### Swift nested message with oversized positive length

Hex:

```text
12 FF FF FF FF 07
```

Meaning:

- `12`: field 2, length-delimited
- `FF FF FF FF 07`: varint length `2147483647`

Pre-fix risk:

- Nested message decoding computed an end pointer from an untrusted length before proving that the buffer contained that many bytes.

Expected fixed behavior:

```text
ProtoDecoder.Error.unexpectedEndOfData
```

###### Swift packed repeated field with oversized positive length

Hex:

```text
0A FF FF FF FF 07
```

Meaning:

- `0A`: field 1, length-delimited packed repeated field
- `FF FF FF FF 07`: varint length `2147483647`

Pre-fix risk:

- Packed repeated decoding could reserve capacity based on an untrusted length before proving the bytes were present.

Expected fixed behavior:

```text
ProtoDecoder.Error.unexpectedEndOfData
```

###### Swift size-delimited stream with unrepresentable size

Hex:

```text
FF FF FF FF FF FF FF FF FF 01
```

Meaning:

- Size-delimited message length varint `UInt64.max`

Pre-fix risk:

- `ProtoDecoder.decodeSizeDelimited(_:from:)` converted the untrusted `UInt64` to `Int` without exactness checking.

Expected fixed behavior:

```text
ProtoDecoder.Error.unexpectedEndOfData
```

##### Root cause

The vulnerable code mixed three operations that must remain separate:

1. Decode an untrusted protobuf length.
2. Validate that the length is non-negative and fits within the current logical message boundary.
3. Advance the cursor, pointer, limit, slice, or allocation based on that length.

In the vulnerable paths, step 3 happened before step 2 was complete. For Kotlin `ByteArrayProtoReader32`, this caused signed integer wraparound in `pos + length`. For Swift, related pointer and allocation operations could be performed before proving the requested bytes existed.

##### Fix

The fix centralizes checked cursor and pointer advancement.

Kotlin changes:

- `ByteArrayProtoReader32` now validates constructor invariants for `pos` and `limit`.
- `ByteArrayProtoReader32` now uses shared helpers to:
  - reject negative lengths,
  - compute checked limits,
  - compute remaining bytes in the current logical limit,
  - validate before `skip`,
  - validate before string and bytes reads,
  - validate before fixed32 and fixed64 reads.
- `ProtoReader` now mirrors the same logical-boundary model for:
  - length-delimited limit calculation,
  - skipped length-delimited fields,
  - varint reads,
  - fixed32 reads,
  - fixed64 reads,
  - current-message remaining-byte calculations.

Swift changes:

- `ReadBuffer` now computes checked end pointers only after confirming `count >= 0` and `count <= remaining`.
- `ReadBuffer.readVarint()` verifies one byte remains before each byte dereference.
- `ReadBuffer.readBuffer(count:)`, `readData(count:)`, `readFixed32()`, and `readFixed64()` compute the checked new pointer before reading and advancing.
- `ProtoReader.beginMessage()` validates nested message lengths before storing a message-end pointer.
- Packed repeated decoding validates the packed field length before preallocation and before constructing the loop boundary.
- `ProtoDecoder.decodeSizeDelimited(_:from:)` converts sizes with `Int(exactly:)` and verifies that the full message bytes exist before constructing a child buffer.

Fixed in PR #3635:

- https://github.com/square/wire/pull/3635
- Fix commit `25ebcabb9ab7f12d1d77af75ecbc51726fddc015`

##### Workarounds

The recommended remediation is to upgrade to a patched release.

Partial mitigations if an immediate upgrade is not possible:

- Reject or cap untrusted protobuf message sizes before passing bytes to Wire.
- Prefer decoding from a bounded source where possible rather than decoding unbounded attacker-controlled byte arrays.
- Treat unchecked runtime exceptions from protobuf decode as malformed-input failures at service trust boundaries so they cannot crash the process.
- For Swift, do not pass untrusted size-delimited streams or `Data` directly to affected decoders without an outer size cap and exception/error boundary.

These mitigations reduce exposure but do not fully fix the parser bugs.

##### Detection

A crash or error may contain one of the following symptoms when processing malformed protobuf bytes:

```text
IllegalArgumentException: startIndex: 6 > endIndex: -2147483643
ArrayIndexOutOfBoundsException
IndexOutOfBoundsException
unexpected unchecked RuntimeException during ProtoAdapter.decode(ByteArray)
Swift trap during Int conversion from an untrusted protobuf size
Swift unexpected pointer/buffer failure while reading malformed varints or length-delimited values
```

The absence of these exact messages does not prove safety. Any unchecked exception, trap, or process crash while decoding malformed length-delimited protobuf input should be investigated.

##### Verification

Regression tests added:

- `ProtoReader32Test.lengthDelimitedRejectsPositiveLengthOverflow`
- `ProtoReader32Test.fixed32CannotReadPastLengthDelimitedLimit`
- `ProtoReaderTest.fixed32CannotReadPastLengthDelimitedLimit`
- `ProtoReaderTests.testReadVarintRejectsMissingValue`
- `ProtoReaderTests.testNestedMessageRejectsOversizedLength`
- `ProtoReaderTests.testPackedRepeatedRejectsOversizedLengthBeforePreallocation`
- `ProtoDecoderTests.testDecodeSizeDelimitedRejectsUnrepresentableSize`

Focused verification command:

```bash
./gradlew :wire-runtime:jvmTest :wire-runtime-swift:test
```

Expected result:

```text
BUILD SUCCESSFUL
```

##### Relationship to related advisories

This is a distinct vulnerability from the negative-length issues. It is a
different bug class — a positive, non-negative length (for example
`2147483647`) that passes the existing `length < 0` check but still overflows
the signed 32-bit cursor or crosses the current message boundary — and it has
a separate fix (PR #3635, not the negative-length PRs).

- `CVE-2026-45799` / `GHSA-7xpr-hc2w-34m9` fixed the original Kotlin/JVM
  negative-length skipped-group crash (Wire `6.3.0`). The non-negative
  overflow described here was not covered by that check and remained
  exploitable through `6.4.4`.
- `GHSA-86wm-r4c5-2rc9` / `CVE-2026-61695` covers the Swift negative-length
  `skipGroup()` crash (PR #3616). The Swift hardening in this advisory
  (PR #3635) instead addresses positive/oversized-length overflow, buffer
  over-read, and unrepresentable-size conversions in the Swift readers.

## References

- WEB: <https://github.com/square/wire/security/advisories/GHSA-9rm7-3qhh-h2mc>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63126>
- WEB: <https://github.com/square/wire/pull/3635>
- WEB: <https://github.com/square/wire/commit/082d5d83cec57ef68f1dd7d3e3d1d641c1fb670f>
- WEB: <https://github.com/square/wire/commit/25ebcabb9ab7f12d1d77af75ecbc51726fddc015>
- PACKAGE: <https://github.com/square/wire>
- WEB: <https://github.com/square/wire/releases/tag/6.4.5>
- WEB: <https://github.com/square/wire/releases/tag/7.0.0-alpha04>
