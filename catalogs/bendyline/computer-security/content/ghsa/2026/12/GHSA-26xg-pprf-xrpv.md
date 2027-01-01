---
id: "ghsa-26xg-pprf-xrpv"
title: "GHSA-26xg-pprf-xrpv: zeep: XML Signature Wrapping in WS-Security signature verification"
aliases:
  - "GHSA-26xg-pprf-xrpv"
  - "CVE-2026-150361"
order: 79738777
ghsa:
  id: "GHSA-26xg-pprf-xrpv"
  severity: "HIGH"
  published: "2026-12-22T19:48:55Z"
  modified: "2026-12-22T19:48:56Z"
  ecosystems:
    - "PyPI"
  packages:
    - "zeep"
  cwes:
    - "CWE-347"
---

# GHSA-26xg-pprf-xrpv: zeep: XML Signature Wrapping in WS-Security signature verification

| Field | Value |
| --- | --- |
| Advisory | GHSA-26xg-pprf-xrpv |
| Aliases | CVE-2026-150361 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-347](https://cwe.mitre.org/data/definitions/347.html) |
| Published | 2026-12-22T19:48:55Z |
| Modified | 2026-12-22T19:48:56Z |
| Reviewed by GitHub | 2026-12-22T19:48:55Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | zeep | introduced 0.26.0, fixed 5.0.0 |  |

## Details

##### Summary

zeep's WS-Security signature verification (`zeep.wsse.signature.Signature`,
`MemorySignature`, `BinarySignature` and `verify_envelope()`) is vulnerable to
XML Signature Wrapping (XSW). Verification checked that the signature was
cryptographically valid for the elements it referenced, but not that those
elements were the ones the application processes. An attacker holding any
message signed by the trusted party can make zeep accept a message with an
arbitrary, unsigned SOAP Body.

##### Details

For every `ds:Reference` in the signature, zeep looked up the first element
anywhere in the document with a matching `wsu:Id` and let xmlsec verify the
digest over it. It never checked that the SOAP Body (the direct child of the
Envelope) was among the signed elements, nor that the referenced `wsu:Id` was
unique. An attacker can move the original, signed Body into another part of the
envelope (e.g. a bogus header element) and insert their own Body:

    <Envelope>
      <Header>
        <Security><Signature>... <Reference URI="#id-BODY"/> ...</Signature></Security>
        <bogus>
          <Body wsu:Id="id-BODY"><value>Alice</value></Body>  <!-- signed, ignored -->
        </bogus>
      </Header>
      <Body><value>Charlie</value></Body>                     <!-- processed, unsigned -->
    </Envelope>

This message passes `verify_envelope()`. The signed element does not have to
come from the same message: any message signed with the same key will do.

##### Proof of concept

1. Sign a SOAP envelope with `zeep.wsse.signature.sign_envelope()`. The
   signature references the Body via its `wsu:Id`.
2. Move the signed Body, unchanged and with its `wsu:Id`, into a new element
   inside the SOAP Header.
3. Add a new, unsigned `soap:Body` with different content as a direct child of
   the Envelope.
4. Call `zeep.wsse.signature.verify_envelope()` on the modified envelope.

On zeep < 5.0.0 step 4 succeeds, even though the Body the application processes
was never signed. On zeep 5.0.0 it raises `SignatureVerificationFailed`.

A regression test reproducing this is included in the fix:
`tests/test_wsse_signature.py::test_verify_rejects_signature_wrapping`.

##### Impact

Applications that rely on zeep to verify WS-Security signatures on incoming
SOAP messages or responses can be made to accept forged message content as
authentic. This is exploitable by anyone who can obtain a single message signed
by the trusted party (for example another recipient of messages from the same
signer) and can deliver a message to the application, or intercept its traffic.
Users who do not use signature verification are not affected.

## References

- WEB: <https://github.com/mvantellingen/python-zeep/security/advisories/GHSA-26xg-pprf-xrpv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-150361>
- WEB: <https://github.com/mvantellingen/python-zeep/commit/c0b66a4aea65f1dfe6c6bb223bcbda21a8380994>
- PACKAGE: <https://github.com/mvantellingen/python-zeep>
- WEB: <https://github.com/mvantellingen/python-zeep/blob/4.3.3/src/zeep/wsse/signature.py#L305-L335>
- WEB: <https://github.com/mvantellingen/python-zeep/releases/tag/5.0.0>
- WEB: <https://www.vulncheck.com/advisories/zeep-from-0.26.0-before-5.0.0-xml-signature-wrapping-via-ws-security-verification>
