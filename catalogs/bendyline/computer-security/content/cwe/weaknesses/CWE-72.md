---
id: "cwe-72"
title: "CWE-72: Improper Handling of Apple HFS+ Alternate Data Stream Path"
aliases:
  - "CWE-72"
cwe:
  id: 72
  kind: "weakness"
  abstraction: "Variant"
  status: "Incomplete"
---

# CWE-72: Improper Handling of Apple HFS+ Alternate Data Stream Path

The product does not properly handle special paths that may identify the data or resource fork of a file on the HFS+ file system.

| Field | Value |
| --- | --- |
| CWE | CWE-72 |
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
- **Operating System**: Class: macOS; Prevalence: Undetermined

## Background Details

- **Background Detail**:

  The Apple HFS+ file system permits files to have multiple data input streams, accessible through special paths. The Mac OS X operating system provides a way to access the different data input streams through special paths and as an extended attribute:

  \- Resource fork: file/..namedfork/rsrc, file/rsrc (deprecated), xattr\:com.apple.ResourceFork

  \- Data fork: file/..namedfork/data (only versions prior to Mac OS X v10.5)

  Additionally, on filesystems that lack native support for multiple streams, the resource fork and file metadata may be stored in a file with ".\_" prepended to the name.

  Forks can also be accessed through non-portable APIs.

  Forks inherit the file system access controls of the file they belong to.

  Programs need to control access to these paths, if the processing of a file system object is dependent on the structure of its path.

## Modes of Introduction

### Introduction 1

**Phase**: Implementation

## Common Consequences

### Consequence 1

**Scope**: Confidentiality

**Scope**: Integrity

**Impact**: Read Files or Directories

**Impact**: Modify Files or Directories

**Impact**: Bypass Protection Mechanism

**Note**: If the product chooses actions to take based on the file name, then if an attacker provides the data or resource fork, the product may take unexpected actions. Further, if the product intends to restrict access to a file, then an attacker might still be able to bypass intended access restrictions by requesting the data or resource fork for that file.

## Demonstrative Examples

### Demonstrative Example 1 (DX-227)

Demonstrative Example ID: DX-227

Consider a web server that uses the Apple HFS+ file system. It interprets FILE.cgi as processing instructions.

An adversary could request "FILE.cgi/..namedfork/data" to prevent FILE.cgi from being executed, instead disclosing the source code for FILE.cgi. This might occur because the web server invokes the default handler which may return the contents of the file.

## Observed Examples

- [CVE-2004-1084](https://www.cve.org/CVERecord?id=CVE-2004-1084): Server allows remote attackers to read files and resource fork content via HTTP requests to certain special file names related to multiple data streams in HFS+.

## Functional Areas

- **Functional Area**: File Processing

## Affected Resources

- **Affected Resource**: File or Directory

## References

- NetSec. NetSec Security Advisory: Multiple Vulnerabilities Resulting From Use Of Apple OSX HFS+. BugTraq. 2005. --02. ---16 <https://seclists.org/bugtraq/2005/Feb/309> (accessed 2023-04-07) [REF-578]

## Mapping Notes

- **Usage**: Allowed
- **Rationale**: This CWE entry is at the Variant level of abstraction, which is a preferred level of abstraction for mapping to the root causes of vulnerabilities.
- **Comments**: Carefully read both the name and description to ensure that this mapping is an appropriate fit. Do not try to 'force' a mapping to a lower-level Base/Variant simply to comply with this preferred level of abstraction.
- **Reasons**: - **Reason**: Type: Acceptable-Use

## Notes

- **Note**:

  Type: Theoretical

  This and similar problems exist because the same resource can have multiple identifiers that dictate which behavior can be performed on the resource.
- **Note**:

  Type: Research Gap

  Under-studied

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
  - **Modification Comment**: updated Relationships, Other_Notes, Taxonomy_Mappings
- **Modification**:

  - **Modification Name**: David Remahl
  - **Modification Organization**: Apple
  - **Modification Date**: 2008-11-05
  - **Modification Version**: 1.1
  - **Modification ReleaseDate**: 2008-11-25
  - **Modification Comment**: clarified description, provided background details, and added demonstrative example
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2008-11-24
  - **Modification Version**: 1.1
  - **Modification ReleaseDate**: 2008-11-25
  - **Modification Comment**: updated Applicable_Platforms, Background_Details, Demonstrative_Examples, Description, Name, References
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-05-27
  - **Modification Version**: 1.4
  - **Modification ReleaseDate**: 2009-05-27
  - **Modification Comment**: updated Name
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-10-29
  - **Modification Version**: 1.6
  - **Modification ReleaseDate**: 2009-10-29
  - **Modification Comment**: updated Other_Notes, Theoretical_Notes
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
  - **Modification Comment**: updated Observed_Examples, Relationships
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
  - **Modification Comment**: updated Applicable_Platforms, References, Relationships, Taxonomy_Mappings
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
  - **Modification Comment**: updated References, Relationships, Time_of_Introduction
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
  - **Modification Comment**: updated Affected_Resources, Functional_Areas
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-12-11
  - **Modification Version**: 4.19
  - **Modification ReleaseDate**: 2025-12-11
  - **Modification Comment**: updated Demonstrative_Examples, Weakness_Ordinalities
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2026-10-28
  - **Modification Version**: 5.0
  - **Modification ReleaseDate**: 2026-10-28
  - **Modification Comment**: updated Common_Consequences, Description
- **Previous Entry Name**:

  Date: 2008-11-24

  Apple HFS+ Alternate Data Stream
- **Previous Entry Name**:

  Date: 2009-05-27

  Failure to Handle Apple HFS+ Alternate Data Stream Path

---

© 2006–2026, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. Reproduced under the [CWE Terms of Use](https://cwe.mitre.org/about/termsofuse.html); entry text unchanged. Source: <https://cwe.mitre.org/data/definitions/72.html>
