---
id: "cwe-14"
title: "CWE-14: Compiler Removal of Code to Clear Buffers"
aliases:
  - "CWE-14"
cwe:
  id: 14
  kind: "weakness"
  abstraction: "Variant"
  status: "Draft"
---

# CWE-14: Compiler Removal of Code to Clear Buffers

Sensitive memory is cleared according to the source code, but compiler optimizations leave the memory untouched when it is not read from again, aka "dead store removal."

| Field | Value |
| --- | --- |
| CWE | CWE-14 |
| Kind | Weakness |
| Abstraction | Variant |
| Structure | Simple |
| Status | Draft |
| Catalog | CWE 5.0 (2026-10-28) |

## Related Weaknesses

- ChildOf [CWE-733](CWE-733.md) (View ID 1000, Ordinal Primary)

## Weakness Ordinalities

- **Weakness Ordinality**: - **Ordinality**: Primary

## Applicable Platforms

- **Language**: Name: C; Prevalence: Undetermined
- **Language**: Name: C++; Prevalence: Undetermined
- **Language**: Class: Compiled; Prevalence: Undetermined
- **Architecture**:

  Class: Not Architecture-Specific; Prevalence: Undetermined

  - **Note**: While the nature of the error may vary depending on the architecture being targeted by the compiler, this weakness is not specific to any particular architecture.

## Modes of Introduction

### Introduction 1

**Phase**: Implementation

**Phase**: Build and Compilation

**Note**: 

This compiler optimization error occurs when:

- Secret data are stored in memory.
- The secret data are scrubbed from memory by overwriting its contents.
- The source code is compiled using an optimizing compiler, which identifies and removes the function that overwrites the contents as a dead store because the memory is not used subsequently.

### Introduction 2

**Phase**: Build and Compilation

## Common Consequences

### Consequence 1

**Scope**: Confidentiality

**Scope**: Access Control

**Impact**: Read Memory

**Impact**: Bypass Protection Mechanism

**Note**: This weakness will allow data that has not been cleared from memory to be read. If this data contains sensitive password information, then an attacker can read the password and use the information to bypass protection mechanisms.

## Detection Methods

### Detection Method 1

**Method**: Black Box

This specific weakness is impossible to detect using black box methods. While an analyst could examine memory to see that it has not been scrubbed, an analysis of the executable would not be successful. This is because the compiler has already removed the relevant code. Only the source code shows whether the programmer intended to clear the memory or not, so this weakness is indistinguishable from others.

**Effectiveness**: Limited

### Detection Method 2

**Method**: White Box

This weakness is only detectable using white box methods (see black box detection factor). Careful analysis is required to determine if the code is likely to be removed by the compiler.

## Potential Mitigations

### Mitigation 1

**Phase**: Implementation

Store the sensitive data in a "volatile" memory location if available.

### Mitigation 2

**Phase**: Build and Compilation

If possible, configure the compiler so that it does not remove dead stores.

### Mitigation 3

**Phase**: Architecture and Design

Where possible, encrypt sensitive data that are used by a software system.

## Demonstrative Examples

### Demonstrative Example 1 (DX-200)

Demonstrative Example ID: DX-200

The following code reads a password from the user, uses the password to connect to a back-end mainframe, and then attempts to scrub the password from memory using memset().

*Bad code (C):*

```c
void GetData(char *MFAddr) { 
 char pwd[64];
  if (GetPasswordFromUser(pwd, sizeof(pwd))) { 
   if (ConnectToMainframe(MFAddr, pwd)) { 
     // Interaction with mainframe
}
}
  memset(pwd, 0, sizeof(pwd));
}
```

The code in the example will behave correctly if it is executed verbatim, but if the code is compiled using an optimizing compiler, then the call to memset() might be removed as a dead store, because the buffer pwd is not used after its value is overwritten. Because the buffer pwd contains a sensitive value, the application may be vulnerable to attack if the data are left memory resident. If attackers are able to access the correct region of memory, they may use the recovered password to gain control of the system.

It is common practice to overwrite sensitive data manipulated in memory, such as passwords or cryptographic keys, in order to prevent attackers from learning system secrets. However, with the advent of optimizing compilers, programs do not always behave as their source code alone would suggest. In the example, the compiler interprets the call to memset() as dead code because the memory being written to is not subsequently used, despite the fact that there is clearly a security motivation for the operation to occur. The problem here is that many compilers, and in fact many programming languages, do not take this and other security concerns into consideration in their efforts to improve efficiency.

Attackers typically exploit this type of vulnerability by using a core dump or runtime mechanism to access the memory used by a particular application and recover the secret information. Once an attacker has access to the secret information, it is relatively straightforward to further exploit the system and possibly compromise other resources with which the application interacts.

## Affected Resources

- **Affected Resource**: Memory

## Taxonomy Mappings

- **Taxonomy Mapping**:

  Taxonomy Name: 7 Pernicious Kingdoms

  - **Entry Name**: Insecure Compiler Optimization
- **Taxonomy Mapping**:

  Taxonomy Name: PLOVER

  - **Entry Name**: Sensitive memory uncleared by compiler optimization
- **Taxonomy Mapping**:

  Taxonomy Name: OWASP Top Ten 2004

  - **Entry ID**: A8
  - **Entry Name**: Insecure Storage
  - **Mapping Fit**: CWE More Specific
- **Taxonomy Mapping**:

  Taxonomy Name: CERT C Secure Coding

  - **Entry ID**: MSC06-C
  - **Entry Name**: Be aware of compiler optimization when dealing with sensitive data
- **Taxonomy Mapping**:

  Taxonomy Name: Software Fault Patterns

  - **Entry ID**: SFP23
  - **Entry Name**: Exposed Data

## References

- Katrina Tsipenyuk, Brian Chess, Gary McGraw. Seven Pernicious Kingdoms: A Taxonomy of Software Security Errors. NIST Workshop on Software Security Assurance Tools Techniques and Metrics. NIST. 2005. --11. ---07 <https://cwe.mitre.org/documents/sources/SevenPerniciousKingdoms.pdf> [REF-6]
- Michael Howard, David LeBlanc. Writing Secure Code. 2nd Edition. Microsoft Press. 2002. --12. ---04 <https://www.microsoftpressstore.com/store/writing-secure-code-9780735617223> Section: Chapter 9, "A Compiler Optimization Caveat" Page 322. [REF-7]
- Michael Howard. When scrubbing secrets in memory doesn't work. BugTraq. 2002. --11. ---05 <https://seclists.org/bugtraq/2002/Nov/48> (accessed 2025-07-24) [REF-124]
- Michael Howard. Some Bad News and Some Good News. Microsoft. 2002. --10. ---21 <https://learn.microsoft.com/en-us/previous-versions/ms972826(v=msdn.10)> (accessed 2023-04-07) [REF-125]
- Joseph Wagner. GNU GCC: Optimizer Removes Code Necessary for Security. Bugtraq. 2002. --11. ---16 <https://seclists.org/bugtraq/2002/Nov/266> (accessed 2023-04-07) [REF-126]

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
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2008-11-24
  - **Modification Version**: 1.1
  - **Modification ReleaseDate**: 2008-11-25
  - **Modification Comment**: updated Applicable_Platforms, Description, Detection_Factors, Other_Notes, Potential_Mitigations, Relationships, Taxonomy_Mappings, Time_of_Introduction
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-05-27
  - **Modification Version**: 1.4
  - **Modification ReleaseDate**: 2009-05-27
  - **Modification Comment**: updated Demonstrative_Examples
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2010-02-16
  - **Modification Version**: 1.8
  - **Modification ReleaseDate**: 2010-02-16
  - **Modification Comment**: updated References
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
  - **Modification Date**: 2011-09-13
  - **Modification Version**: 2.1
  - **Modification ReleaseDate**: 2011-09-13
  - **Modification Comment**: updated Relationships, Taxonomy_Mappings
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2012-05-11
  - **Modification Version**: 2.2
  - **Modification ReleaseDate**: 2012-05-15
  - **Modification Comment**: updated Common_Consequences, References, Relationships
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
  - **Modification Date**: 2017-01-19
  - **Modification Version**: 2.10
  - **Modification ReleaseDate**: 2017-01-19
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2017-11-08
  - **Modification Version**: 3.0
  - **Modification ReleaseDate**: 2017-11-08
  - **Modification Comment**: updated References, Relationships, Taxonomy_Mappings
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2018-03-27
  - **Modification Version**: 3.1
  - **Modification ReleaseDate**: 2018-03-27
  - **Modification Comment**: updated References, Type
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
  - **Modification Date**: 2024-02-29
  - **Modification Version**: 4.14
  - **Modification ReleaseDate**: 2024-02-29
  - **Modification Comment**: updated Demonstrative_Examples, Description
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-09-09
  - **Modification Version**: 4.18
  - **Modification ReleaseDate**: 2025-09-09
  - **Modification Comment**: updated References
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-12-11
  - **Modification Version**: 4.19
  - **Modification ReleaseDate**: 2025-12-11
  - **Modification Comment**: updated Applicable_Platforms, Demonstrative_Examples, Detection_Factors, Weakness_Ordinalities
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2026-10-28
  - **Modification Version**: 5.0
  - **Modification ReleaseDate**: 2026-10-28
  - **Modification Comment**: updated Description, Modes_of_Introduction, Potential_Mitigations, References
- **Previous Entry Name**:

  Date: 2008-04-11

  Insecure Compiler Optimization

---

© 2006–2026, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. Reproduced under the [CWE Terms of Use](https://cwe.mitre.org/about/termsofuse.html); entry text unchanged. Source: <https://cwe.mitre.org/data/definitions/14.html>
