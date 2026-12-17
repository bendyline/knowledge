---
id: "cwe-50"
title: "CWE-50: Path Equivalence: '//multiple/leading/slash'"
aliases:
  - "CWE-50"
cwe:
  id: 50
  kind: "weakness"
  abstraction: "Variant"
  status: "Incomplete"
---

# CWE-50: Path Equivalence: '//multiple/leading/slash'

The product accepts path input in the form of multiple leading slash ('//multiple/leading/slash') without appropriate validation, which can lead to ambiguous path resolution and allow an attacker to traverse the file system to unintended locations or access arbitrary files.

| Field | Value |
| --- | --- |
| CWE | CWE-50 |
| Kind | Weakness |
| Abstraction | Variant |
| Structure | Simple |
| Status | Incomplete |
| Catalog | CWE 5.0 (2026-10-28) |

## Related Weaknesses

- ChildOf [CWE-41](CWE-41.md) (View ID 1000, Ordinal Primary)
- ChildOf [CWE-161](CWE-161.md) (View ID 1000)
- CanPrecede [CWE-601](CWE-601.md) (View ID 1000)

## Weakness Ordinalities

- **Weakness Ordinality**: - **Ordinality**: Resultant

## Applicable Platforms

- **Language**: Class: Not Language-Specific; Prevalence: Undetermined

## Modes of Introduction

### Introduction 1

**Phase**: Implementation

## Common Consequences

### Consequence 1

**Scope**: Confidentiality

**Scope**: Integrity

**Impact**: Read Files or Directories

**Impact**: Modify Files or Directories

## Observed Examples

- [CVE-2002-1483](https://www.cve.org/CVERecord?id=CVE-2002-1483): Read files with full pathname using multiple internal slash.
- [CVE-1999-1456](https://www.cve.org/CVERecord?id=CVE-1999-1456): Server allows remote attackers to read arbitrary files via a GET request with more than one leading / (slash) character in the filename.
- [CVE-2004-0578](https://www.cve.org/CVERecord?id=CVE-2004-0578): Server allows remote attackers to read arbitrary files via leading slash (//) characters in a URL request.
- [CVE-2002-0275](https://www.cve.org/CVERecord?id=CVE-2002-0275): Server allows remote attackers to bypass authentication and read restricted files via an extra / (slash) in the requested URL.
- [CVE-2004-1032](https://www.cve.org/CVERecord?id=CVE-2004-1032): Product allows local users to delete arbitrary files or create arbitrary empty files via a target filename with a large number of leading slash (/) characters.
- [CVE-2002-1238](https://www.cve.org/CVERecord?id=CVE-2002-1238): Server allows remote attackers to bypass access restrictions for files via an HTTP request with a sequence of multiple / (slash) characters such as <http://www.example.com///file/>.
- [CVE-2004-1878](https://www.cve.org/CVERecord?id=CVE-2004-1878): Product allows remote attackers to bypass authentication, obtain sensitive information, or gain access via a direct request to admin/user.pl preceded by // (double leading slash).
- [CVE-2005-1365](https://www.cve.org/CVERecord?id=CVE-2005-1365): Server allows remote attackers to execute arbitrary commands via a URL with multiple leading "/" (slash) characters and ".." sequences.
- [CVE-2000-1050](https://www.cve.org/CVERecord?id=CVE-2000-1050): Access directory using multiple leading slash.
- [CVE-2001-1072](https://www.cve.org/CVERecord?id=CVE-2001-1072): Bypass access restrictions via multiple leading slash, which causes a regular expression to fail.
- [CVE-2004-0235](https://www.cve.org/CVERecord?id=CVE-2004-0235): Archive extracts to arbitrary files using multiple leading slash in filenames in the archive.

## Functional Areas

- **Functional Area**: File Processing

## Affected Resources

- **Affected Resource**: File or Directory

## Taxonomy Mappings

- **Taxonomy Mapping**:

  Taxonomy Name: PLOVER

  - **Entry Name**: //multiple/leading/slash ('multiple leading slash')
- **Taxonomy Mapping**:

  Taxonomy Name: Software Fault Patterns

  - **Entry ID**: SFP16
  - **Entry Name**: Path Traversal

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
  - **Modification Comment**: updated Relationships, Taxonomy_Mappings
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
  - **Modification Comment**: updated Applicable_Platforms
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
  - **Modification Comment**: updated Affected_Resources, Functional_Areas
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-12-11
  - **Modification Version**: 4.19
  - **Modification ReleaseDate**: 2025-12-11
  - **Modification Comment**: updated Weakness_Ordinalities
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2026-10-28
  - **Modification Version**: 5.0
  - **Modification ReleaseDate**: 2026-10-28
  - **Modification Comment**: updated Relationships
- **Contribution**:

  Type: Content

  - **Contribution Name**: Anonymous External Contributor
  - **Contribution Date**: 2026-04-15
  - **Contribution Version**: 5.0
  - **Contribution ReleaseDate**: 2026-10-28
  - **Contribution Comment**: Suggested CanPrecede Relationship to CWE-601
- **Previous Entry Name**:

  Date: 2008-04-11

  Path Issue - Multiple Leading Slash - //multiple/leading/slash

---

© 2006–2026, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. Reproduced under the [CWE Terms of Use](https://cwe.mitre.org/about/termsofuse.html); entry text unchanged. Source: <https://cwe.mitre.org/data/definitions/50.html>
