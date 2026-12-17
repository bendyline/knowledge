---
id: "cwe-41"
title: "CWE-41: Improper Resolution of Path Equivalence"
aliases:
  - "CWE-41"
cwe:
  id: 41
  kind: "weakness"
  abstraction: "Base"
  status: "Incomplete"
---

# CWE-41: Improper Resolution of Path Equivalence

The product is vulnerable to file system contents disclosure through path equivalence. Path equivalence involves the use of special characters in file and directory names. The associated manipulations are intended to generate multiple names for the same object.

| Field | Value |
| --- | --- |
| CWE | CWE-41 |
| Kind | Weakness |
| Abstraction | Base |
| Structure | Simple |
| Status | Incomplete |
| Catalog | CWE 5.0 (2026-10-28) |

## Extended Description

Path equivalence is usually employed in order to circumvent access controls expressed using an incomplete set of file name or file path representations. This is different from path traversal, wherein the manipulations are performed to generate a name for a different object.

## Related Weaknesses

- ChildOf [CWE-706](CWE-706.md) (View ID 1000, Ordinal Primary)
- CanPrecede [CWE-863](CWE-863.md) (View ID 1000)
- CanPrecede [CWE-1390](CWE-1390.md) (View ID 1000)

## Weakness Ordinalities

- **Weakness Ordinality**: - **Ordinality**: Primary

## Applicable Platforms

- **Language**: Class: Not Language-Specific; Prevalence: Undetermined

## Modes of Introduction

### Introduction 1

**Phase**: Implementation

## Common Consequences

### Consequence 1

**Scope**: Confidentiality

**Scope**: Integrity

**Scope**: Access Control

**Impact**: Read Files or Directories

**Impact**: Modify Files or Directories

**Impact**: Bypass Protection Mechanism

**Note**: An attacker may be able to traverse the file system to unintended locations and read or overwrite the contents of unexpected files. If the files are used for a security mechanism than an attacker may be able to bypass the mechanism.

## Detection Methods

### Detection Method 1

**Method**: Automated Static Analysis - Binary or Bytecode

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Cost effective for partial coverage:

- Bytecode Weakness Analysis - including disassembler + source code weakness analysis

**Effectiveness**: SOAR Partial

### Detection Method 2

**Method**: Manual Static Analysis - Binary or Bytecode

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Cost effective for partial coverage:

- Binary / Bytecode disassembler - then use manual analysis for vulnerabilities & anomalies

**Effectiveness**: SOAR Partial

### Detection Method 3

**Method**: Dynamic Analysis with Automated Results Interpretation

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Cost effective for partial coverage:

- Web Application Scanner
- Web Services Scanner
- Database Scanners

**Effectiveness**: SOAR Partial

### Detection Method 4

**Method**: Dynamic Analysis with Manual Results Interpretation

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Cost effective for partial coverage:

- Fuzz Tester
- Framework-based Fuzzer

**Effectiveness**: SOAR Partial

### Detection Method 5

**Method**: Manual Static Analysis - Source Code

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Highly cost effective:

- Focused Manual Spotcheck - Focused manual analysis of source
- Manual Source Code Review (not inspections)

**Effectiveness**: High

### Detection Method 6

**Method**: Automated Static Analysis - Source Code

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Cost effective for partial coverage:

- Source code Weakness Analyzer
- Context-configured Source Code Weakness Analyzer

**Effectiveness**: SOAR Partial

### Detection Method 7

**Method**: Architecture or Design Review

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Highly cost effective:

- Formal Methods / Correct-By-Construction

Cost effective for partial coverage:

- Inspection (IEEE 1028 standard) (can apply to requirements, design, source code, etc.)

**Effectiveness**: High

## Potential Mitigations

### Mitigation 1 (MIT-5)

Mitigation ID: MIT-5

**Phase**: Implementation

**Strategy**: Input Validation

Assume all input is malicious. Use an "accept known good" input validation strategy, i.e., use a list of acceptable inputs that strictly conform to specifications. Reject any input that does not strictly conform to specifications, or transform it into something that does.

When performing input validation, consider all potentially relevant properties, including length, type of input, the full range of acceptable values, missing or extra inputs, syntax, consistency across related fields, and conformance to business rules. As an example of business rule logic, "boat" may be syntactically valid because it only contains alphanumeric characters, but it is not valid if the input is only expected to contain colors such as "red" or "blue."

Do not rely exclusively on looking for malicious or malformed inputs. This is likely to miss at least one undesirable input, especially if the code's environment changes. This can give attackers enough room to bypass the intended validation. However, denylists can be useful for detecting potential attacks or determining which inputs are so malformed that they should be rejected outright.

### Mitigation 2 (MIT-30)

Mitigation ID: MIT-30

**Phase**: Implementation

**Strategy**: Output Encoding

Use and specify an output encoding that can be handled by the downstream component that is reading the output. Common encodings include ISO-8859-1, UTF-7, and UTF-8. When an encoding is not specified, a downstream component may choose a different encoding, either by assuming a default encoding or automatically inferring which encoding is being used, which can be erroneous. When the encodings are inconsistent, the downstream component might treat some character or byte sequences as special, even if they are not special in the original encoding. Attackers might then be able to exploit this discrepancy and conduct injection attacks; they even might be able to bypass protection mechanisms that assume the original encoding is also being used by the downstream component.

### Mitigation 3 (MIT-20)

Mitigation ID: MIT-20

**Phase**: Implementation

**Strategy**: Input Validation

Inputs should be decoded and canonicalized to the application's current internal representation before being validated (CWE-180). Make sure that the application does not decode the same input twice (CWE-174). Such errors could be used to bypass allowlist validation schemes by introducing dangerous inputs after they have been checked.

## Observed Examples

- [CVE-2000-1114](https://www.cve.org/CVERecord?id=CVE-2000-1114): Source code disclosure using trailing dot
- [CVE-2002-1986](https://www.cve.org/CVERecord?id=CVE-2002-1986): Source code disclosure using trailing dot
- [CVE-2004-2213](https://www.cve.org/CVERecord?id=CVE-2004-2213): Source code disclosure using trailing dot (CWE-42) or trailing encoded space "%20" (CWE-46)
- [CVE-2005-3293](https://www.cve.org/CVERecord?id=CVE-2005-3293): Source code disclosure using trailing null (CWE-158) or trailing dot (CWE-42).
- [CVE-2004-0061](https://www.cve.org/CVERecord?id=CVE-2004-0061): Bypass directory access restrictions using trailing dot in URL
- [CVE-2000-1133](https://www.cve.org/CVERecord?id=CVE-2000-1133): Bypass directory access restrictions using trailing dot in URL
- [CVE-2001-1386](https://www.cve.org/CVERecord?id=CVE-2001-1386): Bypass check for ".lnk" extension using ".lnk."
- [CVE-2001-0693](https://www.cve.org/CVERecord?id=CVE-2001-0693): Source disclosure via trailing encoded space "%20"
- [CVE-2001-0778](https://www.cve.org/CVERecord?id=CVE-2001-0778): Source disclosure via trailing encoded space "%20"
- [CVE-2001-1248](https://www.cve.org/CVERecord?id=CVE-2001-1248): Source disclosure via trailing encoded space "%20"
- [CVE-2004-0280](https://www.cve.org/CVERecord?id=CVE-2004-0280): Source disclosure via trailing encoded space "%20"
- [CVE-2005-0622](https://www.cve.org/CVERecord?id=CVE-2005-0622): Source disclosure via trailing encoded space "%20"
- [CVE-2005-1656](https://www.cve.org/CVERecord?id=CVE-2005-1656): Source disclosure via trailing encoded space "%20"
- [CVE-2002-1603](https://www.cve.org/CVERecord?id=CVE-2002-1603): Source disclosure via trailing encoded space "%20"
- [CVE-2001-0054](https://www.cve.org/CVERecord?id=CVE-2001-0054): Multi-Factor Vulnerability (MFV). directory traversal and other issues in FTP server using Web encodings such as "%20"; certain manipulations have unusual side effects.
- [CVE-2002-1451](https://www.cve.org/CVERecord?id=CVE-2002-1451): Trailing space ("+" in query string) leads to source code disclosure.
- [CVE-2000-0293](https://www.cve.org/CVERecord?id=CVE-2000-0293): Filenames with spaces allow arbitrary file deletion when the product does not properly quote them; some overlap with path traversal.
- [CVE-2001-1567](https://www.cve.org/CVERecord?id=CVE-2001-1567): "+" characters in query string converted to spaces before sensitive file/extension (internal space), leading to bypass of access restrictions to the file.
- [CVE-2002-0253](https://www.cve.org/CVERecord?id=CVE-2002-0253): Overlaps infoleak
- [CVE-2001-0446](https://www.cve.org/CVERecord?id=CVE-2001-0446): Application server allows remote attackers to read source code for .jsp files by appending a / to the requested URL.
- [CVE-2004-0334](https://www.cve.org/CVERecord?id=CVE-2004-0334): Bypass Basic Authentication for files using trailing "/"
- [CVE-2001-0893](https://www.cve.org/CVERecord?id=CVE-2001-0893): Read sensitive files with trailing "/"
- [CVE-2001-0892](https://www.cve.org/CVERecord?id=CVE-2001-0892): Web server allows remote attackers to view sensitive files under the document root (such as .htpasswd) via a GET request with a trailing /.
- [CVE-2004-1814](https://www.cve.org/CVERecord?id=CVE-2004-1814): Directory traversal vulnerability in server allows remote attackers to read protected files via .. (dot dot) sequences in an HTTP request.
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
- [CVE-2002-1078](https://www.cve.org/CVERecord?id=CVE-2002-1078): Directory listings in web server using multiple trailing slash
- [CVE-2004-0847](https://www.cve.org/CVERecord?id=CVE-2004-0847): web framework for .NET allows remote attackers to bypass authentication for .aspx files in restricted directories via a request containing a (1) "\\" (backslash) or (2) "%5C" (encoded backslash)
- [CVE-2000-0004](https://www.cve.org/CVERecord?id=CVE-2000-0004): Server allows remote attackers to read source code for executable files by inserting a . (dot) into the URL.
- [CVE-2002-0304](https://www.cve.org/CVERecord?id=CVE-2002-0304): Server allows remote attackers to read password-protected files via a /./ in the HTTP request.
- [CVE-1999-1083](https://www.cve.org/CVERecord?id=CVE-1999-1083): Possibly (could be a cleansing error)
- [CVE-2004-0815](https://www.cve.org/CVERecord?id=CVE-2004-0815): "/./////etc" cleansed to ".///etc" then "/etc"
- [CVE-2002-0112](https://www.cve.org/CVERecord?id=CVE-2002-0112): Server allows remote attackers to view password protected files via /./ in the URL.
- [CVE-2004-0696](https://www.cve.org/CVERecord?id=CVE-2004-0696): List directories using desired path and "\*"
- [CVE-2002-0433](https://www.cve.org/CVERecord?id=CVE-2002-0433): List files in web server using "\*.ext"
- [CVE-2001-1152](https://www.cve.org/CVERecord?id=CVE-2001-1152): Proxy allows remote attackers to bypass denylist restrictions and connect to unauthorized web servers by modifying the requested URL, including (1) a // (double slash), (2) a /SUBDIR/.. where the desired file is in the parentdir, (3) a /./, or (4) URL-encoded characters.
- [CVE-2000-0191](https://www.cve.org/CVERecord?id=CVE-2000-0191): application check access for restricted URL before canonicalization
- [CVE-2005-1366](https://www.cve.org/CVERecord?id=CVE-2005-1366): CGI source disclosure using "dirname/../cgi-bin"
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

  - **Entry Name**: Path Equivalence
- **Taxonomy Mapping**:

  Taxonomy Name: CERT C Secure Coding

  - **Entry ID**: FIO02-C
  - **Entry Name**: Canonicalize path names originating from untrusted sources

## Related Attack Patterns

- [CAPEC-3](https://capec.mitre.org/data/definitions/3.html)

## References

- Gregory Larsen, E. Kenneth Hong Fong, David A. Wheeler, Rama S. Moorthy. State-of-the-Art Resources (SOAR) for Software Vulnerability Detection, Test, and Evaluation. 2014. --07 <https://www.ida.org/-/media/feature/publications/s/st/stateoftheart-resources-soar-for-software-vulnerability-detection-test-and-evaluation/p-5061.ashx> (accessed 2025-09-05) [REF-1479]

## Mapping Notes

- **Usage**: Allowed
- **Rationale**: This CWE entry is at the Base level of abstraction, which is a preferred level of abstraction for mapping to the root causes of vulnerabilities.
- **Comments**: Carefully read both the name and description to ensure that this mapping is an appropriate fit. Do not try to 'force' a mapping to a lower-level Base/Variant simply to comply with this preferred level of abstraction.
- **Reasons**: - **Reason**: Type: Acceptable-Use

## Notes

- **Note**:

  Type: Relationship

  Some of these manipulations could be effective in path traversal issues, too.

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
  - **Modification Comment**: updated Potential_Mitigations, Time_of_Introduction
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2008-09-08
  - **Modification Version**: 1.0
  - **Modification ReleaseDate**: 2008-09-09
  - **Modification Comment**: updated Relationships, Other_Notes, Taxonomy_Mappings, Type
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
  - **Modification Comment**: updated Relationships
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
  - **Modification Date**: 2009-07-27
  - **Modification Version**: 1.5
  - **Modification ReleaseDate**: 2009-07-27
  - **Modification Comment**: updated Potential_Mitigations
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2011-03-29
  - **Modification Version**: 1.12
  - **Modification ReleaseDate**: 2011-03-30
  - **Modification Comment**: updated Other_Notes, Potential_Mitigations, Relationship_Notes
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
  - **Modification Comment**: updated Common_Consequences, Observed_Examples, Relationships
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
  - **Modification Comment**: updated Detection_Factors, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2017-11-08
  - **Modification Version**: 3.0
  - **Modification ReleaseDate**: 2017-11-08
  - **Modification Comment**: updated Affected_Resources, Applicable_Platforms, Relationships, Taxonomy_Mappings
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
  - **Modification Comment**: updated Potential_Mitigations, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2020-06-25
  - **Modification Version**: 4.1
  - **Modification ReleaseDate**: 2020-06-25
  - **Modification Comment**: updated Observed_Examples, Potential_Mitigations, Relationships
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
  - **Modification Date**: 2024-02-29
  - **Modification Version**: 4.14
  - **Modification ReleaseDate**: 2024-02-29
  - **Modification Comment**: updated Observed_Examples
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-09-09
  - **Modification Version**: 4.18
  - **Modification ReleaseDate**: 2025-09-09
  - **Modification Comment**: updated Detection_Factors, Functional_Areas, References
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-12-11
  - **Modification Version**: 4.19
  - **Modification ReleaseDate**: 2025-12-11
  - **Modification Comment**: updated Observed_Examples, Relationships, Weakness_Ordinalities
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2026-10-28
  - **Modification Version**: 5.0
  - **Modification ReleaseDate**: 2026-10-28
  - **Modification Comment**: updated Observed_Examples, Relationships
- **Previous Entry Name**:

  Date: 2008-04-11

  Path Equivalence
- **Previous Entry Name**:

  Date: 2009-05-27

  Failure to Resolve Path Equivalence

---

© 2006–2026, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. Reproduced under the [CWE Terms of Use](https://cwe.mitre.org/about/termsofuse.html); entry text unchanged. Source: <https://cwe.mitre.org/data/definitions/41.html>
