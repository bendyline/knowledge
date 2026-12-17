---
id: "cwe-67"
title: "CWE-67: Improper Handling of Windows Device Names"
aliases:
  - "CWE-67"
cwe:
  id: 67
  kind: "weakness"
  abstraction: "Variant"
  status: "Incomplete"
---

# CWE-67: Improper Handling of Windows Device Names

The product constructs pathnames from user input, but it does not handle or incorrectly handles a pathname containing a Windows device name such as AUX or CON. This typically leads to denial of service or an information exposure when the application attempts to process the pathname as a regular file.

| Field | Value |
| --- | --- |
| CWE | CWE-67 |
| Kind | Weakness |
| Abstraction | Variant |
| Structure | Simple |
| Status | Incomplete |
| Catalog | CWE 5.0 (2026-10-28) |

## Related Weaknesses

- ChildOf [CWE-66](CWE-66.md) (View ID 1000, Ordinal Primary)

## Weakness Ordinalities

- **Weakness Ordinality**: - **Ordinality**: Resultant

## Applicable Platforms

- **Language**: Class: Not Language-Specific; Prevalence: Undetermined
- **Operating System**: Class: Windows; Prevalence: Undetermined

## Background Details

- **Background Detail**: Historically, there was a bug in the Windows operating system that caused a blue screen of death. Even after that issue was fixed DOS device names continue to be a factor.

## Modes of Introduction

### Introduction 1

**Phase**: Implementation

### Introduction 2

**Phase**: Operation

## Likelihood of Exploit

High

## Common Consequences

### Consequence 1

**Scope**: Availability

**Scope**: Confidentiality

**Scope**: Other

**Impact**: DoS: Crash, Exit, or Restart

**Impact**: Read Application Data

**Impact**: Other

**Note**: Not properly handling virtual filenames (e.g. AUX, CON, PRN, COM1, LPT1) can result in different types of vulnerabilities. In some cases an attacker can request a device via injection of a virtual filename in a URL, which may cause an error that leads to a denial of service or an error page that reveals sensitive information. A product that allows device names to bypass filtering runs the risk of an attacker injecting malicious code in a file with the name of a device.

## Potential Mitigations

### Mitigation 1

**Phase**: Implementation

Be familiar with the device names in the operating system where your system is deployed. Check input for these device names.

## Observed Examples

- [CVE-2002-0106](https://www.cve.org/CVERecord?id=CVE-2002-0106): Server allows remote attackers to cause a denial of service via a series of requests to .JSP files that contain an MS-DOS device name.
- [CVE-2002-0200](https://www.cve.org/CVERecord?id=CVE-2002-0200): Server allows remote attackers to cause a denial of service via an HTTP request for an MS-DOS device name.
- [CVE-2002-1052](https://www.cve.org/CVERecord?id=CVE-2002-1052): Product allows remote attackers to use MS-DOS device names in HTTP requests to cause a denial of service or obtain the physical path of the server.
- [CVE-2001-0493](https://www.cve.org/CVERecord?id=CVE-2001-0493): Server allows remote attackers to cause a denial of service via a URL that contains an MS-DOS device name.
- [CVE-2001-0558](https://www.cve.org/CVERecord?id=CVE-2001-0558): Server allows a remote attacker to create a denial of service via a URL request which includes a MS-DOS device name.
- [CVE-2000-0168](https://www.cve.org/CVERecord?id=CVE-2000-0168): Microsoft Windows 9x operating systems allow an attacker to cause a denial of service via a pathname that includes file device names, aka the "DOS Device in Path Name" vulnerability.
- [CVE-2001-0492](https://www.cve.org/CVERecord?id=CVE-2001-0492): Server allows remote attackers to determine the physical path of the server via a URL containing MS-DOS device names.
- [CVE-2004-0552](https://www.cve.org/CVERecord?id=CVE-2004-0552): Product does not properly handle files whose names contain reserved MS-DOS device names, which can allow malicious code to bypass detection when it is installed, copied, or executed.
- [CVE-2005-2195](https://www.cve.org/CVERecord?id=CVE-2005-2195): Server allows remote attackers to cause a denial of service (application crash) via a URL with a filename containing a .cgi extension and an MS-DOS device name.

## Functional Areas

- **Functional Area**: File Processing

## Affected Resources

- **Affected Resource**: File or Directory

## Taxonomy Mappings

- **Taxonomy Mapping**:

  Taxonomy Name: PLOVER

  - **Entry Name**: Windows MS-DOS device names
- **Taxonomy Mapping**:

  Taxonomy Name: CERT C Secure Coding

  - **Entry ID**: FIO32-C
  - **Entry Name**: Do not perform operations on devices that are only appropriate for files
  - **Mapping Fit**: CWE More Specific
- **Taxonomy Mapping**:

  Taxonomy Name: The CERT Oracle Secure Coding Standard for Java (2011)

  - **Entry ID**: FIO00-J
  - **Entry Name**: Do not operate on files in shared directories
- **Taxonomy Mapping**:

  Taxonomy Name: Software Fault Patterns

  - **Entry ID**: SFP16
  - **Entry Name**: Path Traversal

## References

- Michael Howard, David LeBlanc. Writing Secure Code. 2nd Edition. Microsoft Press. 2002. --12. ---04 <https://www.microsoftpressstore.com/store/writing-secure-code-9780735617223> [REF-7]
- Mark Dowd, John McDonald, Justin Schuh. The Art of Software Security Assessment. 1st Edition. Addison Wesley. 2006 Section: Chapter 11, "Device Files", Page 666. [REF-62]

## Mapping Notes

- **Usage**: Allowed
- **Rationale**: This CWE entry is at the Variant level of abstraction, which is a preferred level of abstraction for mapping to the root causes of vulnerabilities.
- **Comments**: Carefully read both the name and description to ensure that this mapping is an appropriate fit. Do not try to 'force' a mapping to a lower-level Base/Variant simply to comply with this preferred level of abstraction.
- **Reasons**: - **Reason**: Type: Acceptable-Use

## Content History

- **Submission**:

  - **Submission Name**: PLOVER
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
  - **Modification Comment**: updated Applicable_Platforms, Relationships, Other_Notes, Taxonomy_Mappings, Weakness_Ordinalities
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2008-10-14
  - **Modification Version**: 1.0.1
  - **Modification ReleaseDate**: 2008-10-14
  - **Modification Comment**: updated Description
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2008-11-24
  - **Modification Version**: 1.1
  - **Modification ReleaseDate**: 2008-11-25
  - **Modification Comment**: updated Relationships, Taxonomy_Mappings
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-03-10
  - **Modification Version**: 1.3
  - **Modification ReleaseDate**: 2009-03-10
  - **Modification Comment**: updated Description, Name
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-10-29
  - **Modification Version**: 1.6
  - **Modification ReleaseDate**: 2009-10-29
  - **Modification Comment**: updated Background_Details, Other_Notes
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2010-09-27
  - **Modification Version**: 1.10
  - **Modification ReleaseDate**: 2010-09-27
  - **Modification Comment**: updated Description
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2011-03-29
  - **Modification Version**: 1.12
  - **Modification ReleaseDate**: 2011-03-30
  - **Modification Comment**: updated Description
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2011-06-01
  - **Modification Version**: 1.13
  - **Modification ReleaseDate**: 2011-06-01
  - **Modification Comment**: updated Common_Consequences, Relationships, Taxonomy_Mappings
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
  - **Modification Comment**: updated Observed_Examples, References, Relationships, Taxonomy_Mappings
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
  - **Modification Comment**: updated Relationships, Taxonomy_Mappings
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2017-11-08
  - **Modification Version**: 3.0
  - **Modification ReleaseDate**: 2017-11-08
  - **Modification Comment**: updated Affected_Resources, Applicable_Platforms, Causal_Nature, Likelihood_of_Exploit, References, Relationships, Taxonomy_Mappings
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2018-03-27
  - **Modification Version**: 3.1
  - **Modification ReleaseDate**: 2018-03-27
  - **Modification Comment**: updated References
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2019-01-03
  - **Modification Version**: 3.2
  - **Modification ReleaseDate**: 2019-01-03
  - **Modification Comment**: updated Relationships, Taxonomy_Mappings
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2020-02-24
  - **Modification Version**: 4.0
  - **Modification ReleaseDate**: 2020-02-24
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
  - **Modification Comment**: updated Relationships, Time_of_Introduction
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
  - **Modification Date**: 2025-09-09
  - **Modification Version**: 4.18
  - **Modification ReleaseDate**: 2025-09-09
  - **Modification Comment**: updated Functional_Areas
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2026-10-28
  - **Modification Version**: 5.0
  - **Modification ReleaseDate**: 2026-10-28
  - **Modification Comment**: updated Common_Consequences, Description
- **Previous Entry Name**:

  Date: 2008-04-11

  Windows MS-DOS Device Names
- **Previous Entry Name**:

  Date: 2009-03-10

  Failure to Handle Windows Device Names

---

© 2006–2026, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. Reproduced under the [CWE Terms of Use](https://cwe.mitre.org/about/termsofuse.html); entry text unchanged. Source: <https://cwe.mitre.org/data/definitions/67.html>
