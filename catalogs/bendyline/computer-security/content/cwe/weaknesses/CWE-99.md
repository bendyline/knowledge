---
id: "cwe-99"
title: "CWE-99: Improper Control of Resource Identifiers"
aliases:
  - "CWE-99"
  - "Insecure Direct Object Reference"
  - "Resource Injection"
cwe:
  id: 99
  kind: "weakness"
  abstraction: "Class"
  status: "Draft"
---

# CWE-99: Improper Control of Resource Identifiers

The product receives input from an upstream component, but it does not restrict or incorrectly restricts the input before it is used as an identifier for a resource that may be outside the intended control sphere.

| Field | Value |
| --- | --- |
| CWE | CWE-99 |
| Kind | Weakness |
| Abstraction | Class |
| Structure | Simple |
| Status | Draft |
| Catalog | CWE 5.1 (2026-12-16) |

## Related Weaknesses

- ChildOf [CWE-74](CWE-74.md) (View ID 1000, Ordinal Primary)
- PeerOf [CWE-706](CWE-706.md) (View ID 1000)
- CanAlsoBe [CWE-73](CWE-73.md) (View ID 1000)

## Weakness Ordinalities

- **Weakness Ordinality**: - **Ordinality**: Primary

## Applicable Platforms

- **Language**: Class: Not Language-Specific; Prevalence: Undetermined

## Alternate Terms

### Alternate Term 1 (Insecure Direct Object Reference)

**Term**: Insecure Direct Object Reference

OWASP uses this term, although it is effectively the same as resource injection.

### Alternate Term 2 (Resource Injection)

**Term**: Resource Injection

**Role**: Common-Name

**Role**: Attack-Focused

## Modes of Introduction

### Introduction 1

**Phase**: Architecture and Design

### Introduction 2

**Phase**: Implementation

**Note**: 

A resource injection issue occurs when the following two conditions are met:

1. An attacker can specify the identifier used to access a system resource. For example, an attacker might be able to specify part of the name of a file to be opened or a port number to be used.
2. By specifying the resource, the attacker gains a capability that would not otherwise be permitted. For example, the program may give the attacker the ability to overwrite the specified file, run with a configuration controlled by the attacker, or transmit sensitive information to a third-party server.

This may enable an attacker to access or modify otherwise protected system resources.

### Introduction 3

**Phase**: Implementation

**Note**: REALIZATION: This weakness is caused during implementation of an architectural security tactic.

## Likelihood of Exploit

High

## Common Consequences

### Consequence 1

**Scope**: Confidentiality

**Scope**: Integrity

**Impact**: Read Application Data

**Impact**: Modify Application Data

**Impact**: Read Files or Directories

**Impact**: Modify Files or Directories

**Note**: An attacker could gain access to or modify sensitive data or system resources. This could allow access to protected files or directories including configuration files and files containing sensitive information.

## Detection Methods

### Detection Method 1 (DM-14)

Detection Method ID: DM-14

**Method**: Automated Static Analysis

Automated static analysis, commonly referred to as Static Application Security Testing (SAST), can find some instances of this weakness by analyzing source code (or binary/compiled code) without having to execute it. Typically, this is done by building a model of data flow and control flow, then searching for potentially-vulnerable patterns that connect "sources" (origins of input) with "sinks" (destinations where the data interacts with external components, a lower layer such as the OS, etc.)

**Effectiveness**: High

## Potential Mitigations

### Mitigation 1 (MIT-5)

Mitigation ID: MIT-5

**Phase**: Implementation

**Strategy**: Input Validation

Assume all input is malicious. Use an "accept known good" input validation strategy, i.e., use a list of acceptable inputs that strictly conform to specifications. Reject any input that does not strictly conform to specifications, or transform it into something that does.

When performing input validation, consider all potentially relevant properties, including length, type of input, the full range of acceptable values, missing or extra inputs, syntax, consistency across related fields, and conformance to business rules. As an example of business rule logic, "boat" may be syntactically valid because it only contains alphanumeric characters, but it is not valid if the input is only expected to contain colors such as "red" or "blue."

Do not rely exclusively on looking for malicious or malformed inputs. This is likely to miss at least one undesirable input, especially if the code's environment changes. This can give attackers enough room to bypass the intended validation. However, it can be useful for detecting potential attacks or determining which inputs are so malformed that they should be rejected outright.

## Demonstrative Examples

### Demonstrative Example 1

The following Java code uses input from an HTTP request to create a file name. The programmer has not considered the possibility that an attacker could provide a file name such as "../../tomcat/conf/server.xml", which causes the application to delete one of its own configuration files.

*Bad code (Java):*

```java
String rName = request.getParameter("reportName");
File rFile = new File("/usr/local/apfr/reports/" + rName);
...
rFile.delete();
```

### Demonstrative Example 2

The following code uses input from the command line to determine which file to open and echo back to the user. If the program runs with privileges and malicious users can create soft links to the file, they can use the program to read the first part of any file on the system.

*Bad code (C++):*

```c++
ifstream ifs(argv[0]);
string s;
ifs >> s;
cout << s;
```

The kind of resource the data affects indicates the kind of content that may be dangerous. For example, data containing special characters like period, slash, and backslash, are risky when used in methods that interact with the file system. (Resource injection, when it is related to file system resources, sometimes goes by the name "path manipulation.") Similarly, data that contains URLs and URIs is risky for functions that create remote connections.

## Observed Examples

- [CVE-2013-4787](https://www.cve.org/CVERecord?id=CVE-2013-4787): Chain: mobile OS verifies cryptographic signature of file in an archive, but then installs a different file with the same name that is also listed in the archive.

## Taxonomy Mappings

- **Taxonomy Mapping**:

  Taxonomy Name: 7 Pernicious Kingdoms

  - **Entry Name**: Resource Injection
- **Taxonomy Mapping**:

  Taxonomy Name: Software Fault Patterns

  - **Entry ID**: SFP24
  - **Entry Name**: Tainted input to command
- **Taxonomy Mapping**:

  Taxonomy Name: OMG ASCSM

  - **Entry ID**: ASCSM-CWE-99

## Related Attack Patterns

- [CAPEC-10](https://capec.mitre.org/data/definitions/10.html)
- [CAPEC-240](https://capec.mitre.org/data/definitions/240.html)
- [CAPEC-75](https://capec.mitre.org/data/definitions/75.html)

## References

- Katrina Tsipenyuk, Brian Chess, Gary McGraw. Seven Pernicious Kingdoms: A Taxonomy of Software Security Errors. NIST Workshop on Software Security Assurance Tools Techniques and Metrics. NIST. 2005. --11. ---07 <https://cwe.mitre.org/documents/sources/SevenPerniciousKingdoms.pdf> [REF-6]
- Object Management Group (OMG). Automated Source Code Security Measure (ASCSM). 2016. --01 <http://www.omg.org/spec/ASCSM/1.0/> Section: ASCSM-CWE-99. [REF-962]
- OMG. Automated Technical Debt Measure, Version 2. 2024. --08 <https://www.omg.org/spec/ATDM2/1.0/PDF> (accessed 2026-07-16) [REF-1534]

## Mapping Notes

- **Usage**: Allowed-with-Review
- **Rationale**: This CWE entry is a Class and might have Base-level children that would be more appropriate
- **Comments**: Examine children of this entry to see if there is a better fit
- **Reasons**: - **Reason**: Type: Abstraction

## Notes

- **Note**:

  Type: Relationship

  Resource injection that involves resources stored on the filesystem goes by the name path manipulation (CWE-73).
- **Note**:

  Type: Maintenance

  The relationship between CWE-99 and CWE-610 needs further investigation and clarification. They might be duplicates. CWE-99 "Resource Injection," as originally defined in Seven Pernicious Kingdoms taxonomy, emphasizes the "identifier used to access a system resource" such as a file name or port number, yet it explicitly states that the "resource injection" term does not apply to "path manipulation," which effectively identifies the path at which a resource can be found and could be considered to be one aspect of a resource identifier. Also, CWE-610 effectively covers any type of resource, whether that resource is at the system layer, the application layer, or the code layer.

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

  - **Modification Organization**: KDM Analytics
  - **Modification Date**: 2008-08-01
  - **Modification Version**: 1.0
  - **Modification ReleaseDate**: 2008-09-09
  - **Modification Comment**: added/updated white box definitions
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2008-09-08
  - **Modification Version**: 1.0
  - **Modification ReleaseDate**: 2008-09-09
  - **Modification Comment**: updated Relationships, Other_Notes, Taxonomy_Mappings, Weakness_Ordinalities
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-05-27
  - **Modification Version**: 1.4
  - **Modification ReleaseDate**: 2009-05-27
  - **Modification Comment**: updated Description, Name
- **Modification**:

  - **Modification Name**: KDM Analytics
  - **Modification Date**: 2009-07-17
  - **Modification Version**: 1.5
  - **Modification ReleaseDate**: 2009-07-27
  - **Modification Comment**: Improved the White_Box_Definition
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-07-27
  - **Modification Version**: 1.5
  - **Modification ReleaseDate**: 2009-07-27
  - **Modification Comment**: updated White_Box_Definitions
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2011-06-01
  - **Modification Version**: 1.13
  - **Modification ReleaseDate**: 2011-06-01
  - **Modification Comment**: updated Common_Consequences, Other_Notes
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2012-05-11
  - **Modification Version**: 2.2
  - **Modification ReleaseDate**: 2012-05-15
  - **Modification Comment**: updated Common_Consequences, Relationships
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
  - **Modification Date**: 2013-02-21
  - **Modification Version**: 2.4
  - **Modification ReleaseDate**: 2013-02-21
  - **Modification Comment**: updated Alternate_Terms, Maintenance_Notes, Other_Notes, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2013-07-17
  - **Modification Version**: 2.5
  - **Modification ReleaseDate**: 2013-07-17
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2014-06-23
  - **Modification Version**: 2.7
  - **Modification ReleaseDate**: 2014-06-23
  - **Modification Comment**: updated Alternate_Terms, Description, Relationship_Notes, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2014-07-30
  - **Modification Version**: 2.8
  - **Modification ReleaseDate**: 2014-07-31
  - **Modification Comment**: updated Relationships, Taxonomy_Mappings
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2015-12-07
  - **Modification Version**: 2.9
  - **Modification ReleaseDate**: 2015-12-07
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2017-01-19
  - **Modification Version**: 2.10
  - **Modification ReleaseDate**: 2017-01-19
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2017-05-03
  - **Modification Version**: 2.11
  - **Modification ReleaseDate**: 2017-05-05
  - **Modification Comment**: updated Related_Attack_Patterns, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2017-11-08
  - **Modification Version**: 3.0
  - **Modification ReleaseDate**: 2017-11-08
  - **Modification Comment**: updated Applicable_Platforms, Causal_Nature, Modes_of_Introduction, Relationships, White_Box_Definitions
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2019-01-03
  - **Modification Version**: 3.2
  - **Modification ReleaseDate**: 2019-01-03
  - **Modification Comment**: updated References, Relationships, Taxonomy_Mappings
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2019-06-20
  - **Modification Version**: 3.3
  - **Modification ReleaseDate**: 2019-06-20
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2020-02-24
  - **Modification Version**: 4.0
  - **Modification ReleaseDate**: 2020-02-24
  - **Modification Comment**: updated Other_Notes, Potential_Mitigations, References, Relationships, Type
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2020-08-20
  - **Modification Version**: 4.2
  - **Modification ReleaseDate**: 2020-08-20
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2020-12-10
  - **Modification Version**: 4.3
  - **Modification ReleaseDate**: 2020-12-10
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2021-10-28
  - **Modification Version**: 4.6
  - **Modification ReleaseDate**: 2021-10-28
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2023-01-31
  - **Modification Version**: 4.10
  - **Modification ReleaseDate**: 2023-01-31
  - **Modification Comment**: updated Description
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2023-04-27
  - **Modification Version**: 4.11
  - **Modification ReleaseDate**: 2023-04-27
  - **Modification Comment**: updated Detection_Factors, Relationships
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
  - **Modification Date**: 2023-10-26
  - **Modification Version**: 4.13
  - **Modification ReleaseDate**: 2023-10-26
  - **Modification Comment**: updated Observed_Examples
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-12-11
  - **Modification Version**: 4.19
  - **Modification ReleaseDate**: 2025-12-11
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2026-10-28
  - **Modification Version**: 5.0
  - **Modification ReleaseDate**: 2026-10-28
  - **Modification Comment**: updated Alternate_Terms, Description, Modes_of_Introduction, Name, References
- **Previous Entry Name**:

  Date: 2008-04-11

  Resource Injection
- **Previous Entry Name**:

  Date: 2009-05-27

  Insufficient Control of Resource Identifiers (aka 'Resource Injection')
- **Previous Entry Name**:

  Date: 2026-10-28

  Improper Control of Resource Identifiers ('Resource Injection')

---

© 2006–2026, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. Reproduced under the [CWE Terms of Use](https://cwe.mitre.org/about/termsofuse.html); entry text unchanged. Source: <https://cwe.mitre.org/data/definitions/99.html>
