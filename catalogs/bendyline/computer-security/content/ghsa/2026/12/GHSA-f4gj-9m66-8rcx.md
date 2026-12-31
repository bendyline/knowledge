---
id: "ghsa-f4gj-9m66-8rcx"
title: "GHSA-f4gj-9m66-8rcx: OpenAM has remote code execution via XACML policy import"
aliases:
  - "GHSA-f4gj-9m66-8rcx"
  - "CVE-2026-63468"
order: 79738777
ghsa:
  id: "GHSA-f4gj-9m66-8rcx"
  severity: "CRITICAL"
  published: "2026-12-22T19:38:36Z"
  modified: "2026-12-29T23:06:07Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.openidentityplatform.openam:openam-entitlements"
  cwes:
    - "CWE-470"
---

# GHSA-f4gj-9m66-8rcx: OpenAM has remote code execution via XACML policy import

| Field | Value |
| --- | --- |
| Advisory | GHSA-f4gj-9m66-8rcx |
| Aliases | CVE-2026-63468 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-470](https://cwe.mitre.org/data/definitions/470.html) |
| Published | 2026-12-22T19:38:36Z |
| Modified | 2026-12-29T23:06:07Z |
| Reviewed by GitHub | 2026-12-22T19:38:36Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.openidentityplatform.openam:openam-entitlements` | introduced 0, fixed 16.1.2 | \<= 16.1.1 |

## Details

#### Summary

The XACML policy import endpoint (`/xacml/policies`) instantiates arbitrary classes from attacker-controlled XACML XML. `XACMLPrivilegeUtils.createDefaultObject()` calls `Class.forName(className).newInstance()`, where `className` is taken from the `DataType` attribute of `<AttributeValue>` elements in the imported policy, with no allowlist. The `instanceof` type check runs only *after* instantiation, so the target class's static initializer and constructor already execute. Any class on the OpenAM classpath with a no-argument constructor can be instantiated, enabling **remote code execution**. A related sink in the resource-attribute path (`ResourceAttributeUtil`) is reachable from the same import.

#### Impact

- Remote code execution via arbitrary class instantiation (static initializers / constructors run regardless of the later type check).
- Exploitable by a realm administrator importing a crafted XACML policy — a privilege escalation to code execution on the OpenAM host.

#### Affected / Fix

- Affects OpenAM releases up to and including **16.1.1**.
- A fix is prepared: the class is loaded without initialization and rejected unless it implements the expected entitlement type before any instantiation, at both import sinks.

#### Mitigation (before upgrading)

- Restrict access to the XACML import endpoint (`/xacml/policies`) and grant realm-administration/policy-import privileges only to fully trusted operators.
- Restrict the endpoint at the reverse proxy / network layer where XACML import is not required.

#### Credit

Vulnerability independently discovered and responsibly disclosed by Zhixi "Jace" Sun (@manus-use).

## References

- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/security/advisories/GHSA-f4gj-9m66-8rcx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63468>
- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/commit/1f5a848402ed185ebc1614591ee69dcfdd2fd9cd>
- PACKAGE: <https://github.com/OpenIdentityPlatform/OpenAM>
