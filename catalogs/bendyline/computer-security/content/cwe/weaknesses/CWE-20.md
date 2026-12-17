---
id: "cwe-20"
title: "CWE-20: Improper Input Validation"
aliases:
  - "CWE-20"
cwe:
  id: 20
  kind: "weakness"
  abstraction: "Class"
  status: "Stable"
---

# CWE-20: Improper Input Validation

The product receives input or data, but it does not validate or incorrectly validates that the input has the properties that are required to process the data safely and correctly.

| Field | Value |
| --- | --- |
| CWE | CWE-20 |
| Kind | Weakness |
| Abstraction | Class |
| Structure | Simple |
| Status | Stable |
| Diagram | [Diagram](https://cwe.mitre.org/data/images/CWE-20-Diagram.png) |
| Catalog | CWE 5.1 (2026-12-16) |

## Technical Nuance

Input validation is a frequently-used technique for checking potentially dangerous inputs in order to ensure that the inputs are safe for processing within the code, or when communicating with other components.

Input can consist of:

- raw data - strings, numbers, parameters, file contents, etc.
- metadata - information about the raw data, such as headers or size

Data can be simple or structured. Structured data can be composed of many nested layers, composed of combinations of metadata and raw data, with other simple or structured data.

Many properties of raw data or metadata may need to be validated upon entry into the code, such as:

- specified quantities such as size, length, frequency, price, rate, number of operations, time, etc.
- implied or derived quantities, such as the actual size of a file instead of a specified size
- indexes, offsets, or positions into more complex data structures
- symbolic keys or other elements into hash tables, associative arrays, etc.
- well-formedness, i.e. syntactic correctness - compliance with expected syntax
- lexical token correctness - compliance with rules for what is treated as a token
- specified or derived type - the actual type of the input (or what the input appears to be)
- consistency - between individual data elements, between raw data and metadata, between references, etc.
- conformance to domain-specific rules, e.g. business logic
- equivalence - ensuring that equivalent inputs are treated the same
- authenticity, ownership, or other attestations about the input, e.g. a cryptographic signature to prove the source of the data

Implied or derived properties of data must often be calculated or inferred by the code itself. Errors in deriving properties may be considered a contributing factor to improper input validation.

## Dimensions

- **Dimension**:

  Type: Behavior-Type

  Validation
- **Dimension**:

  Type: Behavior-Property

  Improper
- **Dimension**:

  Type: Input-Type

  Input

## Related Weaknesses

- ChildOf [CWE-707](CWE-707.md) (View ID 1000, Ordinal Primary)
- CanPrecede [CWE-1478](CWE-1478.md) (View ID 1000, Ordinal Primary)
- PeerOf [CWE-345](CWE-345.md) (View ID 1000, Ordinal Primary)
- CanPrecede [CWE-22](CWE-22.md) (View ID 1000)
- CanPrecede [CWE-41](CWE-41.md) (View ID 1000)
- CanPrecede [CWE-74](CWE-74.md) (View ID 1000)
- CanPrecede [CWE-119](CWE-119.md) (View ID 1000)
- CanPrecede [CWE-770](CWE-770.md) (View ID 1000)

## Weakness Ordinalities

- **Weakness Ordinality**: - **Ordinality**: Primary

## Applicable Platforms

- **Language**: Class: Not Language-Specific; Prevalence: Often
- **Language**: Name: Go; Prevalence: Undetermined
- **Technology**: Name: AI/ML; Prevalence: Often

## Modes of Introduction

### Introduction 1

**Phase**: Architecture and Design

### Introduction 2

**Phase**: Implementation

**Note**: 

REALIZATION: This weakness is caused during implementation of an architectural security tactic.

If a programmer believes that an attacker cannot modify certain inputs, then the programmer might not perform any input validation at all. For example, in web applications, many programmers believe that cookies and hidden form fields can not be modified from a web browser (CWE-472), although they can be altered using a proxy or a custom program. In a client-server architecture, the programmer might assume that client-side security checks cannot be bypassed, even when a custom client could be written that skips those checks (CWE-602).

## Likelihood of Exploit

High

## Common Consequences

### Consequence 1

**Scope**: Availability

**Impact**: DoS: Crash, Exit, or Restart

**Impact**: DoS: Resource Consumption (CPU)

**Impact**: DoS: Resource Consumption (Memory)

**Note**: An attacker could provide unexpected values and cause a program crash or arbitrary control of resource allocation, leading to excessive consumption of resources such as memory and CPU.

### Consequence 2

**Scope**: Confidentiality

**Impact**: Read Memory

**Impact**: Read Files or Directories

**Note**: An attacker could read confidential data if they are able to control resource references.

### Consequence 3

**Scope**: Integrity

**Scope**: Confidentiality

**Scope**: Availability

**Impact**: Modify Memory

**Impact**: Execute Unauthorized Code or Commands

**Note**: An attacker could use malicious input to modify data or possibly alter control flow in unexpected ways, including arbitrary command execution.

## Detection Methods

### Detection Method 1 (DM-3)

Detection Method ID: DM-3

**Method**: Automated Static Analysis

Some instances of improper input validation can be detected using automated static analysis.

A static analysis tool might allow the user to specify which application-specific methods or functions perform input validation; the tool might also have built-in knowledge of validation frameworks such as Struts. The tool may then suppress or de-prioritize any associated warnings. This allows the analyst to focus on areas of the software in which input validation does not appear to be present.

Except in the cases described in the previous paragraph, automated static analysis might not be able to recognize when proper input validation is being performed, leading to false positives - i.e., warnings that do not have any security consequences or require any code changes.

### Detection Method 2 (DM-4)

Detection Method ID: DM-4

**Method**: Manual Static Analysis

When custom input validation is required, such as when enforcing business rules, manual analysis is necessary to ensure that the validation is properly implemented.

### Detection Method 3 (DM-5)

Detection Method ID: DM-5

**Method**: Fuzzing

Fuzzing techniques can be useful for detecting input validation errors. When unexpected inputs are provided to the software, the software should not crash or otherwise become unstable, and it should generate application-controlled error messages. If exceptions or interpreter-generated error messages occur, this indicates that the input was not detected and handled within the application logic itself.

### Detection Method 4

**Method**: Automated Static Analysis - Binary or Bytecode

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Cost effective for partial coverage:

- Bytecode Weakness Analysis - including disassembler + source code weakness analysis
- Binary Weakness Analysis - including disassembler + source code weakness analysis

**Effectiveness**: SOAR Partial

### Detection Method 5

**Method**: Manual Static Analysis - Binary or Bytecode

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Cost effective for partial coverage:

- Binary / Bytecode disassembler - then use manual analysis for vulnerabilities & anomalies

**Effectiveness**: SOAR Partial

### Detection Method 6

**Method**: Dynamic Analysis with Automated Results Interpretation

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Highly cost effective:

- Web Application Scanner
- Web Services Scanner
- Database Scanners

**Effectiveness**: High

### Detection Method 7

**Method**: Dynamic Analysis with Manual Results Interpretation

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Highly cost effective:

- Fuzz Tester
- Framework-based Fuzzer

Cost effective for partial coverage:

- Host Application Interface Scanner
- Monitored Virtual Environment - run potentially malicious code in sandbox / wrapper / virtual machine, see if it does anything suspicious

**Effectiveness**: High

### Detection Method 8

**Method**: Manual Static Analysis - Source Code

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Highly cost effective:

- Focused Manual Spotcheck - Focused manual analysis of source
- Manual Source Code Review (not inspections)

**Effectiveness**: High

### Detection Method 9

**Method**: Automated Static Analysis - Source Code

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Highly cost effective:

- Source code Weakness Analyzer
- Context-configured Source Code Weakness Analyzer

**Effectiveness**: High

### Detection Method 10

**Method**: Architecture or Design Review

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Highly cost effective:

- Inspection (IEEE 1028 standard) (can apply to requirements, design, source code, etc.)
- Formal Methods / Correct-By-Construction

Cost effective for partial coverage:

- Attack Modeling

**Effectiveness**: High

## Potential Mitigations

### Mitigation 1

**Phase**: Architecture and Design

**Strategy**: Attack Surface Reduction

Consider using language-theoretic security (LangSec) techniques that characterize inputs using a formal language and build "recognizers" for that language. This effectively requires parsing to be a distinct layer that effectively enforces a boundary between raw input and internal data representations, instead of allowing parser code to be scattered throughout the program, where it could be subject to errors or inconsistencies that create weaknesses. \[REF-1109\] \[REF-1110\] \[REF-1111\]

### Mitigation 2 (MIT-7)

Mitigation ID: MIT-7

**Phase**: Architecture and Design

**Strategy**: Libraries or Frameworks

Use an input validation framework such as Struts or the OWASP ESAPI Validation API. Note that using a framework does not automatically address all input validation problems; be mindful of weaknesses that could arise from misusing the framework itself (CWE-1173).

### Mitigation 3 (MIT-6)

Mitigation ID: MIT-6

**Phase**: Architecture and Design

**Phase**: Implementation

**Strategy**: Attack Surface Reduction

Understand all the potential areas where untrusted inputs can enter the product, including but not limited to: parameters or arguments, cookies, anything read from the network, environment variables, reverse DNS lookups, query results, request headers, URL components, e-mail, files, filenames, databases, and any external systems that provide data to the application. Remember that such inputs may be obtained indirectly through API calls.

### Mitigation 4 (MIT-5)

Mitigation ID: MIT-5

**Phase**: Implementation

**Strategy**: Input Validation

Assume all input is malicious. Use an "accept known good" input validation strategy, i.e., use a list of acceptable inputs that strictly conform to specifications. Reject any input that does not strictly conform to specifications, or transform it into something that does.

When performing input validation, consider all potentially relevant properties, including length, type of input, the full range of acceptable values, missing or extra inputs, syntax, consistency across related fields, and conformance to business rules. As an example of business rule logic, "boat" may be syntactically valid because it only contains alphanumeric characters, but it is not valid if the input is only expected to contain colors such as "red" or "blue."

Do not rely exclusively on looking for malicious or malformed inputs. This is likely to miss at least one undesirable input, especially if the code's environment changes. This can give attackers enough room to bypass the intended validation. However, denylists can be useful for detecting potential attacks or determining which inputs are so malformed that they should be rejected outright.

**Effectiveness**: High

### Mitigation 5

**Phase**: Architecture and Design

For any security checks that are performed on the client side, ensure that these checks are duplicated on the server side, in order to avoid CWE-602. Attackers can bypass the client-side checks by modifying values after the checks have been performed, or by changing the client to remove the client-side checks entirely. Then, these modified values would be submitted to the server.

Even though client-side checks provide minimal benefits with respect to server-side security, they are still useful. First, they can support intrusion detection. If the server receives input that should have been rejected by the client, then it may be an indication of an attack. Second, client-side error-checking can provide helpful feedback to the user about the expectations for valid input. Third, there may be a reduction in server-side processing time for accidental input errors, although this is typically a small savings.

### Mitigation 6

**Phase**: Implementation

When your application combines data from multiple sources, perform the validation after the sources have been combined. The individual data elements may pass the validation step but violate the intended restrictions after they have been combined.

### Mitigation 7 (MIT-35)

Mitigation ID: MIT-35

**Phase**: Implementation

Be especially careful to validate all input when invoking code that crosses language boundaries, such as from an interpreted language to native code. This could create an unexpected interaction between the language boundaries. Ensure that you are not violating any of the expectations of the language with which you are interfacing. For example, even though Java may not be susceptible to buffer overflows, providing a large argument in a call to native code might trigger an overflow.

### Mitigation 8

**Phase**: Implementation

Directly convert your input type into the expected data type, such as using a conversion function that translates a string into a number. After converting to the expected data type, ensure that the input's values fall within the expected range of allowable values and that multi-field consistencies are maintained.

### Mitigation 9

**Phase**: Implementation

Inputs should be decoded and canonicalized to the application's current internal representation before being validated (CWE-180, CWE-181). Make sure that your application does not inadvertently decode the same input twice (CWE-174). Such errors could be used to bypass allowlist schemes by introducing dangerous inputs after they have been checked. Use libraries such as the OWASP ESAPI Canonicalization control.

Consider performing repeated canonicalization until your input does not change any more. This will avoid double-decoding and similar scenarios, but it might inadvertently modify inputs that are allowed to contain properly-encoded dangerous content.

### Mitigation 10

**Phase**: Implementation

When exchanging data between components, ensure that both components are using the same character encoding. Ensure that the proper encoding is applied at each interface. Explicitly set the encoding you are using whenever the protocol allows you to do so.

## Demonstrative Examples

### Demonstrative Example 1 (DX-135)

Demonstrative Example ID: DX-135

This example demonstrates a shopping interaction in which the user is free to specify the quantity of items to be purchased and a total is calculated.

*Bad code (Java):*

```java
...
public static final double price = 20.00;
int quantity = currentUser.getAttribute("quantity");
double total = price * quantity;
chargeUser(total);
...
```

The user has no control over the price variable, however the code does not prevent a negative value from being specified for quantity. If an attacker were to provide a negative value, then the user would have their account credited instead of debited.

### Demonstrative Example 2 (DX-136)

Demonstrative Example ID: DX-136

This example asks the user for a height and width of an m X n game board with a maximum dimension of 100 squares.

*Bad code (C):*

```c
...
#define MAX_DIM 100
...
/* board dimensions */

int m,n, error;
board_square_t *board;
printf("Please specify the board height: \n");
error = scanf("%d", &m);
if ( EOF == error ){
  die("No integer passed: Die evil hacker!\n");
}
printf("Please specify the board width: \n");
error = scanf("%d", &n);
if ( EOF == error ){
  die("No integer passed: Die evil hacker!\n");
}
if ( m > MAX_DIM || n > MAX_DIM ) {
  die("Value too large: Die evil hacker!\n");
}
board = (board_square_t*) malloc( m * n * sizeof(board_square_t));
...
```

While this code checks to make sure the user cannot specify large, positive integers and consume too much memory, it does not check for negative values supplied by the user. As a result, an attacker can perform a resource consumption (CWE-400) attack against this program by specifying two, large negative values that will not overflow, resulting in a very large memory allocation (CWE-789) and possibly a system crash. Alternatively, an attacker can provide very large negative values which will cause an integer overflow (CWE-190) and unexpected behavior will follow depending on how the values are treated in the remainder of the program.

### Demonstrative Example 3

The following example shows a PHP application in which the programmer attempts to display a user's birthday and homepage.

*Bad code (PHP):*

```php
$birthday = $_GET['birthday'];
$homepage = $_GET['homepage'];
echo "Birthday: $birthday<br>Homepage: <a href=$homepage>click here</a>"
```

The programmer intended for \$birthday to be in a date format and \$homepage to be a valid URL. However, since the values are derived from an HTTP request, if an attacker can trick a victim into clicking a crafted URL with \<script\> tags providing the values for birthday and / or homepage, then the script will run on the client's browser when the web server echoes the content. Notice that even if the programmer were to defend the \$birthday variable by restricting input to integers and dashes, it would still be possible for an attacker to provide a string of the form:

*Attack code:*

```
2009-01-09--
```

If this data were used in a SQL statement, it would treat the remainder of the statement as a comment. The comment could disable other security-related logic in the statement. In this case, encoding combined with input validation would be a more useful protection mechanism.

Furthermore, an XSS (CWE-79) attack or SQL injection (CWE-89) are just a few of the potential consequences when input validation is not used. Depending on the context of the code, CRLF Injection (CWE-93), Argument Injection (CWE-88), or Command Injection (CWE-77) may also be possible.

### Demonstrative Example 4 (DX-34)

Demonstrative Example ID: DX-34

The following example takes a user-supplied value to allocate an array of objects and then operates on the array.

*Bad code (Java):*

```java
private void buildList ( int untrustedListSize ){
  if ( 0 > untrustedListSize ){
    die("Negative value supplied for list size, die evil hacker!");
}
  Widget[] list = new Widget [ untrustedListSize ];
  list[0] = new Widget();
}
```

This example attempts to build a list from a user-specified value, and even checks to ensure a non-negative value is supplied. If, however, a 0 value is provided, the code will build an array of size 0 and then try to store a new Widget in the first location, causing an exception to be thrown.

### Demonstrative Example 5 (DX-110)

Demonstrative Example ID: DX-110

This Android application has registered to handle a URL when sent an intent:

*Bad code (Java):*

```java
...
IntentFilter filter = new IntentFilter("com.example.URLHandler.openURL");
MyReceiver receiver = new MyReceiver();
registerReceiver(receiver, filter);
...

public class UrlHandlerReceiver extends BroadcastReceiver {
  @Override
  public void onReceive(Context context, Intent intent) {
    if("com.example.URLHandler.openURL".equals(intent.getAction())) {
      String URL = intent.getStringExtra("URLToOpen");
      int length = URL.length();

    ...
    }
}
}
```

The application assumes the URL will always be included in the intent. When the URL is not present, the call to getStringExtra() will return null, thus causing a null pointer exception when length() is called.

## Observed Examples

- [CVE-2024-37032](https://www.cve.org/CVERecord?id=CVE-2024-37032): Large language model (LLM) management tool does not validate the format of a digest value (CWE-1287) from a private, untrusted model registry, enabling relative path traversal (CWE-23), a.k.a. Probllama
- [CVE-2022-45918](https://www.cve.org/CVERecord?id=CVE-2022-45918): Chain: a learning management tool debugger uses external input to locate previous session logs (CWE-73) and does not properly validate the given path (CWE-20), allowing for filesystem path traversal using "../" sequences (CWE-24)
- [CVE-2021-30860](../../vulnrichment/2021/CVE-2021-30860.md): Chain: improper input validation (CWE-20) leads to integer overflow (CWE-190) in mobile OS, as exploited in the wild per CISA KEV.
- [CVE-2021-30663](../../vulnrichment/2021/CVE-2021-30663.md): Chain: improper input validation (CWE-20) leads to integer overflow (CWE-190) in mobile OS, as exploited in the wild per CISA KEV.
- [CVE-2021-22205](../../vulnrichment/2021/CVE-2021-22205.md): Chain: backslash followed by a newline can bypass a validation step (CWE-20), leading to eval injection (CWE-95), as exploited in the wild per CISA KEV.
- [CVE-2021-21220](../../vulnrichment/2021/CVE-2021-21220.md): Chain: insufficient input validation (CWE-20) in browser allows heap corruption (CWE-787), as exploited in the wild per CISA KEV.
- [CVE-2020-9054](../../vulnrichment/2020/CVE-2020-9054.md): Chain: improper input validation (CWE-20) in username parameter, leading to OS command injection (CWE-78), as exploited in the wild per CISA KEV.
- [CVE-2020-3452](../../vulnrichment/2020/CVE-2020-3452.md): Chain: security product has improper input validation (CWE-20) leading to directory traversal (CWE-22), as exploited in the wild per CISA KEV.
- [CVE-2020-3161](../../vulnrichment/2020/CVE-2020-3161.md): Improper input validation of HTTP requests in IP phone, as exploited in the wild per CISA KEV.
- [CVE-2020-3580](../../vulnrichment/2020/CVE-2020-3580.md): Chain: improper input validation (CWE-20) in firewall product leads to XSS (CWE-79), as exploited in the wild per CISA KEV.
- [CVE-2021-37147](https://www.cve.org/CVERecord?id=CVE-2021-37147): Chain: caching proxy server has improper input validation (CWE-20) of headers, allowing HTTP response smuggling (CWE-444) using an "LF line ending"
- [CVE-2008-5305](https://www.cve.org/CVERecord?id=CVE-2008-5305): Eval injection in Perl program using an ID that should only contain hyphens and numbers.
- [CVE-2008-2223](https://www.cve.org/CVERecord?id=CVE-2008-2223): SQL injection through an ID that was supposed to be numeric.
- [CVE-2008-3477](https://www.cve.org/CVERecord?id=CVE-2008-3477): lack of input validation in spreadsheet program leads to buffer overflows, integer overflows, array index errors, and memory corruption.
- [CVE-2008-3843](https://www.cve.org/CVERecord?id=CVE-2008-3843): insufficient validation enables XSS
- [CVE-2008-3174](https://www.cve.org/CVERecord?id=CVE-2008-3174): driver in security product allows code execution due to insufficient validation
- [CVE-2007-3409](https://www.cve.org/CVERecord?id=CVE-2007-3409): infinite loop from DNS packet with a label that points to itself
- [CVE-2006-6870](https://www.cve.org/CVERecord?id=CVE-2006-6870): infinite loop from DNS packet with a label that points to itself
- [CVE-2008-1303](https://www.cve.org/CVERecord?id=CVE-2008-1303): missing parameter leads to crash
- [CVE-2007-5893](https://www.cve.org/CVERecord?id=CVE-2007-5893): HTTP request with missing protocol version number leads to crash
- [CVE-2006-6658](https://www.cve.org/CVERecord?id=CVE-2006-6658): request with missing parameters leads to information exposure
- [CVE-2008-4114](https://www.cve.org/CVERecord?id=CVE-2008-4114): system crash with offset value that is inconsistent with packet size
- [CVE-2006-3790](https://www.cve.org/CVERecord?id=CVE-2006-3790): size field that is inconsistent with packet size leads to buffer over-read
- [CVE-2008-2309](https://www.cve.org/CVERecord?id=CVE-2008-2309): product uses a denylist to identify potentially dangerous content, allowing attacker to bypass a warning
- [CVE-2008-3494](https://www.cve.org/CVERecord?id=CVE-2008-3494): security bypass via an extra header
- [CVE-2008-3571](https://www.cve.org/CVERecord?id=CVE-2008-3571): empty packet triggers reboot
- [CVE-2006-5525](https://www.cve.org/CVERecord?id=CVE-2006-5525): incomplete denylist allows SQL injection
- [CVE-2008-1284](https://www.cve.org/CVERecord?id=CVE-2008-1284): NUL byte in theme name causes directory traversal impact to be worse
- [CVE-2008-0600](https://www.cve.org/CVERecord?id=CVE-2008-0600): kernel does not validate an incoming pointer before dereferencing it
- [CVE-2008-1738](https://www.cve.org/CVERecord?id=CVE-2008-1738): anti-virus product has insufficient input validation of hooked SSDT functions, allowing code execution
- [CVE-2008-1737](https://www.cve.org/CVERecord?id=CVE-2008-1737): anti-virus product allows DoS via zero-length field
- [CVE-2008-3464](https://www.cve.org/CVERecord?id=CVE-2008-3464): driver does not validate input from userland to the kernel
- [CVE-2008-2252](https://www.cve.org/CVERecord?id=CVE-2008-2252): kernel does not validate parameters sent in from userland, allowing code execution
- [CVE-2008-2374](https://www.cve.org/CVERecord?id=CVE-2008-2374): lack of validation of string length fields allows memory consumption or buffer over-read
- [CVE-2008-1440](https://www.cve.org/CVERecord?id=CVE-2008-1440): lack of validation of length field leads to infinite loop
- [CVE-2008-1625](https://www.cve.org/CVERecord?id=CVE-2008-1625): lack of validation of input to an IOCTL allows code execution
- [CVE-2008-3177](https://www.cve.org/CVERecord?id=CVE-2008-3177): zero-length attachment causes crash
- [CVE-2008-5563](https://www.cve.org/CVERecord?id=CVE-2008-5563): crash via a malformed frame structure
- [CVE-2008-5285](https://www.cve.org/CVERecord?id=CVE-2008-5285): infinite loop from a long SMTP request
- [CVE-2008-3812](https://www.cve.org/CVERecord?id=CVE-2008-3812): router crashes with a malformed packet
- [CVE-2008-3680](https://www.cve.org/CVERecord?id=CVE-2008-3680): packet with invalid version number leads to NULL pointer dereference
- [CVE-2008-3660](https://www.cve.org/CVERecord?id=CVE-2008-3660): crash via multiple "." characters in file extension

## Taxonomy Mappings

- **Taxonomy Mapping**:

  Taxonomy Name: 7 Pernicious Kingdoms

  - **Entry Name**: Input validation and representation
- **Taxonomy Mapping**:

  Taxonomy Name: OWASP Top Ten 2004

  - **Entry ID**: A1
  - **Entry Name**: Unvalidated Input
  - **Mapping Fit**: CWE More Specific
- **Taxonomy Mapping**:

  Taxonomy Name: CERT C Secure Coding

  - **Entry ID**: ERR07-C
  - **Entry Name**: Prefer functions that support error checking over equivalent functions that don't
- **Taxonomy Mapping**:

  Taxonomy Name: CERT C Secure Coding

  - **Entry ID**: FIO30-C
  - **Entry Name**: Exclude user input from format strings
  - **Mapping Fit**: CWE More Abstract
- **Taxonomy Mapping**:

  Taxonomy Name: CERT C Secure Coding

  - **Entry ID**: MEM10-C
  - **Entry Name**: Define and use a pointer validation function
- **Taxonomy Mapping**:

  Taxonomy Name: WASC

  - **Entry ID**: 20
  - **Entry Name**: Improper Input Handling
- **Taxonomy Mapping**:

  Taxonomy Name: Software Fault Patterns

  - **Entry ID**: SFP25
  - **Entry Name**: Tainted input to variable
- **Taxonomy Mapping**:

  Taxonomy Name: OWASP Golang Secure Coding Practices Guide

  - **Entry Name**: Input Validation

## Related Attack Patterns

- [CAPEC-10](https://capec.mitre.org/data/definitions/10.html)
- [CAPEC-101](https://capec.mitre.org/data/definitions/101.html)
- [CAPEC-104](https://capec.mitre.org/data/definitions/104.html)
- [CAPEC-108](https://capec.mitre.org/data/definitions/108.html)
- [CAPEC-109](https://capec.mitre.org/data/definitions/109.html)
- [CAPEC-110](https://capec.mitre.org/data/definitions/110.html)
- [CAPEC-120](https://capec.mitre.org/data/definitions/120.html)
- [CAPEC-13](https://capec.mitre.org/data/definitions/13.html)
- [CAPEC-135](https://capec.mitre.org/data/definitions/135.html)
- [CAPEC-136](https://capec.mitre.org/data/definitions/136.html)
- [CAPEC-14](https://capec.mitre.org/data/definitions/14.html)
- [CAPEC-153](https://capec.mitre.org/data/definitions/153.html)
- [CAPEC-182](https://capec.mitre.org/data/definitions/182.html)
- [CAPEC-209](https://capec.mitre.org/data/definitions/209.html)
- [CAPEC-22](https://capec.mitre.org/data/definitions/22.html)
- [CAPEC-23](https://capec.mitre.org/data/definitions/23.html)
- [CAPEC-230](https://capec.mitre.org/data/definitions/230.html)
- [CAPEC-231](https://capec.mitre.org/data/definitions/231.html)
- [CAPEC-24](https://capec.mitre.org/data/definitions/24.html)
- [CAPEC-250](https://capec.mitre.org/data/definitions/250.html)
- [CAPEC-261](https://capec.mitre.org/data/definitions/261.html)
- [CAPEC-267](https://capec.mitre.org/data/definitions/267.html)
- [CAPEC-28](https://capec.mitre.org/data/definitions/28.html)
- [CAPEC-3](https://capec.mitre.org/data/definitions/3.html)
- [CAPEC-31](https://capec.mitre.org/data/definitions/31.html)
- [CAPEC-42](https://capec.mitre.org/data/definitions/42.html)
- [CAPEC-43](https://capec.mitre.org/data/definitions/43.html)
- [CAPEC-45](https://capec.mitre.org/data/definitions/45.html)
- [CAPEC-46](https://capec.mitre.org/data/definitions/46.html)
- [CAPEC-47](https://capec.mitre.org/data/definitions/47.html)
- [CAPEC-473](https://capec.mitre.org/data/definitions/473.html)
- [CAPEC-52](https://capec.mitre.org/data/definitions/52.html)
- [CAPEC-53](https://capec.mitre.org/data/definitions/53.html)
- [CAPEC-588](https://capec.mitre.org/data/definitions/588.html)
- [CAPEC-63](https://capec.mitre.org/data/definitions/63.html)
- [CAPEC-64](https://capec.mitre.org/data/definitions/64.html)
- [CAPEC-664](https://capec.mitre.org/data/definitions/664.html)
- [CAPEC-67](https://capec.mitre.org/data/definitions/67.html)
- [CAPEC-7](https://capec.mitre.org/data/definitions/7.html)
- [CAPEC-71](https://capec.mitre.org/data/definitions/71.html)
- [CAPEC-72](https://capec.mitre.org/data/definitions/72.html)
- [CAPEC-73](https://capec.mitre.org/data/definitions/73.html)
- [CAPEC-78](https://capec.mitre.org/data/definitions/78.html)
- [CAPEC-79](https://capec.mitre.org/data/definitions/79.html)
- [CAPEC-8](https://capec.mitre.org/data/definitions/8.html)
- [CAPEC-80](https://capec.mitre.org/data/definitions/80.html)
- [CAPEC-81](https://capec.mitre.org/data/definitions/81.html)
- [CAPEC-83](https://capec.mitre.org/data/definitions/83.html)
- [CAPEC-85](https://capec.mitre.org/data/definitions/85.html)
- [CAPEC-88](https://capec.mitre.org/data/definitions/88.html)
- [CAPEC-9](https://capec.mitre.org/data/definitions/9.html)

## References

- Katrina Tsipenyuk, Brian Chess, Gary McGraw. Seven Pernicious Kingdoms: A Taxonomy of Software Security Errors. NIST Workshop on Software Security Assurance Tools Techniques and Metrics. NIST. 2005. --11. ---07 <https://cwe.mitre.org/documents/sources/SevenPerniciousKingdoms.pdf> [REF-6]
- Jim Manico. Input Validation with ESAPI - Very Important. 2008. --08. ---15 <https://manicode.blogspot.com/2008/08/input-validation-with-esapi.html> (accessed 2023-04-07) [REF-166]
- OWASP. OWASP Enterprise Security API (ESAPI) Project <https://owasp.org/www-project-enterprise-security-api/> (accessed 2025-07-24) [REF-45]
- Joel Scambray, Mike Shema, Caleb Sima. Hacking Exposed Web Applications, Second Edition. McGraw-Hill. 2006. --06. ---05 Section: Input Validation Attacks. [REF-168]
- Jeremiah Grossman. Input validation or output filtering, which is better?. 2007. --01. ---30 <https://blog.jeremiahgrossman.com/2007/01/input-validation-or-output-filtering.html> (accessed 2023-04-07) [REF-48]
- Kevin Beaver. The importance of input validation. 2006. --09. ---06 <http://searchsoftwarequality.techtarget.com/tip/0,289483,sid92_gci1214373,00.html> [REF-170]
- Michael Howard, David LeBlanc. Writing Secure Code. 2nd Edition. Microsoft Press. 2002. --12. ---04 <https://www.microsoftpressstore.com/store/writing-secure-code-9780735617223> Section: Chapter 10, "All Input Is Evil!" Page 341. [REF-7]
- LANGSEC: Language-theoretic Security <http://langsec.org/> [REF-1109]
- LangSec: Recognition, Validation, and Compositional Correctness for Real World Security <http://langsec.org/bof-handout.pdf> [REF-1110]
- Sergey Bratus, Lars Hermerschmidt, Sven M. Hallberg, Michael E. Locasto, Falcon D. Momot, Meredith L. Patterson, Anna Shubina. Curing the Vulnerable Parser: Design Patterns for Secure Input Handling. USENIX ;login:. 2017 <https://www.usenix.org/system/files/login/articles/login_spring17_08_bratus.pdf> [REF-1111]
- MITRE. Supplemental Details - 2022 CWE Top 25. 2022. --06. ---28 <https://cwe.mitre.org/top25/archive/2022/2022_cwe_top25_supplemental.html#problematicMappingDetails> (accessed 2024-11-17) Section: Details of Problematic Mappings. [REF-1287]
- Gregory Larsen, E. Kenneth Hong Fong, David A. Wheeler, Rama S. Moorthy. State-of-the-Art Resources (SOAR) for Software Vulnerability Detection, Test, and Evaluation. 2014. --07 <https://www.ida.org/-/media/feature/publications/s/st/stateoftheart-resources-soar-for-software-vulnerability-detection-test-and-evaluation/p-5061.ashx> (accessed 2025-09-05) [REF-1479]
- OWASP. Golang Secure Coding Practices guide. 2024 <https://github.com/OWASP/Go-SCP> (accessed 2026-10-19) Section: Input Validation, page 6. [REF-1566]

## Mapping Notes

- **Usage**: Discouraged
- **Rationale**: CWE-20 is commonly misused in low-information vulnerability reports when lower-level CWEs could be used instead, or when more details about the vulnerability are available \[REF-1287\]. It is not useful for trend analysis. It is also a level-1 Class (i.e., a child of a Pillar). Finally, CWE-20 is often misused when the root cause issue is related to how input is incorrectly transformed, instead of "validated" to be correct as-is.
- **Comments**:

  Within CWE, the "input validation" term focuses on the act of checking whether an input is already safe, which is different from other techniques that ensure safe processing of input. Carefully perform root-cause analysis to be sure that the issue is not due to techniques that attempt to transform potentially-dangerous input into something safe, such as filtering (CWE-790) - which attempts to remove dangerous inputs - or encoding/escaping (CWE-116), which attempts to ensure that the input is not misinterpreted when it is included in output to another component.

  If the issue is truly due to improper input validation, consider using lower-level children.
- **Reasons**:

  - **Reason**: Type: Frequent Misuse
  - **Reason**: Type: Frequent Misinterpretation
  - **Reason**: Type: Abstraction
- **Suggestions**:

  - **Suggestion**: CWE ID: 1173; Comment: Not Using an Input Validation Framework
  - **Suggestion**: CWE ID: 116; Comment: Improper Encoding or Escaping of Output
  - **Suggestion**: CWE ID: 790; Comment: Improper Filtering of Special Elements
  - **Suggestion**: CWE ID: 1284; Comment: Specified Quantity
  - **Suggestion**: CWE ID: 1285; Comment: Specified Index, Position, or Offset
  - **Suggestion**: CWE ID: 1286; Comment: Syntactic Correctness
  - **Suggestion**: CWE ID: 1287; Comment: Specified Type
  - **Suggestion**: CWE ID: 1288; Comment: Consistency within Input
  - **Suggestion**: CWE ID: 1289; Comment: Unsafe Equivalence

## Notes

- **Note**:

  Type: Relationship

  CWE-116 and CWE-20 have a close association because, depending on the nature of the structured message, proper input validation can indirectly prevent special characters from changing the meaning of a structured message. For example, by validating that a numeric ID field should only contain the 0-9 characters, the programmer effectively prevents injection attacks.

  Multiple techniques exist to transform potentially dangerous input into something safe, which is different than "validation," which is a technique to check if an input is already safe. CWE users need to be cautious during root cause analysis to ensure that an issue is truly an input-validation problem.
- **Note**:

  Type: Maintenance

  As of 2020, this entry is used more often than preferred, and it is a source of frequent confusion. It is being actively modified for CWE 4.1 and subsequent versions.
- **Note**:

  Type: Maintenance

  Concepts such as validation, data transformation, and neutralization are being refined, so relationships between CWE-20 and other entries such as CWE-707 may change in future versions, along with an update to the Vulnerability Theory document.
- **Note**:

  Type: Maintenance

  Input validation - whether missing or incorrect - is such an essential and widespread part of secure development that it is implicit in many different weaknesses. Traditionally, problems such as buffer overflows and XSS have been classified as input validation problems by many security professionals. However, input validation is not necessarily the only protection mechanism available for avoiding such problems, and in some cases it is not even sufficient. The CWE team has begun capturing these subtleties in chains within the Research Concepts view (CWE-1000), but more work is needed.
- **Note**:

  Type: Terminology

  The "input validation" term is extremely common, but it is used in many different ways. In some cases its usage can obscure the real underlying weakness or otherwise hide chaining and composite relationships.

  Some people use "input validation" as a general term that covers many different neutralization techniques for ensuring that input is appropriate, such as filtering, i.e., attempting to remove dangerous inputs (related to CWE-790); encoding/escaping, i.e., attempting to ensure that the input is not misinterpreted when it is included in output to another component (related to CWE-116); or canonicalization, which often indirectly removes otherwise-dangerous inputs. Others use the term in a narrower context to simply mean "checking if an input conforms to expectations without changing it." CWE uses this narrow interpretation.

  Note that "input validation" has very different meanings to different people, or within different classification schemes. Caution must be used when referencing this CWE entry or mapping to it. For example, some weaknesses might involve inadvertently giving control to an attacker over an input when they should not be able to provide an input at all, but sometimes this is referred to as input validation.

  Finally, it is important to emphasize that the distinctions between input validation and output escaping are often blurred. Developers must be careful to understand the difference, including how input validation is not always sufficient to prevent vulnerabilities, especially when less stringent data types must be supported, such as free-form text. Consider a SQL injection scenario in which a person's last name is inserted into a query. The name "O'Reilly" would likely pass the validation step since it is a common last name in the English language. However, this valid name cannot be directly inserted into the database because it contains the "'" apostrophe character, which would need to be escaped or otherwise transformed. In this case, removing the apostrophe might reduce the risk of SQL injection, but it would produce incorrect behavior because the wrong name would be recorded.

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
  - **Modification Comment**: updated Potential_Mitigations, Time_of_Introduction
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
  - **Modification Comment**: updated Relationships, Other_Notes, Taxonomy_Mappings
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
  - **Modification Date**: 2009-01-12
  - **Modification Version**: 1.2
  - **Modification ReleaseDate**: 2009-01-12
  - **Modification Comment**: updated Applicable_Platforms, Common_Consequences, Demonstrative_Examples, Description, Likelihood_of_Exploit, Name, Observed_Examples, Other_Notes, Potential_Mitigations, References, Relationship_Notes, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-03-10
  - **Modification Version**: 1.3
  - **Modification ReleaseDate**: 2009-03-10
  - **Modification Comment**: updated Description, Potential_Mitigations
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-05-27
  - **Modification Version**: 1.4
  - **Modification ReleaseDate**: 2009-05-27
  - **Modification Comment**: updated Related_Attack_Patterns
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-07-27
  - **Modification Version**: 1.5
  - **Modification ReleaseDate**: 2009-07-27
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-10-29
  - **Modification Version**: 1.6
  - **Modification ReleaseDate**: 2009-10-29
  - **Modification Comment**: updated Common_Consequences, Demonstrative_Examples, Maintenance_Notes, Modes_of_Introduction, Observed_Examples, Relationships, Research_Gaps, Terminology_Notes
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-12-28
  - **Modification Version**: 1.7
  - **Modification ReleaseDate**: 2009-12-28
  - **Modification Comment**: updated Applicable_Platforms, Demonstrative_Examples, Detection_Factors
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2010-02-16
  - **Modification Version**: 1.8
  - **Modification ReleaseDate**: 2010-02-16
  - **Modification Comment**: updated Detection_Factors, Potential_Mitigations, References, Taxonomy_Mappings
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
  - **Modification Comment**: updated Potential_Mitigations, Research_Gaps, Terminology_Notes
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2010-09-27
  - **Modification Version**: 1.10
  - **Modification ReleaseDate**: 2010-09-27
  - **Modification Comment**: updated Potential_Mitigations, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2010-12-13
  - **Modification Version**: 1.11
  - **Modification ReleaseDate**: 2010-12-13
  - **Modification Comment**: updated Demonstrative_Examples, Description
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2011-03-29
  - **Modification Version**: 1.12
  - **Modification ReleaseDate**: 2011-03-30
  - **Modification Comment**: updated Observed_Examples
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2011-06-01
  - **Modification Version**: 1.13
  - **Modification ReleaseDate**: 2011-06-01
  - **Modification Comment**: updated Applicable_Platforms, Common_Consequences, Relationship_Notes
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
  - **Modification Comment**: updated Demonstrative_Examples, References, Related_Attack_Patterns, Relationships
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
  - **Modification Comment**: updated Relationships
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
  - **Modification Date**: 2014-02-18
  - **Modification Version**: 2.6
  - **Modification ReleaseDate**: 2014-02-19
  - **Modification Comment**: updated Demonstrative_Examples, Related_Attack_Patterns
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2014-07-30
  - **Modification Version**: 2.8
  - **Modification ReleaseDate**: 2014-07-31
  - **Modification Comment**: updated Detection_Factors, Relationships, Taxonomy_Mappings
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
  - **Modification Comment**: updated Related_Attack_Patterns, Relationships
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
  - **Modification Comment**: updated Modes_of_Introduction, References, Relationships, Taxonomy_Mappings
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
  - **Modification Comment**: updated Related_Attack_Patterns, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2019-06-20
  - **Modification Version**: 3.3
  - **Modification ReleaseDate**: 2019-06-20
  - **Modification Comment**: updated Related_Attack_Patterns, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2019-09-19
  - **Modification Version**: 3.4
  - **Modification ReleaseDate**: 2019-09-19
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2020-02-24
  - **Modification Version**: 4.0
  - **Modification ReleaseDate**: 2020-02-24
  - **Modification Comment**: updated Potential_Mitigations, References, Related_Attack_Patterns, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2020-06-25
  - **Modification Version**: 4.1
  - **Modification ReleaseDate**: 2020-06-25
  - **Modification Comment**: updated Applicable_Platforms, Demonstrative_Examples, Description, Maintenance_Notes, Observed_Examples, Potential_Mitigations, References, Relationship_Notes, Relationships, Research_Gaps, Terminology_Notes
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2020-08-20
  - **Modification Version**: 4.2
  - **Modification ReleaseDate**: 2020-08-20
  - **Modification Comment**: updated Potential_Mitigations, Related_Attack_Patterns, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2021-03-15
  - **Modification Version**: 4.4
  - **Modification ReleaseDate**: 2021-03-15
  - **Modification Comment**: updated Description, Potential_Mitigations
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2021-07-20
  - **Modification Version**: 4.5
  - **Modification ReleaseDate**: 2021-07-20
  - **Modification Comment**: updated Related_Attack_Patterns, Relationships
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
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2022-06-28
  - **Modification Version**: 4.8
  - **Modification ReleaseDate**: 2022-06-28
  - **Modification Comment**: updated Observed_Examples, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2022-10-13
  - **Modification Version**: 4.9
  - **Modification ReleaseDate**: 2022-10-13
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
  - **Modification Comment**: updated Mapping_Notes, Relationships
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
  - **Modification Date**: 2024-07-16
  - **Modification Version**: 4.15
  - **Modification ReleaseDate**: 2024-07-16
  - **Modification Comment**: updated Observed_Examples
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2024-11-19
  - **Modification Version**: 4.16
  - **Modification ReleaseDate**: 2024-11-19
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-04-03
  - **Modification Version**: 4.17
  - **Modification ReleaseDate**: 2025-04-03
  - **Modification Comment**: updated Common_Consequences, Description, Diagram, Mapping_Notes, Potential_Mitigations, Relationship_Notes, Terminology_Notes
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-09-09
  - **Modification Version**: 4.18
  - **Modification ReleaseDate**: 2025-09-09
  - **Modification Comment**: updated Detection_Factors, References
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-12-11
  - **Modification Version**: 4.19
  - **Modification ReleaseDate**: 2025-12-11
  - **Modification Comment**: updated Relationships, Weakness_Ordinalities
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2026-04-30
  - **Modification Version**: 4.20
  - **Modification ReleaseDate**: 2026-04-30
  - **Modification Comment**: updated Applicable_Platforms, Mapping_Notes
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2026-10-28
  - **Modification Version**: 5.0
  - **Modification ReleaseDate**: 2026-10-28
  - **Modification Comment**: updated Applicable_Platforms, Description, Dimensions, Mapping_Notes, Observed_Examples, References, Relationships, Taxonomy_Mappings, Technical_Nuance
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2026-12-16
  - **Modification Version**: 5.1
  - **Modification ReleaseDate**: 2026-12-16
  - **Modification Comment**: updated Relationships
- **Contribution**:

  Type: Content

  - **Contribution Name**: Abhi Balakrishnan
  - **Contribution Date**: 2024-02-29
  - **Contribution Version**: 4.17
  - **Contribution ReleaseDate**: 2025-04-03
  - **Contribution Comment**: Contributed usability diagram concepts used by the CWE team.
- **Previous Entry Name**:

  Date: 2009-01-12

  Insufficient Input Validation

---

© 2006–2026, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. Reproduced under the [CWE Terms of Use](https://cwe.mitre.org/about/termsofuse.html); entry text unchanged. Source: <https://cwe.mitre.org/data/definitions/20.html>
