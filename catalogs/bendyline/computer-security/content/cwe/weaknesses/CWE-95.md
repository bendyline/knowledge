---
id: "cwe-95"
title: "CWE-95: Improper Neutralization of Directives in Dynamically Evaluated Code"
aliases:
  - "CWE-95"
  - "Eval Injection"
cwe:
  id: 95
  kind: "weakness"
  abstraction: "Variant"
  status: "Incomplete"
---

# CWE-95: Improper Neutralization of Directives in Dynamically Evaluated Code

The product receives input from an upstream component, but it does not neutralize or incorrectly neutralizes code syntax before using the input in a dynamic evaluation call (e.g. "eval").

| Field | Value |
| --- | --- |
| CWE | CWE-95 |
| Kind | Weakness |
| Abstraction | Variant |
| Structure | Simple |
| Status | Incomplete |
| Diagram | [Diagram](https://cwe.mitre.org/data/images/CWE-95-Diagram.png) |
| Catalog | CWE 5.1 (2026-12-16) |

## Related Weaknesses

- ChildOf [CWE-94](CWE-94.md) (View ID 1000, Ordinal Primary)

## Weakness Ordinalities

- **Weakness Ordinality**: - **Ordinality**: Primary

## Applicable Platforms

- **Language**: Name: Java; Prevalence: Undetermined
- **Language**: Name: JavaScript; Prevalence: Undetermined
- **Language**: Name: Python; Prevalence: Undetermined
- **Language**: Name: Perl; Prevalence: Undetermined
- **Language**: Name: PHP; Prevalence: Undetermined
- **Language**: Name: Ruby; Prevalence: Undetermined
- **Language**: Class: Interpreted; Prevalence: Undetermined
- **Technology**: Name: AI/ML; Prevalence: Often

## Alternate Terms

### Alternate Term 1 (Eval Injection)

**Term**: Eval Injection

**Role**: Common-Name

**Role**: Attack-Focused

## Modes of Introduction

### Introduction 1

**Phase**: Implementation

**Note**: REALIZATION: This weakness is caused during implementation of an architectural security tactic.

### Introduction 2

**Phase**: Implementation

**Note**: This weakness is prevalent in handler/dispatch procedures that might want to invoke a large number of functions, or set a large number of variables.

## Likelihood of Exploit

Medium

## Common Consequences

### Consequence 1

**Scope**: Confidentiality

**Impact**: Read Files or Directories

**Impact**: Read Application Data

**Note**: The injected code could access restricted data / files.

### Consequence 2

**Scope**: Access Control

**Impact**: Bypass Protection Mechanism

**Note**: In some cases, injectable code controls authentication; this may lead to a remote vulnerability.

### Consequence 3

**Scope**: Access Control

**Impact**: Gain Privileges or Assume Identity

**Note**: Injected code can access resources that the attacker is directly prevented from accessing.

### Consequence 4

**Scope**: Integrity

**Scope**: Confidentiality

**Scope**: Availability

**Scope**: Other

**Impact**: Execute Unauthorized Code or Commands

**Note**: Code injection attacks can lead to loss of data integrity in nearly all cases as the control-plane data injected is always incidental to data recall or writing. Additionally, code injection can often result in the execution of arbitrary code or at least modify what code can be executed.

### Consequence 5

**Scope**: Non-Repudiation

**Impact**: Hide Activities

**Note**: Often the actions performed by injected control code are unlogged.

## Detection Methods

### Detection Method 1 (DM-14)

Detection Method ID: DM-14

**Method**: Automated Static Analysis

Automated static analysis, commonly referred to as Static Application Security Testing (SAST), can find some instances of this weakness by analyzing source code (or binary/compiled code) without having to execute it. Typically, this is done by building a model of data flow and control flow, then searching for potentially-vulnerable patterns that connect "sources" (origins of input) with "sinks" (destinations where the data interacts with external components, a lower layer such as the OS, etc.)

**Effectiveness**: High

## Potential Mitigations

### Mitigation 1

**Phase**: Architecture and Design

**Phase**: Implementation

**Strategy**: Refactoring

If possible, refactor your code so that it does not need to use eval() at all.

### Mitigation 2 (MIT-5)

Mitigation ID: MIT-5

**Phase**: Implementation

**Strategy**: Input Validation

Assume all input is malicious. Use an "accept known good" input validation strategy, i.e., use a list of acceptable inputs that strictly conform to specifications. Reject any input that does not strictly conform to specifications, or transform it into something that does.

When performing input validation, consider all potentially relevant properties, including length, type of input, the full range of acceptable values, missing or extra inputs, syntax, consistency across related fields, and conformance to business rules. As an example of business rule logic, "boat" may be syntactically valid because it only contains alphanumeric characters, but it is not valid if the input is only expected to contain colors such as "red" or "blue."

Do not rely exclusively on looking for malicious or malformed inputs. This is likely to miss at least one undesirable input, especially if the code's environment changes. This can give attackers enough room to bypass the intended validation. However, denylists can be useful for detecting potential attacks or determining which inputs are so malformed that they should be rejected outright.

### Mitigation 3

**Phase**: Implementation

Inputs should be decoded and canonicalized to the application's current internal representation before being validated (CWE-180, CWE-181). Make sure that your application does not inadvertently decode the same input twice (CWE-174). Such errors could be used to bypass allowlist schemes by introducing dangerous inputs after they have been checked. Use libraries such as the OWASP ESAPI Canonicalization control.

Consider performing repeated canonicalization until your input does not change any more. This will avoid double-decoding and similar scenarios, but it might inadvertently modify inputs that are allowed to contain properly-encoded dangerous content.

### Mitigation 4

**Phase**: Implementation

For Python programs, it is frequently encouraged to use the ast.literal_eval() function instead of eval, since it is intentionally designed to avoid executing code. However, an adversary could still cause excessive memory or stack consumption via deeply nested structures \[REF-1372\], so the python documentation discourages use of ast.literal_eval() on untrusted data \[REF-1373\].

**Effectiveness**: Discouraged Common Practice

## Demonstrative Examples

### Demonstrative Example 1 (DX-31)

Demonstrative Example ID: DX-31

edit-config.pl: This CGI script is used to modify settings in a configuration file.

*Bad code (Perl):*

```perl
use CGI qw(:standard);

sub config_file_add_key {
  my ($fname, $key, $arg) = @_;
  # code to add a field/key to a file goes here
}

sub config_file_set_key {
  my ($fname, $key, $arg) = @_;
  # code to set key to a particular file goes here
}

sub config_file_delete_key {
  my ($fname, $key, $arg) = @_;
  # code to delete key from a particular file goes here
}

sub handleConfigAction {
  my ($fname, $action) = @_;
  my $key = param('key');
  my $val = param('val');
  # this is super-efficient code, especially if you have to invoke
  # any one of dozens of different functions!
  
  my $code = "config_file_$action_key(\$fname, \$key, \$val);";
  eval($code);
}

$configfile = "/home/cwe/config.txt";
print header;
if (defined(param('action'))) {
  handleConfigAction($configfile, param('action'));
}
else {
  print "No action specified!\n";
}
```

The script intends to take the 'action' parameter and invoke one of a variety of functions based on the value of that parameter - config_file_add_key(), config_file_set_key(), or config_file_delete_key(). It could set up a conditional to invoke each function separately, but eval() is a powerful way of doing the same thing in fewer lines of code, especially when a large number of functions or variables are involved. Unfortunately, in this case, the attacker can provide other values in the action parameter, such as:

*Attack code:*

```
add_key(",","); system("/bin/ls");
```

This would produce the following string in handleConfigAction():

*Result code:*

```
config_file_add_key(",","); system("/bin/ls");
```

Any arbitrary Perl code could be added after the attacker has "closed off" the construction of the original function call, in order to prevent parsing errors from causing the malicious eval() to fail before the attacker's payload is activated. This particular manipulation would fail after the system() call, because the "\_key(\\\$fname, \\\$key, \\\$val)" portion of the string would cause an error, but this is irrelevant to the attack because the payload has already been activated.

### Demonstrative Example 2 (DX-156)

Demonstrative Example ID: DX-156

This simple python3 script asks a user to supply a comma-separated list of numbers as input and adds them together.

*Bad code (Python):*

```python
def main():

  sum = 0
   try:
  
    numbers = eval(input("Enter a comma-separated list of numbers: "))
 except SyntaxError:
  
    print("Error: invalid input")
     return
 for num in numbers:
  
    sum = sum + num
 print(f"Sum of {numbers} = {sum}")
 main()
```

The eval() function can take the user-supplied list and convert it into a Python list object, therefore allowing the programmer to use list comprehension methods to work with the data. However, if code is supplied to the eval() function, it will execute that code. For example, a malicious user could supply the following string:

*Attack code:*

```
__import__('subprocess').getoutput('rm -r *')
```

This would delete all the files in the current directory. For this reason, it is not recommended to use eval() with untrusted input.

A way to accomplish this without the use of eval() is to apply an integer conversion on the input within a try/except block. If the user-supplied input is not numeric, this will raise a ValueError. By avoiding eval(), there is no opportunity for the input string to be executed as code.

*Good code (Python):*

```python
def main():

  sum = 0
   numbers = input("Enter a comma-separated list of numbers: ").split(",")
   try:
  
    for num in numbers:
    
      sum = sum + int(num)
 print(f"Sum of {numbers} = {sum}")
 except ValueError:
  
    print("Error: invalid input")
 main()
```

An alternative, commonly-cited mitigation for this kind of weakness is to use the ast.literal_eval() function, since it is intentionally designed to avoid executing code. However, an adversary could still cause excessive memory or stack consumption via deeply nested structures \[REF-1372\], so the python documentation discourages use of ast.literal_eval() on untrusted data \[REF-1373\].

## Observed Examples

- [CVE-2024-4181](https://www.cve.org/CVERecord?id=CVE-2024-4181): Framework for LLM applications allows eval injection via a crafted response from a hosting provider.
- [CVE-2022-2054](https://www.cve.org/CVERecord?id=CVE-2022-2054): Python compiler uses eval() to execute malicious strings as Python code.
- [CVE-2021-22204](../../vulnrichment/2021/CVE-2021-22204.md): Chain: regex in EXIF processor code does not correctly determine where a string ends (CWE-625), enabling eval injection (CWE-95), as exploited in the wild per CISA KEV.
- [CVE-2021-22205](../../vulnrichment/2021/CVE-2021-22205.md): Chain: backslash followed by a newline can bypass a validation step (CWE-20), leading to eval injection (CWE-95), as exploited in the wild per CISA KEV.
- [CVE-2008-5071](https://www.cve.org/CVERecord?id=CVE-2008-5071): Eval injection in PHP program.
- [CVE-2002-1750](https://www.cve.org/CVERecord?id=CVE-2002-1750): Eval injection in Perl program.
- [CVE-2008-5305](https://www.cve.org/CVERecord?id=CVE-2008-5305): Eval injection in Perl program using an ID that should only contain hyphens and numbers.
- [CVE-2002-1752](https://www.cve.org/CVERecord?id=CVE-2002-1752): Direct code injection into Perl eval function.
- [CVE-2002-1753](https://www.cve.org/CVERecord?id=CVE-2002-1753): Eval injection in Perl program.
- [CVE-2005-1527](https://www.cve.org/CVERecord?id=CVE-2005-1527): Direct code injection into Perl eval function.
- [CVE-2005-2837](https://www.cve.org/CVERecord?id=CVE-2005-2837): Direct code injection into Perl eval function.
- [CVE-2005-1921](https://www.cve.org/CVERecord?id=CVE-2005-1921): MFV. code injection into PHP eval statement using nested constructs that should not be nested.
- [CVE-2005-2498](https://www.cve.org/CVERecord?id=CVE-2005-2498): MFV. code injection into PHP eval statement using nested constructs that should not be nested.
- [CVE-2005-3302](https://www.cve.org/CVERecord?id=CVE-2005-3302): Code injection into Python eval statement from a field in a formatted file.
- [CVE-2007-1253](https://www.cve.org/CVERecord?id=CVE-2007-1253): Eval injection in Python program.
- [CVE-2001-1471](https://www.cve.org/CVERecord?id=CVE-2001-1471): Chain: Resultant eval injection. An invalid value prevents initialization of variables, which can be modified by attacker and later injected into PHP eval statement.

## Taxonomy Mappings

- **Taxonomy Mapping**:

  Taxonomy Name: PLOVER

  - **Entry Name**: Direct Dynamic Code Evaluation ('Eval Injection')
- **Taxonomy Mapping**:

  Taxonomy Name: OWASP Top Ten 2007

  - **Entry ID**: A3
  - **Entry Name**: Malicious File Execution
  - **Mapping Fit**: CWE More Specific
- **Taxonomy Mapping**:

  Taxonomy Name: OWASP Top Ten 2004

  - **Entry ID**: A6
  - **Entry Name**: Injection Flaws
  - **Mapping Fit**: CWE More Specific
- **Taxonomy Mapping**:

  Taxonomy Name: Software Fault Patterns

  - **Entry ID**: SFP24
  - **Entry Name**: Tainted input to command
- **Taxonomy Mapping**:

  Taxonomy Name: SEI CERT Perl Coding Standard

  - **Entry ID**: IDS35-PL
  - **Entry Name**: Do not invoke the eval form with a string argument
  - **Mapping Fit**: Exact

## Related Attack Patterns

- [CAPEC-35](https://capec.mitre.org/data/definitions/35.html)

## References

- Mark Dowd, John McDonald, Justin Schuh. The Art of Software Security Assessment. 1st Edition. Addison Wesley. 2006 Section: Chapter 18, "Inline Evaluation", Page 1095. [REF-62]
- How ast.literal_eval can cause memory exhaustion. Reddit. 2022. --12. ---14 <https://www.reddit.com/r/learnpython/comments/zmbhcf/how_astliteral_eval_can_cause_memory_exhaustion/> (accessed 2023-11-03) [REF-1372]
- ast - Abstract Syntax Trees. Python. 2023. --11. ---02 <https://docs.python.org/3/library/ast.html#ast.literal_eval> (accessed 2023-11-03) Section: ast.literal_eval(node_or_string). [REF-1373]

## Mapping Notes

- **Usage**: Allowed
- **Rationale**: This CWE entry is at the Variant level of abstraction, which is a preferred level of abstraction for mapping to the root causes of vulnerabilities.
- **Comments**: Carefully read both the name and description to ensure that this mapping is an appropriate fit. Do not try to 'force' a mapping to a lower-level Base/Variant simply to comply with this preferred level of abstraction.
- **Reasons**: - **Reason**: Type: Acceptable-Use

## Notes

- **Note**:

  Type: Other

  Factors: special character errors can play a role in increasing the variety of code that can be injected, although some vulnerabilities do not require special characters at all, e.g. when a single function without arguments can be referenced and a terminator character is not necessary.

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

  - **Modification Organization**: Veracode
  - **Modification Date**: 2008-08-15
  - **Modification Version**: 1.0
  - **Modification ReleaseDate**: 2008-09-09
  - **Modification Comment**: Suggested OWASP Top Ten 2004 mapping
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2008-09-08
  - **Modification Version**: 1.0
  - **Modification ReleaseDate**: 2008-09-09
  - **Modification Comment**: updated Applicable_Platforms, Description, Modes_of_Introduction, Relationships, Other_Notes, Taxonomy_Mappings, Weakness_Ordinalities
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-01-12
  - **Modification Version**: 1.2
  - **Modification ReleaseDate**: 2009-01-12
  - **Modification Comment**: updated Description, Observed_Examples, Other_Notes, Research_Gaps
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-05-27
  - **Modification Version**: 1.4
  - **Modification ReleaseDate**: 2009-05-27
  - **Modification Comment**: updated Alternate_Terms, Applicable_Platforms, Demonstrative_Examples, Description, Name, References
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2010-02-16
  - **Modification Version**: 1.8
  - **Modification ReleaseDate**: 2010-02-16
  - **Modification Comment**: updated Potential_Mitigations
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
  - **Modification Comment**: updated Common_Consequences, Demonstrative_Examples, References, Relationships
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
  - **Modification Comment**: updated Observed_Examples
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
  - **Modification Comment**: updated Causal_Nature, Modes_of_Introduction, References, Relationships, Taxonomy_Mappings
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2019-01-03
  - **Modification Version**: 3.2
  - **Modification ReleaseDate**: 2019-01-03
  - **Modification Comment**: updated Taxonomy_Mappings
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2019-06-20
  - **Modification Version**: 3.3
  - **Modification ReleaseDate**: 2019-06-20
  - **Modification Comment**: updated Type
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
  - **Modification Comment**: updated Potential_Mitigations
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2021-03-15
  - **Modification Version**: 4.4
  - **Modification ReleaseDate**: 2021-03-15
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
  - **Modification Date**: 2022-06-28
  - **Modification Version**: 4.8
  - **Modification ReleaseDate**: 2022-06-28
  - **Modification Comment**: updated Observed_Examples
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2022-10-13
  - **Modification Version**: 4.9
  - **Modification ReleaseDate**: 2022-10-13
  - **Modification Comment**: updated Observed_Examples
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2023-01-31
  - **Modification Version**: 4.10
  - **Modification ReleaseDate**: 2023-01-31
  - **Modification Comment**: updated Demonstrative_Examples, Description
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2023-04-27
  - **Modification Version**: 4.11
  - **Modification ReleaseDate**: 2023-04-27
  - **Modification Comment**: updated Demonstrative_Examples, Detection_Factors, Relationships, Time_of_Introduction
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
  - **Modification Comment**: updated Demonstrative_Examples, Potential_Mitigations, References
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2024-07-16
  - **Modification Version**: 4.15
  - **Modification ReleaseDate**: 2024-07-16
  - **Modification Comment**: updated Applicable_Platforms, Observed_Examples
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-04-03
  - **Modification Version**: 4.17
  - **Modification ReleaseDate**: 2025-04-03
  - **Modification Comment**: updated Common_Consequences, Description, Diagram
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
  - **Modification Date**: 2026-04-30
  - **Modification Version**: 4.20
  - **Modification ReleaseDate**: 2026-04-30
  - **Modification Comment**: updated Applicable_Platforms, Potential_Mitigations, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2026-10-28
  - **Modification Version**: 5.0
  - **Modification ReleaseDate**: 2026-10-28
  - **Modification Comment**: updated Alternate_Terms, Name, Observed_Examples
- **Previous Entry Name**:

  Date: 2008-04-11

  Direct Dynamic Code Evaluation ('Eval Injection')
- **Previous Entry Name**:

  Date: 2009-05-27

  Insufficient Control of Directives in Dynamically Evaluated Code (aka 'Eval Injection')
- **Previous Entry Name**:

  Date: 2010-06-21

  Improper Sanitization of Directives in Dynamically Evaluated Code ('Eval Injection')
- **Previous Entry Name**:

  Date: 2026-10-28

  Improper Neutralization of Directives in Dynamically Evaluated Code ('Eval Injection')

---

© 2006–2026, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. Reproduced under the [CWE Terms of Use](https://cwe.mitre.org/about/termsofuse.html); entry text unchanged. Source: <https://cwe.mitre.org/data/definitions/95.html>
