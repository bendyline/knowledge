---
id: "ghsa-7grg-jcf7-rpmx"
title: "GHSA-7grg-jcf7-rpmx: AsyncHttpClient's unbounded HTTP/1.1 response decompression enables a decompression-bomb denial of service"
aliases:
  - "GHSA-7grg-jcf7-rpmx"
  - "CVE-2026-85721"
order: 79739082
ghsa:
  id: "GHSA-7grg-jcf7-rpmx"
  severity: "HIGH"
  published: "2026-09-17T17:18:56Z"
  modified: "2026-09-17T17:18:56Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.asynchttpclient:async-http-client"
  cwes:
    - "CWE-400"
    - "CWE-409"
---

# GHSA-7grg-jcf7-rpmx: AsyncHttpClient's unbounded HTTP/1.1 response decompression enables a decompression-bomb denial of service

| Field | Value |
| --- | --- |
| Advisory | GHSA-7grg-jcf7-rpmx |
| Aliases | CVE-2026-85721 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-409](https://cwe.mitre.org/data/definitions/409.html) |
| Published | 2026-09-17T17:18:56Z |
| Modified | 2026-09-17T17:18:56Z |
| Reviewed by GitHub | 2026-09-17T17:18:56Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.asynchttpclient:async-http-client` | introduced 3.0.0, fixed 3.0.12 | \<= 3.0.11 |
| Maven | `org.asynchttpclient:async-http-client` | introduced 2.0.0, fixed 2.16.1 | \<= 2.16.0 |

## Details

##### Impact
With automatic response decompression enabled (the default), the HTTP/1.1 path decompresses response bodies with no limit on the total output size. A hostile or compromised server, or an attacker who can change a response in transit, can send a small compressed body that inflates without bound in memory, exhausting the client's heap and causing an OutOfMemoryError. gzip, deflate and snappy are always available as vectors; brotli and zstd apply only when those optional codecs are on the classpath.

##### Affected versions
* 3.x: up to and including 3.0.11
* 2.x: up to and including 2.16.0

The HTTP/2 path carries its own limit from 3.0.11 onward. On 3.0.8, 3.0.9 and 3.0.10 the HTTP/2 decompressor is also unbounded, so on those versions switching to HTTP/2 is not a mitigation.

##### Patches
Fixed in 3.0.12 on the 3.x line and in 2.16.1 on the 2.x line. The fix counts the decompressed bytes produced for each response and fails the response once the configured maximum is exceeded, so the limit applies to the whole body rather than to any single chunk.

##### Workarounds
On 3.x, disable automatic decompression (setEnableAutomaticDecompression(false)) and decompress manually with your own size limit. The 2.x line has no such setting; the decompressor is installed unconditionally, so the only option there is to remove the inflater handler through httpAdditionalChannelInitializer. On either line, running the client behind a proxy that caps response sizes also works.

##### Details
ChannelManager.newHttpContentDecompressor() created Netty's HttpContentDecompressor without any bound, and Netty's own maxAllocation parameter limits a single decode step rather than the accumulated size of a response, so it cannot bound a decompression bomb delivered as many small chunks. The fix tracks the accumulated decompressed size per response instead.

Note that 3.0.12 is itself affected by a separate issue, GHSA-rqf5-2wxv-rjf4, where a Digest challenge the client cannot read downgrades to Basic and sends the password in cleartext. Upgrade to 3.0.13 to pick up both fixes.

## References

- WEB: <https://github.com/AsyncHttpClient/async-http-client/security/advisories/GHSA-7grg-jcf7-rpmx>
- WEB: <https://github.com/AsyncHttpClient/async-http-client/commit/5ee2841cbf268bba4a200578be3938ccfc6cc6d6>
- WEB: <https://github.com/AsyncHttpClient/async-http-client/commit/663a1a91757904b22cfe37e2e6049f1f8ea6ae59>
- WEB: <https://github.com/AsyncHttpClient/async-http-client/commit/e1871a19972fb496be1b8ac6be11d79e22ff2162>
- WEB: <https://github.com/AsyncHttpClient/async-http-client/commit/e9f2f7423e0f6503f529656f2955a1317e56ba14>
- PACKAGE: <https://github.com/AsyncHttpClient/async-http-client>
