---
id: "cwe-58"
title: "CWE-58: Path Equivalence: Windows 8.3 Filename"
aliases:
  - "CWE-58"
cwe:
  id: 58
  kind: "weakness"
  abstraction: "Variant"
  status: "Incomplete"
---

# CWE-58: Path Equivalence: Windows 8.3 Filename

The product contains a protection mechanism that restricts access to a long filename on a Windows operating system, but it does not properly restrict access to the equivalent short "8.3" filename.

| Field | Value |
| --- | --- |
| CWE | CWE-58 |
| Kind | Weakness |
| Abstraction | Variant |
| Structure | Simple |
| Status | Incomplete |
| Catalog | CWE 5.1 (2026-12-16) |

## Related Weaknesses

- ChildOf [CWE-41](CWE-41.md) (View ID 1000, Ordinal Primary)

## Weakness Ordinalities

- **Weakness Ordinality**: - **Ordinality**: Resultant

## Applicable Platforms

- **Language**: Class: Not Language-Specific; Prevalence: Undetermined
- **Operating System**: Class: Windows; Prevalence: Undetermined
- **Technology**: Class: Not Technology-Specific; Prevalence: Undetermined

## Background Details

- **Background Detail**: On later Windows operating systems, a file can have a "long name" and a short name that is compatible with older Windows file systems, with up to 8 characters in the filename and 3 characters for the extension. These "8.3" filenames, therefore, act as an alternate name for files with long names, so they are useful pathname equivalence manipulations.

## Modes of Introduction

### Introduction 1

**Phase**: Implementation

## Common Consequences

### Consequence 1

**Scope**: Confidentiality

**Scope**: Integrity

**Impact**: Read Files or Directories

**Impact**: Modify Files or Directories

## Potential Mitigations

### Mitigation 1

**Phase**: System Configuration

Disable Windows from supporting 8.3 filenames by editing the Windows registry. Preventing 8.3 filenames will not remove previously generated 8.3 filenames.

## Observed Examples

- [CVE-1999-0012](https://www.cve.org/CVERecord?id=CVE-1999-0012): Multiple web servers allow restriction bypass using 8.3 names instead of long names
- [CVE-2001-0795](https://www.cve.org/CVERecord?id=CVE-2001-0795): Server allows remote attackers to obtain source code of CGI scripts via URLs that contain MS-DOS conventions such as (1) upper case letters (CWE-178) or (2) 8.3 file names (CWE-58).
- [CVE-2005-0471](https://www.cve.org/CVERecord?id=CVE-2005-0471): Multi-Factor Vulnerability. Product generates temporary filenames using long filenames, which become predictable in 8.3 format.

## Functional Areas

- **Functional Area**: File Processing

## Affected Resources

- **Affected Resource**: File or Directory

## Taxonomy Mappings

- **Taxonomy Mapping**:

  Taxonomy Name: PLOVER

  - **Entry Name**: Windows 8.3 Filename
- **Taxonomy Mapping**:

  Taxonomy Name: Software Fault Patterns

  - **Entry ID**: SFP16
  - **Entry Name**: Path Traversal

## References

- Michael Howard, David LeBlanc. Writing Secure Code. 2nd Edition. Microsoft Press. 2002. --12. ---04 <https://www.microsoftpressstore.com/store/writing-secure-code-9780735617223> [REF-7]
- Mark Dowd, John McDonald, Justin Schuh. The Art of Software Security Assessment. 1st Edition. Addison Wesley. 2006 Section: Chapter 11, "DOS 8.3 Filenames", Page 673. [REF-62]

## Mapping Notes

- **Usage**: Allowed
- **Rationale**: This CWE entry is at the Variant level of abstraction, which is a preferred level of abstraction for mapping to the root causes of vulnerabilities.
- **Comments**: Carefully read both the name and description to ensure that this mapping is an appropriate fit. Do not try to 'force' a mapping to a lower-level Base/Variant simply to comply with this preferred level of abstraction.
- **Reasons**: - **Reason**: Type: Acceptable-Use

## Notes

- **Note**:

  Type: Research Gap

  Probably under-studied.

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
  - **Modification Comment**: updated Applicable_Platforms, Relationships, Taxonomy_Mappings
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
  - **Modification Comment**: updated References, Relationships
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
  - **Modification Comment**: updated Applicable_Platforms, References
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
  - **Modification Comment**: updated Relationships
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
  - **Modification Comment**: updated Affected_Resources
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-12-11
  - **Modification Version**: 4.19
  - **Modification ReleaseDate**: 2025-12-11
  - **Modification Comment**: updated Applicable_Platforms, Background_Details, Description, Weakness_Ordinalities
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2026-10-28
  - **Modification Version**: 5.0
  - **Modification ReleaseDate**: 2026-10-28
  - **Modification Comment**: updated Observed_Examples
- **Previous Entry Name**:

  Date: 2008-04-11

  Path Issue - Windows 8.3 Filename

---

© 2006–2026, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. Reproduced under the [CWE Terms of Use](https://cwe.mitre.org/about/termsofuse.html); entry text unchanged. Source: <https://cwe.mitre.org/data/definitions/58.html>
