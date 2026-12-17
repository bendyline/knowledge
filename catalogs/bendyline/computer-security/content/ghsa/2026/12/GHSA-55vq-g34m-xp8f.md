---
id: "ghsa-55vq-g34m-xp8f"
title: "GHSA-55vq-g34m-xp8f: imgproxy: custom BMP loader heap buffer overflow causes remote process crash"
aliases:
  - "GHSA-55vq-g34m-xp8f"
  - "CVE-2026-115581"
order: 79738790
ghsa:
  id: "GHSA-55vq-g34m-xp8f"
  severity: "HIGH"
  published: "2026-12-09T22:06:33Z"
  modified: "2026-12-09T22:06:34Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/imgproxy/imgproxy/v4"
  cwes:
    - "CWE-122"
    - "CWE-787"
---

# GHSA-55vq-g34m-xp8f: imgproxy: custom BMP loader heap buffer overflow causes remote process crash

| Field | Value |
| --- | --- |
| Advisory | GHSA-55vq-g34m-xp8f |
| Aliases | CVE-2026-115581 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-122](https://cwe.mitre.org/data/definitions/122.html), [CWE-787](https://cwe.mitre.org/data/definitions/787.html) |
| Published | 2026-12-09T22:06:33Z |
| Modified | 2026-12-09T22:06:34Z |
| Reviewed by GitHub | 2026-12-09T22:06:33Z |
| Published by NVD | 2026-12-08T19:17:50Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/imgproxy/imgproxy/v4 | introduced 4.0.0, fixed 4.0.12 | \<= 4.0.11 |

## Details

The decoder accepts arbitrary BMP bit depths for uncompressed `BI_RGB` input, routes every value greater than or equal to 24 through its 24/32-bit row generator, allocates a row buffer sized for at most four bytes per pixel, and then reads a row sized from the attacker-controlled bit depth. The inconsistent allocation and read invariants allow source-image bytes to be written beyond the native heap allocation.

There is a memory-safety defect by compiling the exact v4.0.11 loader with AddressSanitizer. At width 512, a valid 32-bpp BMP uses a 2,052-byte row buffer, reads 2,048 bytes, and completes normally. A matched 40-bpp input retains the same 2,052-byte allocation but performs a 2,560-byte write. ASan reports a 508-byte heap-buffer-overflow at the first byte after the allocation.

The terminal availability impact was reproduced using the immutable official v4.0.11 container image and its documented HTTP processing route. One request for a crafted 65535-bpp BMP caused a fatal `SIGSEGV` in `runtime.memmove`, with the stack continuing through `AsyncBuffer.ReadAt` and `vips.imgproxyReaderRead`. The entire imgproxy process exited with status 2; both `/health` and processing of a safe image became unavailable. Restarting the same container restored normal processing. No live or third-party system was tested.

The overwrite bytes and length are attacker controlled. Two bounded, non-weaponized canonical-marker experiments against the unmodified official image did not demonstrate attacker control of a crash program counter or reliable code execution, so I do not claim RCE. The confirmed impact is an unauthenticated remote process crash and complete loss of service until restart.

#### Vulnerability Details

##### Remote source-to-sink path

The exact v4.0.11 source establishes the following path:

1. [`vips/bmpload.c`](https://github.com/imgproxy/imgproxy/blob/e23fa8b71ad208c1c2ab938e2249fc55241dd61d/vips/bmpload.c#L175-L245)
   reads the 16-bit `bpp` field from the attacker-controlled DIB header and
   derives `bytes_per_pixel` from it:

   ```c
   int bytes_per_pixel = bpp >= 8 ? bpp / 8 : 1;
   ```

   Although the surrounding comment describes a restricted set of supported
   depths, the parser rejects an invalid `planes` value but does not reject an
   unsupported `bpp` value for `BI_RGB`.
2. The loader implements explicit handlers for the supported 1/2/4/8-bit,
   16-bit, and 24/32-bit cases. However, its dispatch condition sends every
   value `bpp >= 24` to the 24/32-bit generator rather than accepting only 24
   and 32.
3. [`vips/bmpload.c`](https://github.com/imgproxy/imgproxy/blob/e23fa8b71ad208c1c2ab938e2249fc55241dd61d/vips/bmpload.c#L650-L700)
   allocates a row buffer using a four-byte-per-pixel ceiling:

   ```c
   int row_buffer_length = (bmp->width * 4) + 4;
   bmp->row_buffer = VIPS_ARRAY(load, row_buffer_length, VipsPel);
   ```
4. The 24/32-bit row generator independently recalculates how much data to read
   using the unvalidated bit depth:

   ```c
   int row_size = (bmp->bytes_per_pixel * r->width + 3) & (~3);
   vips_foreign_load_read_full(bmp->source, src, row_size);
   ```

   The generator has no destination-capacity parameter and does not compare
   `row_size` with the allocation.
5. [`vips/vips.c`](https://github.com/imgproxy/imgproxy/blob/e23fa8b71ad208c1c2ab938e2249fc55241dd61d/vips/vips.c#L1361-L1373)
   forwards the full requested length to `vips_source_read`. The imgproxy
   source bridge then exposes the C destination as a Go slice of the requested
   size in
   [`vips/source.go`](https://github.com/imgproxy/imgproxy/blob/e23fa8b71ad208c1c2ab938e2249fc55241dd61d/vips/source.go#L53-L68):

   ```go
   buf := unsafe.Slice((*byte)(pointer), size)
   n, err := r.Read(buf)
   ```

   Since `size` is the oversized row length rather than the actual C allocation
   length, the Go/C boundary does not restore a bounds check. The asynchronous
   source reader copies attacker-supplied bytes into memory beyond the row
   buffer.

#### Impact

The confirmed impact is complete service loss for the affected process. The
request does not merely return a decoder error or terminate a disposable child
process: imgproxy itself exits. A process supervisor or orchestrator may restart
it, but repeated requests can repeatedly force restarts, interrupt concurrent
processing, and consume capacity. In a single-instance deployment, the service
remains unavailable until it is restarted. The PoC verifies process state and
post-trigger health rather than inferring denial of service from a connection
reset alone.

##### Code-execution boundary

The primitive is stronger than a read-only out-of-bounds access: the decoder
writes an attacker-selected sequence and attacker-influenced length beyond a
native heap allocation. Whether that primitive can be converted into reliable
code execution is not established here.

Two bounded, non-weaponized control-flow experiments were performed against the
unmodified official v4.0.11 image. The first used deterministic, canonical,
unmapped marker qwords in three isolated large-overwrite cases (256, 1024, and
65535 bpp; one malformed request per fresh container). The observed failures
were allocator corruption or faults in `runtime.memmove`; no crash program
counter or reported fault address matched an injected marker.

The final experiment used a matched 40-bpp input whose declared row length was
2,560 bytes but whose actual pixel payload was bounded to 2,048, 2,112, 2,176,
or 2,304 bytes. The 2,048-byte no-overflow negative control returned HTTP 500,
left the process running, and allowed a subsequent safe request to succeed.
The 2,112-, 2,176-, and 2,304-byte cases represented 60, 124, and 252 logical
out-of-bounds bytes; each caused a remote disconnect, SIGSEGV, and whole-process
exit with status 2. None of the crash program counters matched an injected
canonical marker, and no marker-derived data-pointer influence was reproduced.

Shellcode or ROP were not used nor was container escape attempted. These
results strengthen the confirmed process-crash impact but do not demonstrate
control-flow influence or reliable code execution. Consequently, RCE is not
claimed and the report and proposed score use only the confirmed availability
consequence. A concise record of both experiments is included as
`poc/rce-boundary-results.txt`; these exploratory experiments are separate from
the disclosure PoC executed by `poc/run.sh`.

#### Proof of Concept

The attached `poc/` directory is self-contained except for downloading pinned
images and the exact source archive. It uses only relative host paths and a
disposable Docker network.

##### Attachment
[imgproxy-bmp-bpp-heap-buffer-overflow-disclosure.zip](https://github.com/user-attachments/files/30301689/imgproxy-bmp-bpp-heap-buffer-overflow-disclosure.zip)

##### Run

From the attached `poc` directory:

```bash
bash run.sh |& tee observed-output.txt
```

The script performs these checks in order:

1. Generate matched one-row BMP fixtures with runtime-random pixel bytes.
2. Fetch and SHA-256 verify the exact v4.0.11 source archive and
   `vips/bmpload.c`, then compile the custom loader with ASan and UBSan against
   the pinned release build-base image.
3. Decode a valid 32-bpp control and require clean completion.
4. Decode the matched 40-bpp input and require the exact ASan heap-overflow
   evidence: a 2,560-byte write after a 2,052-byte region.
5. Start the immutable official v4.0.11 image and prove safe processing works.
6. Send exactly one HTTP request for the 65535-bpp fixture.
7. Require a fatal signal, nonzero process exit, unavailable health and safe
   processing, and the expected source-bridge stack.
8. Restart the same container and require successful safe processing.
9. Print `VULNERABILITY_REPRODUCED=true` only if all controls and impact checks
   pass.

The successful run produced the following decisive evidence:

```text
DRIVER_BPP=32
DRIVER_ROW_BUFFER_BYTES=2052
DRIVER_ROW_READ_BYTES=2048
DRIVER_EXPECTED_OVERFLOW_BYTES=0
DRIVER_COMPLETED=true

DRIVER_BPP=40
DRIVER_ROW_BUFFER_BYTES=2052
DRIVER_ROW_READ_BYTES=2560
DRIVER_EXPECTED_OVERFLOW_BYTES=508
ERROR: AddressSanitizer: heap-buffer-overflow
WRITE of size 2560
... is located 0 bytes to the right of 2052-byte region

REMOTE_CRASH_REQUEST_COUNT=1
OFFICIAL_PROCESS_STATE_AFTER_REQUEST=exited
OFFICIAL_PROCESS_EXIT_CODE=2
CRASH_SIGSEGV_LOGGED=true
CRASH_RUNTIME_MEMMOVE_STACK=true
CRASH_ASYNCBUFFER_STACK=true
CRASH_IMGPROXY_READER_STACK=true
POST_CRASH_HEALTH_UNAVAILABLE=true
POST_CRASH_SAFE_UNAVAILABLE=true
RESTART_RECOVERY_CONFIRMED=true
REMOTE_PROCESS_CRASH_REPRODUCED=true
VULNERABILITY_REPRODUCED=true
```

`poc/representative-output.txt` contains a longer representative excerpt. Full
run-specific logs are retained under `poc/shared/` until cleanup or the next
run. The exit trap removes containers, networks, and volumes even when a check
fails.

#### Remediation

The parser should apply an exact allowlist immediately after reading the DIB
header and before calculating `bytes_per_pixel`, selecting a generator, or
reading pixel data. Based on the handlers present in v4.0.11, the supported set
is `{1, 2, 4, 8, 16, 24, 32}`. All other values should produce a controlled
loader error, including for `BI_RGB`.

## References

- WEB: <https://github.com/imgproxy/imgproxy/security/advisories/GHSA-55vq-g34m-xp8f>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-115581>
- WEB: <https://github.com/imgproxy/imgproxy/pull/1695>
- WEB: <https://github.com/imgproxy/imgproxy/commit/60d367c8deb20aa514afeb8f7b21cef7e53085ed>
- PACKAGE: <https://github.com/imgproxy/imgproxy>
- WEB: <https://github.com/imgproxy/imgproxy/releases/tag/v4.0.12>
