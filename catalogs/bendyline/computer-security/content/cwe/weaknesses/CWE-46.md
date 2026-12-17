---
id: "cwe-46"
title: "CWE-46: Path Equivalence: 'filename ' (Trailing Space)"
aliases:
  - "CWE-46"
cwe:
  id: 46
  kind: "weakness"
  abstraction: "Variant"
  status: "Incomplete"
---

# CWE-46: Path Equivalence: 'filename ' (Trailing Space)

The product accepts path input in the form of trailing space ('filedir ') without appropriate validation, which can lead to ambiguous path resolution and allow an attacker to traverse the file system to unintended locations or access arbitrary files.

| Field | Value |
| --- | --- |
| CWE | CWE-46 |
| Kind | Weakness |
| Abstraction | Variant |
| Structure | Simple |
| Status | Incomplete |
| Catalog | CWE 5.1 (2026-12-16) |

## Related Weaknesses

- ChildOf [CWE-41](CWE-41.md) (View ID 1000, Ordinal Primary)
- ChildOf [CWE-162](CWE-162.md) (View ID 1000)
- CanPrecede [CWE-289](CWE-289.md) (View ID 1000)

## Weakness Ordinalities

- **Weakness Ordinality**: - **Ordinality**: Resultant

## Applicable Platforms

- **Language**: Class: Not Language-Specific; Prevalence: Undetermined
- **Technology**: Class: Not Technology-Specific; Prevalence: Undetermined
- **Technology**: Class: Web Based; Prevalence: Undetermined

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

- [CVE-2001-0693](https://www.cve.org/CVERecord?id=CVE-2001-0693): Source disclosure via trailing encoded space "%20"
- [CVE-2001-0778](https://www.cve.org/CVERecord?id=CVE-2001-0778): Source disclosure via trailing encoded space "%20"
- [CVE-2001-1248](https://www.cve.org/CVERecord?id=CVE-2001-1248): Source disclosure via trailing encoded space "%20"
- [CVE-2004-0280](https://www.cve.org/CVERecord?id=CVE-2004-0280): Source disclosure via trailing encoded space "%20"
- [CVE-2004-2213](https://www.cve.org/CVERecord?id=CVE-2004-2213): Source code disclosure using trailing dot (CWE-42) or trailing encoded space "%20" (CWE-46)
- [CVE-2005-0622](https://www.cve.org/CVERecord?id=CVE-2005-0622): Source disclosure via trailing encoded space "%20"
- [CVE-2005-1656](https://www.cve.org/CVERecord?id=CVE-2005-1656): Source disclosure via trailing encoded space "%20"
- [CVE-2002-1603](https://www.cve.org/CVERecord?id=CVE-2002-1603): Source disclosure via trailing encoded space "%20"
- [CVE-2001-0054](https://www.cve.org/CVERecord?id=CVE-2001-0054): Multi-Factor Vulnerability (MFV). directory traversal and other issues in FTP server using Web encodings such as "%20"; certain manipulations have unusual side effects.
- [CVE-2002-1451](https://www.cve.org/CVERecord?id=CVE-2002-1451): Trailing space ("+" in query string) leads to source code disclosure.

## Functional Areas

- **Functional Area**: File Processing

## Affected Resources

- **Affected Resource**: File or Directory

## Taxonomy Mappings

- **Taxonomy Mapping**:

  Taxonomy Name: PLOVER

  - **Entry Name**: Trailing Space - 'filedir '
- **Taxonomy Mapping**:

  Taxonomy Name: Software Fault Patterns

  - **Entry ID**: SFP16
  - **Entry Name**: Path Traversal

## Related Attack Patterns

- [CAPEC-649](https://capec.mitre.org/data/definitions/649.html)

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
  - **Modification Comment**: updated Relationships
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
  - **Modification Date**: 2019-06-20
  - **Modification Version**: 3.3
  - **Modification ReleaseDate**: 2019-06-20
  - **Modification Comment**: updated Related_Attack_Patterns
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
  - **Modification Date**: 2023-10-26
  - **Modification Version**: 4.13
  - **Modification ReleaseDate**: 2023-10-26
  - **Modification Comment**: updated Observed_Examples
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
  - **Modification Comment**: updated Applicable_Platforms, Weakness_Ordinalities
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2026-10-28
  - **Modification Version**: 5.0
  - **Modification ReleaseDate**: 2026-10-28
  - **Modification Comment**: updated Observed_Examples
- **Previous Entry Name**:

  Date: 2008-04-11

  Path Issue - Trailing Space - 'filedir '

---

© 2006–2026, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. Reproduced under the [CWE Terms of Use](https://cwe.mitre.org/about/termsofuse.html); entry text unchanged. Source: <https://cwe.mitre.org/data/definitions/46.html>
