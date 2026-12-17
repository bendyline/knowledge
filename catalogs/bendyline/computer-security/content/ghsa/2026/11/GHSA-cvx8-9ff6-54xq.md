---
id: "ghsa-cvx8-9ff6-54xq"
title: "GHSA-cvx8-9ff6-54xq: PGPainless: Unbounded Compressed Packet Descent in inline-detach and MessageInspector leads to Denial of Service (DoS)"
aliases:
  - "GHSA-cvx8-9ff6-54xq"
  - "CVE-2026-76088"
order: 79738880
ghsa:
  id: "GHSA-cvx8-9ff6-54xq"
  severity: "HIGH"
  published: "2026-11-19T00:53:49Z"
  modified: "2026-11-19T00:53:49Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.pgpainless:pgpainless-core"
  cwes:
    - "CWE-400"
---

# GHSA-cvx8-9ff6-54xq: PGPainless: Unbounded Compressed Packet Descent in inline-detach and MessageInspector leads to Denial of Service (DoS)

| Field | Value |
| --- | --- |
| Advisory | GHSA-cvx8-9ff6-54xq |
| Aliases | CVE-2026-76088 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-11-19T00:53:49Z |
| Modified | 2026-11-19T00:53:49Z |
| Reviewed by GitHub | 2026-11-19T00:53:49Z |
| Published by NVD | 2026-11-18T21:18:02Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.pgpainless:pgpainless-core` | introduced 0, fixed 1.7.8 |  |
| Maven | `org.pgpainless:pgpainless-core` | introduced 2.0.0, fixed 2.0.4 |  |

## Details

##### Summary
An architectural security boundary bypass in inline-detach and MessageInspector allows remote, unauthenticated attackers to force unbounded recursive decompression routines. By supplying a specially crafted OpenPGP message containing deeply nested compressed packet structures, an attacker can completely bypass the library's built-in DoS protections (MAX_LAYER_DEPTH = 16), leading to resource exhaustion, thread blocking, and potential Out-of-Memory (OOM) application crashes.

##### Details
The pg-painless core processing pipeline implements a defensive threshold constraint to prevent decompression bomb sequences (Zip Bombs) and arbitrary resource consumption:

    Enforcement Location: pgpainless-main/pgpainless-core/src/main/kotlin/org/pgpainless/decryption_verification/MessageMetadata.kt

    Threshold Constant: MAX_LAYER_DEPTH = 16

However, a code architecture review revealed two specific packet-walking implementations that unpack and step through PGPCompressedData packets manually, entirely failing to track or increment a layer depth index counter against the static compliance limits:

    In InlineDetachImpl.kt (Line ~78-93): The logic loops over data packets via compressedData.dataStream. Because it processes the incoming data block-by-block without leveraging or passing constraints down to the guarded OpenPgpMessageInputStream tracking mechanism, it accepts infinite nesting.

    In MessageInspector.kt (Line ~95): The inspector utility descends recursively down nested compressed packet layouts to ascertain inner content classification markers (e.g., determining encryption states) without referencing or respecting maximum layer depth boundaries.

##### PoC
The vulnerability can be verified by constructing an inline-signed binary message wrapped recursively inside multiple layers of compression packets:

    Generate a standard, valid OpenPGP public/private keypair.

    Sign a plaintext document sample utilizing binary inline-signing configurations (.noArmor()).

    Programmatically loop 64 times over the output payload. In each iteration, encapsulate the previous binary output into a new PGPCompressedDataGenerator context configured with CompressionAlgorithmTags.ZIP.

    Pass the final 64-layer nested byte array stream directly to the SOP interface via sop.inlineDetach().message(nestedBytes).toByteArrayAndResult().

Observed Result: The library completely parses the highly nested structures, returning a successful outcome without raising any execution constraints. The code fails to throw the expected SOPGPException.BadData, proving that the 16-layer boundary constraint was completely bypassed during the streaming packet loop.

##### Impact

Who is impacted: Any downstream application, gateway, or mail client (such as FlowCrypt or any framework integrating the library's SOP wrapper interface/MessageInspector modules) that handles untrusted, incoming external user files or signed attachment streams. An attacker can use this behavior to systematically freeze application threads, exhaust target heap allocation metrics, and disrupt backend infrastructure services.

## References

- WEB: <https://github.com/pgpainless/pgpainless/security/advisories/GHSA-cvx8-9ff6-54xq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-76088>
- WEB: <https://github.com/pgpainless/pgpainless/commit/7662f084595945f1000f3f2e1bc4e15302194dec>
- WEB: <https://github.com/pgpainless/pgpainless/commit/94572773f62e313ae905c48314de44efcf82420e>
- PACKAGE: <https://github.com/pgpainless/pgpainless>
- WEB: <https://github.com/pgpainless/pgpainless/releases/tag/1.7.8>
- WEB: <https://github.com/pgpainless/pgpainless/releases/tag/2.0.4>
