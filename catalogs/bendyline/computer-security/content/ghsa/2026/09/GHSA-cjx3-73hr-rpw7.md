---
id: "ghsa-cjx3-73hr-rpw7"
title: "GHSA-cjx3-73hr-rpw7: http4s-scala-xml has an XML External Entity (XXE) processing issue"
aliases:
  - "GHSA-cjx3-73hr-rpw7"
  - "CVE-2026-61741"
order: 79739075
ghsa:
  id: "GHSA-cjx3-73hr-rpw7"
  severity: "CRITICAL"
  published: "2026-09-24T19:35:16Z"
  modified: "2026-09-24T19:35:16Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.http4s:http4s-scala-xml_2.12"
    - "org.http4s:http4s-scala-xml_2.13"
    - "org.http4s:http4s-scala-xml_3"
  cwes:
    - "CWE-611"
---

# GHSA-cjx3-73hr-rpw7: http4s-scala-xml has an XML External Entity (XXE) processing issue

| Field | Value |
| --- | --- |
| Advisory | GHSA-cjx3-73hr-rpw7 |
| Aliases | CVE-2026-61741 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:N/A:L` |
| Weaknesses | [CWE-611](https://cwe.mitre.org/data/definitions/611.html) |
| Published | 2026-09-24T19:35:16Z |
| Modified | 2026-09-24T19:35:16Z |
| Reviewed by GitHub | 2026-09-24T19:35:16Z |
| Published by NVD | 2026-09-24T18:17:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.http4s:http4s-scala-xml_2.12` | introduced 0, fixed 0.24.1 | \<= 0.24.0 |
| Maven | `org.http4s:http4s-scala-xml_2.13` | introduced 0, fixed 0.24.1 | \<= 0.24.0 |
| Maven | `org.http4s:http4s-scala-xml_2.13` | introduced 1.0.0-M1, fixed 1.0.0-M39 | \<= 1.0.0-M38.1 |
| Maven | `org.http4s:http4s-scala-xml_3` | introduced 0, fixed 0.24.1 | \<= 0.24.0 |
| Maven | `org.http4s:http4s-scala-xml_3` | introduced 1.0.0-M1, fixed 1.0.0-M39 | \<= 1.0.0-M38.1 |

## Details

http4s-scala-xml provides `EntityDecoder[F, scala.xml.Elem]` instances that parse XML message bodies. These decoders used a `javax.xml.parsers.SAXParserFactory` obtained from `SAXParserFactory.newInstance` without any security configuration.  With the JDK's default settings, the parser resolves DOCTYPE declarations, external general and parameter entities, and external DTDs.

An application that uses these decoders to parse untrusted XML is vulnerable to XML External Entity (XXE) attacks.  An attacker can craft a request that:

- discloses local files readable by the service process,
- performs server-side request forgery (SSRF) against internal network resources, and/or
- causes denial of service through entity expansion.

##### Impact

Any service that derives an XML `EntityDecoder` from this library and parses attacker-controlled input is affected.

##### Patches

The default SAXParserFactory is now hardened: 
- secure processing is enabled
- `DOCTYPE` declarations are disallowed
- external general/parameter entities and external DTD loading are disabled
- DTD URIs are not resolved
- XInclude is disabled.

These defaults match `scala.xml.XMLLoader`'s defaults since 2.0.0.

##### Workarounds

Before upgrading, override `ElemInstances#saxFactory` with a hardened factory.

```scala
  val secured = new ElemInstances {
    override protected val saxFactory = {
      val f = javax.xml.parsers.SAXParserFactory.newInstance
      f.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true)
      // etc.
      f
    }
  }
  import secured._
```

## References

- WEB: <https://github.com/http4s/http4s-scala-xml/security/advisories/GHSA-cjx3-73hr-rpw7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-61741>
- WEB: <https://github.com/http4s/http4s-scala-xml/commit/326f965a2c45fc2ddbc22545dcf551b0f719f4c8>
- PACKAGE: <https://github.com/http4s/http4s-scala-xml>
- WEB: <https://github.com/http4s/http4s-scala-xml/releases/tag/v0.24.1>
- WEB: <https://github.com/http4s/http4s-scala-xml/releases/tag/v1.0.0-M39>
