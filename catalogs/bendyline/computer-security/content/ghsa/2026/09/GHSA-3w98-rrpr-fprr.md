---
id: "ghsa-3w98-rrpr-fprr"
title: "GHSA-3w98-rrpr-fprr: HAPI FHIR: SHCParser unbounded DEFLATE decompression causes denial of service"
aliases:
  - "GHSA-3w98-rrpr-fprr"
  - "CVE-2026-81875"
order: 79739082
ghsa:
  id: "GHSA-3w98-rrpr-fprr"
  severity: "HIGH"
  published: "2026-09-17T20:32:16Z"
  modified: "2026-09-17T20:32:16Z"
  ecosystems:
    - "Maven"
  packages:
    - "ca.uhn.hapi.fhir:org.hl7.fhir.r5"
    - "ca.uhn.hapi.fhir:org.hl7.fhir.validation"
    - "ca.uhn.hapi.fhir:org.hl7.fhir.validation.cli"
  cwes:
    - "CWE-20"
    - "CWE-400"
    - "CWE-409"
---

# GHSA-3w98-rrpr-fprr: HAPI FHIR: SHCParser unbounded DEFLATE decompression causes denial of service

| Field | Value |
| --- | --- |
| Advisory | GHSA-3w98-rrpr-fprr |
| Aliases | CVE-2026-81875 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html), [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-409](https://cwe.mitre.org/data/definitions/409.html) |
| Published | 2026-09-17T20:32:16Z |
| Modified | 2026-09-17T20:32:16Z |
| Reviewed by GitHub | 2026-09-17T20:32:16Z |
| Published by NVD | 2026-09-16T19:17:44Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `ca.uhn.hapi.fhir:org.hl7.fhir.r5` | introduced 0, fixed 6.9.12 | \<= 6.9.11 |
| Maven | `ca.uhn.hapi.fhir:org.hl7.fhir.validation` | introduced 0, fixed 6.9.12 | \<= 6.9.11 |
| Maven | `ca.uhn.hapi.fhir:org.hl7.fhir.validation.cli` | introduced 0, last_affected 5.0.0 |  |

## Details

##### Summary
`SHCParser` inflates compressed Smart Health Card JWT payloads into memory without a decompressed-size limit. An attacker who can submit SHC content for validation can craft a small compressed JWT payload that expands to a very large byte array, causing memory exhaustion or severe garbage collection pressure.

##### Details
The vulnerable code is in `org.hl7.fhir.r5/src/main/java/org/hl7/fhir/r5/elementmodel/SHCParser.java`.

`decodeJWT()` checks `MAX_ALLOWED_SHC_LENGTH`, but this only logs an error and parsing continues:

```java
// SHCParser.java:282-284
if (jwt.length() > MAX_ALLOWED_SHC_LENGTH) {
  logError(...);
}
```

If the header contains `"zip":"DEF"`, the payload is inflated before JSON parsing:

```java
// SHCParser.java:300-304
if ("DEF".equals(res.header.asString("zip"))) {
  payloadJson = inflate(payloadJson);
}
res.payload = JsonParser.parseObject(FileUtilities.bytesToString(payloadJson), true);
```

`inflate()` accumulates all decompressed output in a `ByteArrayOutputStream` and has no maximum output size:

```java
// SHCParser.java:455-468
while (!inflater.finished()) {
  final int count = inflater.inflate(buffer);
  outputStream.write(buffer, 0, count);
}
return outputStream.toByteArray();
```

The same unbounded decompression pattern exists in `decompress()` at `SHCParser.java:410-423`.

##### PoC
Create a highly compressible SHC-shaped JSON payload, compress it with raw DEFLATE (`new Deflater(9, true)`), Base64URL-encode it as the JWT payload, and set the JWT header to `{"zip":"DEF"}`.

Local verification measured the following expansion through `SHCParser.inflate()`:

```text
plain=1000066 compressed=1052 inflated=1000066 ratio=950
plain=16000066 compressed=15626 inflated=16000066 ratio=1023
```

A small compressed payload can therefore allocate many megabytes of heap. Larger payloads can trigger `OutOfMemoryError` or process instability.

##### Impact
This is a denial-of-service vulnerability. Any validator service or application that accepts attacker-supplied SHC content can be forced to allocate excessive heap memory. Impact ranges from request failure and severe GC pressure to process termination.

##### Credits
- Thai Son Dinh from VinSOC Labs (R&D)

## References

- WEB: <https://github.com/hapifhir/org.hl7.fhir.core/security/advisories/GHSA-3w98-rrpr-fprr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-81875>
- WEB: <https://github.com/hapifhir/org.hl7.fhir.core/pull/2493>
- WEB: <https://github.com/hapifhir/org.hl7.fhir.core/commit/fbb94216e0ad21ded75be77e5e20242ba194e83f>
- PACKAGE: <https://github.com/hapifhir/org.hl7.fhir.core>
- WEB: <https://github.com/hapifhir/org.hl7.fhir.core/releases/tag/6.9.11>
- WEB: <https://github.com/hapifhir/org.hl7.fhir.core/releases/tag/6.9.12>
