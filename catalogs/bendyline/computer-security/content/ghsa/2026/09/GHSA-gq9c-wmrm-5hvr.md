---
id: "ghsa-gq9c-wmrm-5hvr"
title: "GHSA-gq9c-wmrm-5hvr: HAPI FHIR: SHCParser DEFLATE infinite loop causes denial of service"
aliases:
  - "GHSA-gq9c-wmrm-5hvr"
  - "CVE-2026-81876"
order: 79739082
ghsa:
  id: "GHSA-gq9c-wmrm-5hvr"
  severity: "HIGH"
  published: "2026-09-17T20:32:21Z"
  modified: "2026-09-17T20:32:21Z"
  ecosystems:
    - "Maven"
  packages:
    - "ca.uhn.hapi.fhir:org.hl7.fhir.r5"
    - "ca.uhn.hapi.fhir:org.hl7.fhir.validation"
    - "ca.uhn.hapi.fhir:org.hl7.fhir.validation.cli"
  cwes:
    - "CWE-20"
    - "CWE-400"
    - "CWE-835"
---

# GHSA-gq9c-wmrm-5hvr: HAPI FHIR: SHCParser DEFLATE infinite loop causes denial of service

| Field | Value |
| --- | --- |
| Advisory | GHSA-gq9c-wmrm-5hvr |
| Aliases | CVE-2026-81876 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html), [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-835](https://cwe.mitre.org/data/definitions/835.html) |
| Published | 2026-09-17T20:32:21Z |
| Modified | 2026-09-17T20:32:21Z |
| Reviewed by GitHub | 2026-09-17T20:32:21Z |
| Published by NVD | 2026-09-16T19:17:44Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `ca.uhn.hapi.fhir:org.hl7.fhir.r5` | introduced 0, fixed 6.9.12 | \<= 6.9.11 |
| Maven | `ca.uhn.hapi.fhir:org.hl7.fhir.validation` | introduced 0, fixed 6.9.12 | \<= 6.9.11 |
| Maven | `ca.uhn.hapi.fhir:org.hl7.fhir.validation.cli` | introduced 0, fixed 6.9.12 | \<= 6.9.11 |

## Details

##### Summary
A malformed Smart Health Card (SHC) JWT with `zip: "DEF"` and an empty or truncated DEFLATE payload causes `SHCParser.inflate()` to loop forever. This allows an attacker who can submit SHC content for validation to pin a JVM worker thread indefinitely, causing denial of service.

##### Details
The vulnerable code is in `org.hl7.fhir.r5/src/main/java/org/hl7/fhir/r5/elementmodel/SHCParser.java`.

`decodeJWT()` inflates the JWT payload when the header contains `"zip":"DEF"`:

```java
// SHCParser.java:300-302
if ("DEF".equals(res.header.asString("zip"))) {
  payloadJson = inflate(payloadJson);
}
```

`inflate()` loops only on `!inflater.finished()` and does not check `inflater.needsInput()`, `inflater.needsDictionary()`, or zero-progress output:

```java
// SHCParser.java:455-468
while (!inflater.finished()) {
  final int count = inflater.inflate(buffer);
  outputStream.write(buffer, 0, count);
}
```

For empty or truncated raw DEFLATE input, `Inflater.inflate()` returns `0`, `finished()` remains `false`, and `needsInput()` becomes `true`, producing an infinite tight loop. The same unsafe loop pattern also exists in `decompress()` at `SHCParser.java:410-423`.

The validator reaches this path during SHC validation and during file-format detection for SHC-looking input (`ResourceChecker.java:115-118`).

##### PoC
Compile the project, then run a minimal local harness that calls:

```java
SHCParser.inflate(new byte[0]);
```

This never returns. Local verification:

```bash
timeout 3s java -cp ... VerifyDoSFindings shcHang
echo $?
# 124 = timeout killed the hung process
```

A JWT PoC uses:

- header: Base64URL(`{"zip":"DEF"}`)
- payload: empty or truncated raw DEFLATE bytes
- signature: arbitrary

Submit the resulting token as SHC content, for example via a `.shc` file or content beginning with `shc:/` that reaches the validator's SHC detection path.

##### Impact
This is a denial-of-service vulnerability. A single malformed SHC validation request can consume a worker thread indefinitely. In services that validate uploaded SHC content, a small number of concurrent malformed requests can exhaust all validation workers.

##### Credits
- Thai Son Dinh from VinSOC Labs (R&D)

## References

- WEB: <https://github.com/hapifhir/org.hl7.fhir.core/security/advisories/GHSA-gq9c-wmrm-5hvr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-81876>
- WEB: <https://github.com/hapifhir/org.hl7.fhir.core/pull/2493>
- WEB: <https://github.com/hapifhir/org.hl7.fhir.core/commit/d804558bd77372b1629e55a5b901cad3f5134cdc>
- WEB: <https://github.com/hapifhir/org.hl7.fhir.core/commit/edd5d8c139e669e39270785f08be7b63aefef24c>
- PACKAGE: <https://github.com/hapifhir/org.hl7.fhir.core>
