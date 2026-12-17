---
id: "cwe-93"
title: "CWE-93: Improper Neutralization of CRLF Sequences"
aliases:
  - "CWE-93"
  - "CRLF Injection"
cwe:
  id: 93
  kind: "weakness"
  abstraction: "Base"
  status: "Draft"
---

# CWE-93: Improper Neutralization of CRLF Sequences

The product uses CRLF (carriage return line feeds) as a special element, e.g. to separate lines or records, but it does not neutralize or incorrectly neutralizes CRLF sequences from inputs.

| Field | Value |
| --- | --- |
| CWE | CWE-93 |
| Kind | Weakness |
| Abstraction | Base |
| Structure | Simple |
| Status | Draft |
| Diagram | [Diagram](https://cwe.mitre.org/data/images/CWE-93-Diagram.png) |
| Catalog | CWE 5.0 (2026-10-28) |

## Related Weaknesses

- ChildOf [CWE-74](CWE-74.md) (View ID 1000, Ordinal Primary)
- CanPrecede [CWE-117](CWE-117.md) (View ID 1000)

## Weakness Ordinalities

- **Weakness Ordinality**: - **Ordinality**: Primary

## Applicable Platforms

- **Language**: Class: Not Language-Specific; Prevalence: Undetermined

## Alternate Terms

### Alternate Term 1 (CRLF Injection)

**Term**: CRLF Injection

**Role**: Common-Name

**Role**: Attack-Focused

## Modes of Introduction

### Introduction 1

**Phase**: Implementation

**Note**: REALIZATION: This weakness is caused during implementation of an architectural security tactic.

## Common Consequences

### Consequence 1

**Scope**: Integrity

**Impact**: Modify Application Data

## Detection Methods

### Detection Method 1 (DM-14)

Detection Method ID: DM-14

**Method**: Automated Static Analysis

Automated static analysis, commonly referred to as Static Application Security Testing (SAST), can find some instances of this weakness by analyzing source code (or binary/compiled code) without having to execute it. Typically, this is done by building a model of data flow and control flow, then searching for potentially-vulnerable patterns that connect "sources" (origins of input) with "sinks" (destinations where the data interacts with external components, a lower layer such as the OS, etc.)

**Effectiveness**: High

## Potential Mitigations

### Mitigation 1

**Phase**: Implementation

Avoid using CRLF as a special sequence.

### Mitigation 2

**Phase**: Implementation

Appropriately filter or quote CRLF sequences in user-controlled input.

## Demonstrative Examples

### Demonstrative Example 1 (DX-224)

Demonstrative Example ID: DX-224

The following code segment reads the name of the author of a weblog entry, author, from an HTTP request and sets it in a cookie header of an HTTP response.

*Bad code (Java):*

```java
String author = request.getParameter(AUTHOR_PARAM);
...
Cookie cookie = new Cookie("author", author);
cookie.setMaxAge(cookieExpiration);
response.addCookie(cookie);
```

Assuming a string consisting of standard alpha-numeric characters, such as "Jane Smith", is submitted in the request the HTTP response including this cookie might take the following form:

*Result code:*

```
HTTP/1.1 200 OK
...
Set-Cookie: author=Jane Smith
...
```

However, because the value of the cookie is composed of unvalidated user input, the response will only maintain this form if the value submitted for AUTHOR_PARAM does not contain any CR and LF characters. If an attacker submits a malicious string, such as

*Attack code:*

```
Wiley Hacker\r\nHTTP/1.1 200 OK\r\n
```

then the HTTP response would be split into two responses of the following form:

*Result code:*

```
HTTP/1.1 200 OK
...
Set-Cookie: author=Wiley Hacker
HTTP/1.1 200 OK
...
```

The second response is completely controlled by the attacker and can be constructed with any header and body content desired. The ability to construct arbitrary HTTP responses permits a variety of resulting attacks, including:

- cross-user defacement
- web and browser cache poisoning
- cross-site scripting
- page hijacking

### Demonstrative Example 2 (DX-236)

Demonstrative Example ID: DX-236

The following code is a workflow job written using YAML. The code attempts to download pull request artifacts, unzip from the artifact called pr.zip and extract the value of the file NR into a variable "pr_number" that will be used later in another job. It attempts to create a github workflow environment variable, writing to \$GITHUB_ENV. The environment variable value is retrieved from an external resource.

*Bad code (Other):*

```other
name: Deploy Preview
jobs:

 deploy:
 
   runs-on: ubuntu-latest
    steps:
   
     - name: 'Download artifact'
      uses: actions/github-script
      with:
     
       script: |
       
         var artifacts = await github.actions.listWorkflowRunArtifacts({
         
           owner: context.repo.owner,
            repo: context.repo.repo,
            run_id: ${{ github.event.workflow_run.id }},
});
          var matchPrArtifact = artifacts.data.artifacts.filter((artifact) => {
         
           return artifact.name == "pr"
})[0];
          var downloadPr = await github.actions.downloadArtifact({
         
           owner: context.repo.owner,
            repo: context.repo.repo,
            artifact_id: matchPrArtifact.id,
            archive_format: 'zip',
});
          var fs = require('fs');
          fs.writeFileSync('${{github.workspace}}/pr.zip', Buffer.from(downloadPr.data));
- run: |
     
       unzip pr.zip
        echo "pr_number=$(cat NR)" >> $GITHUB_ENV
```

The code does not neutralize the value of the file NR, which is attacker controlled because it originates from a pull request that produced pr.zip.

The attacker could escape the existing pr_number and create a new variable using a "\\n" (CWE-93) followed by any environment variable to be added such as:

*Attack code:*

```
\nNODE_OPTIONS="--experimental-modules --experiments-loader=data:text/javascript,console.log('injected code');//"
```

This would result in injecting and running javascript code (CWE-94) on the workflow runner with elevated privileges.

*Good code (Other):*

```other
The code could be modified to validate that the NR file only contains a numeric value, or the code could retrieve the PR number from a more trusted source.
```

### Demonstrative Example 3

If user input data that eventually makes it to a log message isn't checked for CRLF characters, it may be possible for an attacker to forge entries in a log file.

*Bad code (Java):*

```java
logger.info("User's street address: " + request.getParameter("streetAddress"));
```

## Observed Examples

- [CVE-2002-1771](https://www.cve.org/CVERecord?id=CVE-2002-1771): CRLF injection enables spam proxy (add mail headers) using email address or name.
- [CVE-2002-1783](https://www.cve.org/CVERecord?id=CVE-2002-1783): CRLF injection in API function arguments modify headers for outgoing requests.
- [CVE-2004-1513](https://www.cve.org/CVERecord?id=CVE-2004-1513): Spoofed entries in web server log file via carriage returns
- [CVE-2006-4624](https://www.cve.org/CVERecord?id=CVE-2006-4624): Chain: inject fake log entries with fake timestamps using CRLF injection
- [CVE-2005-1951](https://www.cve.org/CVERecord?id=CVE-2005-1951): Chain: Application accepts CRLF in an object ID, allowing HTTP response splitting.
- [CVE-2004-1687](https://www.cve.org/CVERecord?id=CVE-2004-1687): Chain: HTTP response splitting via CRLF in parameter related to URL.

## Taxonomy Mappings

- **Taxonomy Mapping**:

  Taxonomy Name: PLOVER

  - **Entry Name**: CRLF Injection
- **Taxonomy Mapping**:

  Taxonomy Name: OWASP Top Ten 2007

  - **Entry ID**: A2
  - **Entry Name**: Injection Flaws
  - **Mapping Fit**: CWE More Specific
- **Taxonomy Mapping**:

  Taxonomy Name: WASC

  - **Entry ID**: 24
  - **Entry Name**: HTTP Request Splitting
- **Taxonomy Mapping**:

  Taxonomy Name: Software Fault Patterns

  - **Entry ID**: SFP24
  - **Entry Name**: Tainted input to command

## Related Attack Patterns

- [CAPEC-15](https://capec.mitre.org/data/definitions/15.html)
- [CAPEC-81](https://capec.mitre.org/data/definitions/81.html)

## References

- Ulf Harnhammar. CRLF Injection. Bugtraq. 2002. --05. ---07 <http://marc.info/?l=bugtraq&m=102088154213630&w=2> [REF-928]
- Imperva. CRLF Injection <https://www.imperva.com/learn/application-security/crlf-injection//> (accessed 2025-02-21) [REF-1456]
- R00tendo. CRLF injection. 2024. --02. ---25 <https://medium.com/@R00tendo/crlf-injection-ae26521c5e4c> (accessed 2025-02-21) [REF-1457]

## Mapping Notes

- **Usage**: Allowed
- **Rationale**: This CWE entry is at the Base level of abstraction, which is a preferred level of abstraction for mapping to the root causes of vulnerabilities.
- **Comments**: Carefully read both the name and description to ensure that this mapping is an appropriate fit. Do not try to 'force' a mapping to a lower-level Base/Variant simply to comply with this preferred level of abstraction.
- **Reasons**: - **Reason**: Type: Acceptable-Use

## Content History

- **Submission**:

  - **Submission Name**: PLOVER
  - **Submission Date**: 2006-07-19
  - **Submission Version**: Draft 3
  - **Submission ReleaseDate**: 2006-07-19
- **Modification**:

  - **Modification Name**: Sean Eidemiller
  - **Modification Organization**: Cigital
  - **Modification Date**: 2008-07-01
  - **Modification Version**: 1.0
  - **Modification ReleaseDate**: 2008-09-09
  - **Modification Comment**: added/updated demonstrative examples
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
  - **Modification Comment**: updated Relationships, Other_Notes, Taxonomy_Mappings, Weakness_Ordinalities
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-03-10
  - **Modification Version**: 1.3
  - **Modification ReleaseDate**: 2009-03-10
  - **Modification Comment**: updated References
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
  - **Modification Comment**: updated Other_Notes
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-12-28
  - **Modification Version**: 1.7
  - **Modification ReleaseDate**: 2009-12-28
  - **Modification Comment**: updated Likelihood_of_Exploit
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2010-02-16
  - **Modification Version**: 1.8
  - **Modification ReleaseDate**: 2010-02-16
  - **Modification Comment**: updated Related_Attack_Patterns, Taxonomy_Mappings
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2010-04-05
  - **Modification Version**: 1.8.1
  - **Modification ReleaseDate**: 2010-04-05
  - **Modification Comment**: updated Related_Attack_Patterns
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2010-06-21
  - **Modification Version**: 1.9
  - **Modification ReleaseDate**: 2010-06-21
  - **Modification Comment**: updated Description, Name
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
  - **Modification Date**: 2015-12-07
  - **Modification Version**: 2.9
  - **Modification ReleaseDate**: 2015-12-07
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2017-11-08
  - **Modification Version**: 3.0
  - **Modification ReleaseDate**: 2017-11-08
  - **Modification Comment**: updated Applicable_Platforms, Causal_Nature, Likelihood_of_Exploit, Modes_of_Introduction, References, Relationships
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
  - **Modification Date**: 2022-04-28
  - **Modification Version**: 4.7
  - **Modification ReleaseDate**: 2022-04-28
  - **Modification Comment**: updated Research_Gaps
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
  - **Modification Comment**: updated Detection_Factors, Relationships, Time_of_Introduction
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
  - **Modification Date**: 2024-11-19
  - **Modification Version**: 4.16
  - **Modification ReleaseDate**: 2024-11-19
  - **Modification Comment**: updated Demonstrative_Examples
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-04-03
  - **Modification Version**: 4.17
  - **Modification ReleaseDate**: 2025-04-03
  - **Modification Comment**: updated Diagram, References
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-12-11
  - **Modification Version**: 4.19
  - **Modification ReleaseDate**: 2025-12-11
  - **Modification Comment**: updated Demonstrative_Examples, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2026-10-28
  - **Modification Version**: 5.0
  - **Modification ReleaseDate**: 2026-10-28
  - **Modification Comment**: updated Alternate_Terms, Name
- **Previous Entry Name**:

  Date: 2008-04-11

  CRLF Injection
- **Previous Entry Name**:

  Date: 2009-05-27

  Failure to Sanitize CRLF Sequences (aka 'CRLF Injection')
- **Previous Entry Name**:

  Date: 2010-06-21

  Failure to Sanitize CRLF Sequences ('CRLF Injection')
- **Previous Entry Name**:

  Date: 2026-10-28

  Improper Neutralization of CRLF Sequences ('CRLF Injection')

---

© 2006–2026, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. Reproduced under the [CWE Terms of Use](https://cwe.mitre.org/about/termsofuse.html); entry text unchanged. Source: <https://cwe.mitre.org/data/definitions/93.html>
