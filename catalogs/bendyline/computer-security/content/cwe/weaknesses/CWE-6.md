---
id: "cwe-6"
title: "CWE-6: J2EE Misconfiguration: Insufficient Session-ID Length"
aliases:
  - "CWE-6"
cwe:
  id: 6
  kind: "weakness"
  abstraction: "Variant"
  status: "Incomplete"
---

# CWE-6: J2EE Misconfiguration: Insufficient Session-ID Length

The J2EE application is configured to use an insufficient session ID length.

| Field | Value |
| --- | --- |
| CWE | CWE-6 |
| Kind | Weakness |
| Abstraction | Variant |
| Structure | Simple |
| Status | Incomplete |
| Catalog | CWE 5.1 (2026-12-16) |

## Related Weaknesses

- ChildOf [CWE-334](CWE-334.md) (View ID 1000, Ordinal Primary)

## Weakness Ordinalities

- **Weakness Ordinality**: - **Ordinality**: Primary

## Applicable Platforms

- **Language**: Name: Java; Prevalence: Undetermined
- **Technology**: Class: Web Based; Prevalence: Undetermined
- **Technology**: Name: Web Server; Prevalence: Undetermined

## Background Details

- **Background Detail**:

  Session ID's can be used to identify communicating parties in a web environment.

  The expected number of seconds required to guess a valid session identifier is given by the equation: (2^B+1)/(2\*A\*S) Where:

  - B is the number of bits of entropy in the session identifier.
  - A is the number of guesses an attacker can try each second.
  - S is the number of valid session identifiers that are valid and available to be guessed at any given time.

  The number of bits of entropy in the session identifier is always less than the total number of bits in the session identifier. For example, if session identifiers were provided in ascending order, there would be close to zero bits of entropy in the session identifier no matter the identifier's length. Assuming that the session identifiers are being generated using a good source of random numbers, we will estimate the number of bits of entropy in a session identifier to be half the total number of bits in the session identifier. For realistic identifier lengths this is possible, though perhaps optimistic.

## Modes of Introduction

### Introduction 1

**Phase**: Architecture and Design

**Note**: COMMISSION: This weakness refers to an incorrect design related to an architectural security tactic.

### Introduction 2

**Phase**: Implementation

## Common Consequences

### Consequence 1

**Scope**: Access Control

**Impact**: Gain Privileges or Assume Identity

**Note**: A short session identifier leaves the application open to brute-force session guessing attacks. If an attacker can guess an authenticated user's session identifier, they can take over the user's session (called session hijacking).

## Detection Methods

### Detection Method 1 (DM-14)

Detection Method ID: DM-14

**Method**: Automated Static Analysis

Automated static analysis, commonly referred to as Static Application Security Testing (SAST), can find some instances of this weakness by analyzing source code (or binary/compiled code) without having to execute it. Typically, this is done by building a model of data flow and control flow, then searching for potentially-vulnerable patterns that connect "sources" (origins of input) with "sinks" (destinations where the data interacts with external components, a lower layer such as the OS, etc.)

## Potential Mitigations

### Mitigation 1

**Phase**: Implementation

Session identifiers should have enough bits of entropy to make it more difficult to perform brute-force session guessing. The number of possible session IDs increases with increased session ID length, making it more difficult to guess or steal a session ID.

### Mitigation 2

**Phase**: Implementation

A lower bound on the number of valid session identifiers that are available to be guessed is the number of users that are active on a site at any given moment. However, any users that abandon their sessions without logging out will increase this number. (This is one of many good reasons to have a short inactive session timeout.) With a 64 bit session identifier, assume 32 bits of entropy. For a large web site, assume that the attacker can try 1,000 guesses per second and that there are 10,000 valid session identifiers at any given moment. Given these assumptions, the expected time for an attacker to successfully guess a valid session identifier is less than 4 minutes. Now assume a 128 bit session identifier that provides 64 bits of entropy. With a very large web site, an attacker might try 10,000 guesses per second with 100,000 valid session identifiers available to be guessed. Given these assumptions, the expected time for an attacker to successfully guess a valid session identifier is greater than 292 years.

## Demonstrative Examples

### Demonstrative Example 1 (DX-47)

Demonstrative Example ID: DX-47

The following XML example code is a deployment descriptor for a Java web application deployed on a Sun Java Application Server. This deployment descriptor includes a session configuration property for configuring the session ID length.

*Bad code (XML):*

```xml
<sun-web-app>
  ...
  <session-config>
    <session-properties>
      <property name="idLengthBytes" value="8">
        <description>The number of bytes in this web module's session ID.</description>
</property>
</session-properties>
</session-config>
  ...
</sun-web-app>
```

This deployment descriptor has set the session ID length for this Java web application to 8 bytes (or 64 bits). The session ID length for Java web applications should be set to 16 bytes (128 bits) to prevent attackers from guessing and/or stealing a session ID and taking over a user's session.

Note for most application servers including the Sun Java Application Server the session ID length is by default set to 128 bits and should not be changed. And for many application servers the session ID length cannot be changed from this default setting. Check your application server documentation for the session ID length default setting and configuration options to ensure that the session ID length is set to 128 bits.

## Functional Areas

- **Functional Area**: Session Management

## Taxonomy Mappings

- **Taxonomy Mapping**:

  Taxonomy Name: 7 Pernicious Kingdoms

  - **Entry Name**: J2EE Misconfiguration: Insufficient Session-ID Length

## Related Attack Patterns

- [CAPEC-21](https://capec.mitre.org/data/definitions/21.html)
- [CAPEC-59](https://capec.mitre.org/data/definitions/59.html)

## References

- Katrina Tsipenyuk, Brian Chess, Gary McGraw. Seven Pernicious Kingdoms: A Taxonomy of Software Security Errors. NIST Workshop on Software Security Assurance Tools Techniques and Metrics. NIST. 2005. --11. ---07 <https://cwe.mitre.org/documents/sources/SevenPerniciousKingdoms.pdf> [REF-6]
- Zvi Gutterman. Hold Your Sessions: An Attack on Java Session-id Generation. 2005. --02. ---13 <https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/gm05.pdf> (accessed 2023-04-07) [REF-482]

## Mapping Notes

- **Usage**: Allowed
- **Rationale**: This CWE entry is at the Variant level of abstraction, which is a preferred level of abstraction for mapping to the root causes of vulnerabilities.
- **Comments**: Carefully read both the name and description to ensure that this mapping is an appropriate fit. Do not try to 'force' a mapping to a lower-level Base/Variant simply to comply with this preferred level of abstraction.
- **Reasons**: - **Reason**: Type: Acceptable-Use

## Content History

- **Submission**:

  - **Submission Name**: 7 Pernicious Kingdoms
  - **Submission Date**: 2006-07-19
  - **Submission Version**: Draft 3
  - **Submission ReleaseDate**: 2006-07-19
- **Modification**:

  - **Modification Name**: Eric Dalci
  - **Modification Organization**: Cigital
  - **Modification Date**: 2008-07-01
  - **Modification Version**: 1.0
  - **Modification ReleaseDate**: 2008-09-09
  - **Modification Comment**: updated Time_of_Introduction
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2008-09-08
  - **Modification Version**: 1.0
  - **Modification ReleaseDate**: 2008-09-09
  - **Modification Comment**: updated Relationships, Other_Notes, Taxonomy_Mappings
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2008-10-14
  - **Modification Version**: 1.0.1
  - **Modification ReleaseDate**: 2008-10-14
  - **Modification Comment**: updated Background_Details, Description
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-05-27
  - **Modification Version**: 1.4
  - **Modification ReleaseDate**: 2009-05-27
  - **Modification Comment**: updated Description, Other_Notes, References
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-10-29
  - **Modification Version**: 1.6
  - **Modification ReleaseDate**: 2009-10-29
  - **Modification Comment**: updated Background_Details, Common_Consequences, Enabling_Factors_for_Exploitation, Other_Notes, Potential_Mitigations
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2010-06-21
  - **Modification Version**: 1.9
  - **Modification ReleaseDate**: 2010-06-21
  - **Modification Comment**: updated Demonstrative_Examples
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2011-06-01
  - **Modification Version**: 1.13
  - **Modification ReleaseDate**: 2011-06-01
  - **Modification Comment**: updated Common_Consequences
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2012-05-11
  - **Modification Version**: 2.2
  - **Modification ReleaseDate**: 2012-05-15
  - **Modification Comment**: updated Demonstrative_Examples, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2012-10-30
  - **Modification Version**: 2.3
  - **Modification ReleaseDate**: 2012-10-30
  - **Modification Comment**: updated Potential_Mitigations
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2014-07-30
  - **Modification Version**: 2.8
  - **Modification ReleaseDate**: 2014-07-31
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2017-11-08
  - **Modification Version**: 3.0
  - **Modification ReleaseDate**: 2017-11-08
  - **Modification Comment**: updated Description, Enabling_Factors_for_Exploitation, Modes_of_Introduction, References, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2020-02-24
  - **Modification Version**: 4.0
  - **Modification ReleaseDate**: 2020-02-24
  - **Modification Comment**: updated References, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2023-04-27
  - **Modification Version**: 4.11
  - **Modification ReleaseDate**: 2023-04-27
  - **Modification Comment**: updated References, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2023-06-29
  - **Modification Version**: 4.12
  - **Modification ReleaseDate**: 2023-06-29
  - **Modification Comment**: updated Mapping_Notes
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-12-11
  - **Modification Version**: 4.19
  - **Modification ReleaseDate**: 2025-12-11
  - **Modification Comment**: updated Applicable_Platforms, Weakness_Ordinalities
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2026-10-28
  - **Modification Version**: 5.0
  - **Modification ReleaseDate**: 2026-10-28
  - **Modification Comment**: updated Background_Details, Common_Consequences, Description, Detection_Factors, Functional_Areas, Potential_Mitigations, References

---

© 2006–2026, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. Reproduced under the [CWE Terms of Use](https://cwe.mitre.org/about/termsofuse.html); entry text unchanged. Source: <https://cwe.mitre.org/data/definitions/6.html>
