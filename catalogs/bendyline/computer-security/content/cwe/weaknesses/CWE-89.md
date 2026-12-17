---
id: "cwe-89"
title: "CWE-89: Improper Neutralization of Special Elements used in an SQL Command"
aliases:
  - "CWE-89"
  - "SQL Injection"
  - "SQLi"
cwe:
  id: 89
  kind: "weakness"
  abstraction: "Base"
  status: "Stable"
---

# CWE-89: Improper Neutralization of Special Elements used in an SQL Command

The product constructs all or part of an SQL command using externally-influenced input from an upstream component, but it does not neutralize or incorrectly neutralizes special elements that could modify the intended SQL command when it is sent to a downstream component. Without sufficient removal or quoting of SQL syntax in user-controllable inputs, the generated SQL query can cause those inputs to be interpreted as SQL instead of ordinary user data.

| Field | Value |
| --- | --- |
| CWE | CWE-89 |
| Kind | Weakness |
| Abstraction | Base |
| Structure | Simple |
| Status | Stable |
| Diagram | [Diagram](https://cwe.mitre.org/data/images/CWE-89-Diagram.png) |
| Catalog | CWE 5.1 (2026-12-16) |

## Dimensions

- **Dimension**:

  Type: Behavior-Property

  Improper
- **Dimension**:

  Type: Behavior-Type

  Neutralization
- **Dimension**:

  Type: Input-Type

  Special Elements
- **Dimension**:

  Type: Behavior-Type

  Used
- **Dimension**:

  Type: Language-Type

  SQL
- **Dimension**:

  Type: Other

  Command

## Related Weaknesses

- ChildOf [CWE-943](CWE-943.md) (View ID 1000, Ordinal Primary)
- ChildOf [CWE-74](CWE-74.md) (View ID 1003, Ordinal Primary)

## Weakness Ordinalities

- **Weakness Ordinality**: - **Ordinality**: Primary
- **Weakness Ordinality**: - **Ordinality**: Resultant

## Applicable Platforms

- **Language**: Class: Not Language-Specific; Prevalence: Undetermined
- **Language**: Name: Go; Prevalence: Undetermined
- **Language**: Name: SQL; Prevalence: Often
- **Language**: Name: Python; Prevalence: Undetermined
- **Technology**: Name: Database Server; Prevalence: Undetermined

## Alternate Terms

### Alternate Term 1 (SQL Injection)

**Term**: SQL Injection

**Role**: Attack-Focused

**Role**: Common-Name

a common attack-oriented phrase

### Alternate Term 2 (SQLi)

**Term**: SQLi

**Role**: Abbreviation

**Role**: Attack-Focused

a common abbreviation for "SQL injection"

## Modes of Introduction

### Introduction 1

**Phase**: Implementation

**Note**: REALIZATION: This weakness is caused during implementation of an architectural security tactic.

### Introduction 2

**Phase**: Implementation

**Note**: This weakness typically appears in data-rich applications that save user inputs in a database.

## Likelihood of Exploit

High

## Common Consequences

### Consequence 1

**Scope**: Confidentiality

**Scope**: Integrity

**Scope**: Availability

**Impact**: Execute Unauthorized Code or Commands

**Note**: Adversaries could execute system commands, typically by changing the SQL statement to redirect output to a file that can then be executed.

### Consequence 2

**Scope**: Confidentiality

**Impact**: Read Application Data

**Note**: Since SQL databases generally hold sensitive data, loss of confidentiality is a frequent problem with SQL injection vulnerabilities.

### Consequence 3

**Scope**: Authentication

**Impact**: Gain Privileges or Assume Identity

**Impact**: Bypass Protection Mechanism

**Note**: If poor SQL commands are used to check user names and passwords or perform other kinds of authentication, it may be possible to connect to the product as another user with no previous knowledge of the password.

### Consequence 4

**Scope**: Access Control

**Impact**: Bypass Protection Mechanism

**Note**: If authorization information is held in a SQL database, it may be possible to change this information through the successful exploitation of a SQL injection vulnerability.

### Consequence 5

**Scope**: Integrity

**Impact**: Modify Application Data

**Note**: Just as it may be possible to read sensitive information, it is also possible to modify or even delete this information with a SQL injection attack.

## Detection Methods

### Detection Method 1 (DM-1)

Detection Method ID: DM-1

**Method**: Automated Static Analysis

This weakness can often be detected using automated static analysis tools. Many modern tools use data flow analysis or constraint-based techniques to minimize the number of false positives.

Automated static analysis might not be able to recognize when proper input validation is being performed, leading to false positives - i.e., warnings that do not have any security consequences or do not require any code changes.

Automated static analysis might not be able to detect the usage of custom API functions or third-party libraries that indirectly invoke SQL commands, leading to false negatives - especially if the API/library code is not available for analysis.

**Effectiveness Notes**: This is not a perfect solution, since 100% accuracy and coverage are not feasible.

### Detection Method 2 (DM-2)

Detection Method ID: DM-2

**Method**: Automated Dynamic Analysis

This weakness can be detected using dynamic tools and techniques that interact with the software using large test suites with many diverse inputs, such as fuzz testing (fuzzing), robustness testing, and fault injection. The software's operation may slow down, but it should not become unstable, crash, or generate incorrect results.

**Effectiveness**: Moderate

### Detection Method 3 (DM-9)

Detection Method ID: DM-9

**Method**: Manual Analysis

Manual analysis can be useful for finding this weakness, but it might not achieve desired code coverage within limited time constraints. This becomes difficult for weaknesses that must be considered for all inputs, since the attack surface can be too large.

### Detection Method 4

**Method**: Automated Static Analysis - Binary or Bytecode

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Highly cost effective:

- Bytecode Weakness Analysis - including disassembler + source code weakness analysis
- Binary Weakness Analysis - including disassembler + source code weakness analysis

**Effectiveness**: High

### Detection Method 5

**Method**: Dynamic Analysis with Automated Results Interpretation

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Highly cost effective:

- Database Scanners

Cost effective for partial coverage:

- Web Application Scanner
- Web Services Scanner

**Effectiveness**: High

### Detection Method 6

**Method**: Dynamic Analysis with Manual Results Interpretation

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Cost effective for partial coverage:

- Fuzz Tester
- Framework-based Fuzzer

**Effectiveness**: SOAR Partial

### Detection Method 7

**Method**: Manual Static Analysis - Source Code

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Highly cost effective:

- Manual Source Code Review (not inspections)

Cost effective for partial coverage:

- Focused Manual Spotcheck - Focused manual analysis of source

**Effectiveness**: High

### Detection Method 8

**Method**: Automated Static Analysis - Source Code

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Highly cost effective:

- Source code Weakness Analyzer
- Context-configured Source Code Weakness Analyzer

**Effectiveness**: High

### Detection Method 9

**Method**: Architecture or Design Review

According to SOAR \[REF-1479\], the following detection techniques may be useful:

Highly cost effective:

- Formal Methods / Correct-By-Construction

Cost effective for partial coverage:

- Inspection (IEEE 1028 standard) (can apply to requirements, design, source code, etc.)

**Effectiveness**: High

## Potential Mitigations

### Mitigation 1 (MIT-4)

Mitigation ID: MIT-4

**Phase**: Architecture and Design

**Strategy**: Libraries or Frameworks

Use a vetted library or framework that does not allow this weakness to occur or provides constructs that make this weakness easier to avoid \[REF-1482\].

For example, consider using persistence layers such as Hibernate or Enterprise Java Beans, which can provide significant protection against SQL injection if used properly.

### Mitigation 2 (MIT-27)

Mitigation ID: MIT-27

**Phase**: Architecture and Design

**Strategy**: Parameterization

If available, use structured mechanisms that automatically enforce the separation between data and code. These mechanisms may be able to provide the relevant quoting, encoding, and validation automatically, instead of relying on the developer to provide this capability at every point where output is generated.

Process SQL queries using prepared statements, parameterized queries, or stored procedures. These features should accept parameters or variables and support strong typing. Do not dynamically construct and execute query strings within these features using "exec" or similar functionality, since this may re-introduce the possibility of SQL injection. \[REF-867\]

### Mitigation 3 (MIT-17)

Mitigation ID: MIT-17

**Phase**: Architecture and Design

**Phase**: Operation

**Strategy**: Environment Hardening

Run your code using the lowest privileges that are required to accomplish the necessary tasks \[REF-76\]. If possible, create isolated accounts with limited privileges that are only used for a single task. That way, a successful attack will not immediately give the attacker access to the rest of the software or its environment. For example, database applications rarely need to run as the database administrator, especially in day-to-day operations.

Specifically, follow the principle of least privilege when creating user accounts to a SQL database. The database users should only have the minimum privileges necessary to use their account. If the requirements of the system indicate that a user can read and modify their own data, then limit their privileges so they cannot read/write others' data. Use the strictest permissions possible on all database objects, such as execute-only for stored procedures.

### Mitigation 4 (MIT-15)

Mitigation ID: MIT-15

**Phase**: Architecture and Design

For any security checks that are performed on the client side, ensure that these checks are duplicated on the server side, in order to avoid CWE-602. Attackers can bypass the client-side checks by modifying values after the checks have been performed, or by changing the client to remove the client-side checks entirely. Then, these modified values would be submitted to the server.

### Mitigation 5 (MIT-28)

Mitigation ID: MIT-28

**Phase**: Implementation

**Strategy**: Output Encoding

While it is risky to use dynamically-generated query strings, code, or commands that mix control and data together, sometimes it may be unavoidable. Properly quote arguments and escape any special characters within those arguments. The most conservative approach is to escape or filter all characters that do not pass an extremely strict allowlist (such as everything that is not alphanumeric or white space). If some special characters are still needed, such as white space, wrap each argument in quotes after the escaping/filtering step. Be careful of argument injection (CWE-88).

Instead of building a new implementation, such features may be available in the database or programming language. For example, the Oracle DBMS_ASSERT package can check or enforce that parameters have certain properties that make them less vulnerable to SQL injection. For MySQL, the mysql_real_escape_string() API function is available in both C and PHP.

### Mitigation 6 (MIT-5)

Mitigation ID: MIT-5

**Phase**: Implementation

**Strategy**: Input Validation

Assume all input is malicious. Use an "accept known good" input validation strategy, i.e., use a list of acceptable inputs that strictly conform to specifications. Reject any input that does not strictly conform to specifications, or transform it into something that does.

When performing input validation, consider all potentially relevant properties, including length, type of input, the full range of acceptable values, missing or extra inputs, syntax, consistency across related fields, and conformance to business rules. As an example of business rule logic, "boat" may be syntactically valid because it only contains alphanumeric characters, but it is not valid if the input is only expected to contain colors such as "red" or "blue."

Do not rely exclusively on looking for malicious or malformed inputs. This is likely to miss at least one undesirable input, especially if the code's environment changes. This can give attackers enough room to bypass the intended validation. However, denylists can be useful for detecting potential attacks or determining which inputs are so malformed that they should be rejected outright.

When constructing SQL query strings, use stringent allowlists that limit the character set based on the expected value of the parameter in the request. This will indirectly limit the scope of an attack, but this technique is less important than proper output encoding and escaping.

Note that proper output encoding, escaping, and quoting is the most effective solution for preventing SQL injection, although input validation may provide some defense-in-depth. This is because it effectively limits what will appear in output. Input validation will not always prevent SQL injection, especially if you are required to support free-form text fields that could contain arbitrary characters. For example, the name "O'Reilly" would likely pass the validation step, since it is a common last name in the English language. However, it cannot be directly inserted into the database because it contains the "'" apostrophe character, which would need to be escaped or otherwise handled. In this case, stripping the apostrophe might reduce the risk of SQL injection, but it would produce incorrect behavior because the wrong name would be recorded.

When feasible, it may be safest to disallow meta-characters entirely, instead of escaping them. This will provide some defense in depth. After the data is entered into the database, later processes may neglect to escape meta-characters before use, and you may not have control over those processes.

### Mitigation 7 (MIT-21)

Mitigation ID: MIT-21

**Phase**: Architecture and Design

**Strategy**: Enforcement by Conversion

When the set of acceptable objects, such as filenames or URLs, is limited or known, create a mapping from a set of fixed input values (such as numeric IDs) to the actual filenames or URLs, and reject all other inputs.

### Mitigation 8 (MIT-39)

Mitigation ID: MIT-39

**Phase**: Implementation

Ensure that error messages only contain minimal details that are useful to the intended audience and no one else. The messages need to strike the balance between being too cryptic (which can confuse users) or being too detailed (which may reveal more than intended). The messages should not reveal the methods that were used to determine the error. Attackers can use detailed information to refine or optimize their original attack, thereby increasing their chances of success.

If errors must be captured in some detail, record them in log messages, but consider what could occur if the log messages can be viewed by attackers. Highly sensitive information such as passwords should never be saved to log files.

Avoid inconsistent messaging that might accidentally tip off an attacker about internal state, such as whether a user account exists or not.

In the context of SQL Injection, error messages revealing the structure of a SQL query can help attackers tailor successful attack strings.

### Mitigation 9 (MIT-29)

Mitigation ID: MIT-29

**Phase**: Operation

**Strategy**: Firewall

Use an application firewall that can detect attacks against this weakness. It can be beneficial in cases in which the code cannot be fixed (because it is controlled by a third party), as an emergency prevention measure while more comprehensive software assurance measures are applied, or to provide defense in depth \[REF-1481.

**Effectiveness**: Moderate

**Effectiveness Notes**: An application firewall might not cover all possible input vectors. In addition, attack techniques might be available to bypass the protection mechanism, such as using malformed inputs that can still be processed by the component that receives those inputs. Depending on functionality, an application firewall might inadvertently reject or modify legitimate requests. Finally, some manual effort may be required for customization.

### Mitigation 10 (MIT-16)

Mitigation ID: MIT-16

**Phase**: Operation

**Phase**: Implementation

**Strategy**: Environment Hardening

When using PHP, configure the application so that it does not use register_globals. During implementation, develop the application so that it does not rely on this feature, but be wary of implementing a register_globals emulation that is subject to weaknesses such as CWE-95, CWE-621, and similar issues.

## Demonstrative Examples

### Demonstrative Example 1

In 2008, a large number of web servers were compromised using the same SQL injection attack string. This single string worked against many different programs. The SQL injection was then used to modify the web sites to serve malicious code.

### Demonstrative Example 2 (DX-209)

Demonstrative Example ID: DX-209

The following code dynamically constructs and executes a SQL query that searches for items matching a specified name. The query restricts the items displayed to those where owner matches the user name of the currently-authenticated user.

*Bad code (C#):*

```c#
...
string userName = ctx.getAuthenticatedUserName();
string query = "SELECT * FROM items WHERE owner = '" + userName + "' AND itemname = '" + ItemName.Text + "'";
sda = new SqlDataAdapter(query, conn);
DataTable dt = new DataTable();
sda.Fill(dt);
...
```

The query that this code intends to execute follows:

*Informative code:*

```
SELECT * FROM items WHERE owner = <userName> AND itemname = <itemName>;
```

However, because the query is constructed dynamically by concatenating a constant base query string and a user input string, the query only behaves correctly if itemName does not contain a single-quote character. If an attacker with the user name wiley enters the string:

*Attack code:*

```
name' OR 'a'='a
```

for itemName, then the query becomes the following:

*Attack code:*

```
SELECT * FROM items WHERE owner = 'wiley' AND itemname = 'name' OR 'a'='a';
```

The addition of the:

*Attack code:*

```
OR 'a'='a
```

condition causes the WHERE clause to always evaluate to true, so the query becomes logically equivalent to the much simpler query:

*Attack code:*

```
SELECT * FROM items;
```

This simplification of the query allows the attacker to bypass the requirement that the query only return items owned by the authenticated user; the query now returns all entries stored in the items table, regardless of their specified owner.

### Demonstrative Example 3

This example examines the effects of a different malicious value passed to the query constructed and executed in the previous example.

If an attacker with the user name wiley enters the string:

*Attack code:*

```
name'; DELETE FROM items; --
```

for itemName, then the query becomes the following two queries:

*Attack code (SQL):*

```sql
SELECT * FROM items WHERE owner = 'wiley' AND itemname = 'name';
DELETE FROM items;
--'
```

Many database servers, including Microsoft(R) SQL Server 2000, allow multiple SQL statements separated by semicolons to be executed at once. While this attack string results in an error on Oracle and other database servers that do not allow the batch-execution of statements separated by semicolons, on databases that do allow batch execution, this type of attack allows the attacker to execute arbitrary commands against the database.

Notice the trailing pair of hyphens (--), which specifies to most database servers that the remainder of the statement is to be treated as a comment and not executed. In this case the comment character serves to remove the trailing single-quote left over from the modified query. On a database where comments are not allowed to be used in this way, the general attack could still be made effective using a trick similar to the one shown in the previous example.

If an attacker enters the string

*Attack code:*

```
name'; DELETE FROM items; SELECT * FROM items WHERE 'a'='a
```

Then the following three valid statements will be created:

*Attack code:*

```
SELECT * FROM items WHERE owner = 'wiley' AND itemname = 'name';
DELETE FROM items;
SELECT * FROM items WHERE 'a'='a';
```

One traditional approach to preventing SQL injection attacks is to handle them as an input validation problem and either accept only characters from an allowlist of safe values or identify and escape a denylist of potentially malicious values. Allowlists can be a very effective means of enforcing strict input validation rules, but parameterized SQL statements require less maintenance and can offer more guarantees with respect to security. As is almost always the case, denylisting is riddled with loopholes that make it ineffective at preventing SQL injection attacks. For example, attackers can:

- Target fields that are not quoted
- Find ways to bypass the need for certain escaped meta-characters
- Use stored procedures to hide the injected meta-characters.

Manually escaping characters in input to SQL queries can help, but it will not make your application secure from SQL injection attacks.

Another solution commonly proposed for dealing with SQL injection attacks is to use stored procedures. Although stored procedures prevent some types of SQL injection attacks, they do not protect against many others. For example, the following PL/SQL procedure is vulnerable to the same SQL injection attack shown in the first example.

*Bad code (SQL):*

```sql
procedure get_item ( itm_cv IN OUT ItmCurTyp, usr in varchar2, itm in varchar2)
is open itm_cv for
' SELECT * FROM items WHERE ' || 'owner = '|| usr || ' AND itemname = ' || itm || ';
end get_item;
```

Stored procedures typically help prevent SQL injection attacks by limiting the types of statements that can be passed to their parameters. However, there are many ways around the limitations and many interesting statements that can still be passed to stored procedures. Again, stored procedures can prevent some exploits, but they will not make your application secure against SQL injection attacks.

### Demonstrative Example 4

MS SQL has a built-in function that enables shell command execution. An SQL injection in such a context could be disastrous. For example, a query of the form:

*Bad code (SQL):*

```sql
SELECT ITEM,PRICE FROM PRODUCT WHERE ITEM_CATEGORY='$user_input' ORDER BY PRICE
```

Where \$user_input is taken from an untrusted source.

If the user provides the string:

*Attack code:*

```
'; exec master..xp_cmdshell 'dir' --
```

The query will take the following form:

*Attack code:*

```
SELECT ITEM,PRICE FROM PRODUCT WHERE ITEM_CATEGORY=''; exec master..xp_cmdshell 'dir' --' ORDER BY PRICE
```

Now, this query can be broken down into:

1. a first SQL query: SELECT ITEM,PRICE FROM PRODUCT WHERE ITEM_CATEGORY='';
2. a second SQL query, which executes the dir command in the shell: exec master..xp_cmdshell 'dir'
3. an MS SQL comment: --' ORDER BY PRICE

As can be seen, the malicious input changes the semantics of the query into a query, a shell command execution and a comment.

### Demonstrative Example 5

This code intends to print a message summary given the message ID.

*Bad code (PHP):*

```php
$id = $_COOKIE["mid"];
mysql_query("SELECT MessageID, Subject FROM messages WHERE MessageID = '$id'");
```

The programmer may have skipped any input validation on \$id under the assumption that attackers cannot modify the cookie. However, this is easy to do with custom client code or even in the web browser.

While \$id is wrapped in single quotes in the call to mysql_query(), an attacker could simply change the incoming mid cookie to:

*Attack code:*

```
1432' or '1' = '1
```

This would produce the resulting query:

*Result code:*

```
SELECT MessageID, Subject FROM messages WHERE MessageID = '1432' or '1' = '1'
```

Not only will this retrieve message number 1432, it will retrieve all other messages.

In this case, the programmer could apply a simple modification to the code to eliminate the SQL injection:

*Good code (PHP):*

```php
$id = intval($_COOKIE["mid"]);
mysql_query("SELECT MessageID, Subject FROM messages WHERE MessageID = '$id'");
```

However, if this code is intended to support multiple users with different message boxes, the code might also need an access control check (CWE-285) to ensure that the application user has the permission to see that message.

### Demonstrative Example 6

This example attempts to take a last name provided by a user and enter it into a database.

*Bad code (Perl):*

```perl
$userKey = getUserID();
$name = getUserInput();

# ensure only letters, hyphens and apostrophe are allowed
$name = allowList($name, "^a-zA-z'-$");
$query = "INSERT INTO last_names VALUES('$userKey', '$name')";
```

While the programmer applies an allowlist to the user input, it has shortcomings. First of all, the user is still allowed to provide hyphens, which are used as comment structures in SQL. If a user specifies "--" then the remainder of the statement will be treated as a comment, which may bypass security logic. Furthermore, the allowlist permits the apostrophe, which is also a data / command separator in SQL. If a user supplies a name with an apostrophe, they may be able to alter the structure of the whole statement and even change control flow of the program, possibly accessing or modifying confidential information. In this situation, both the hyphen and apostrophe are legitimate characters for a last name and permitting them is required. Instead, a programmer may want to use a prepared statement or apply an encoding routine to the input to prevent any data / directive misinterpretations.

## Observed Examples

- [CVE-2024-6847](https://www.cve.org/CVERecord?id=CVE-2024-6847): SQL injection in AI chatbot via a conversation message
- [CVE-2025-26794](https://www.cve.org/CVERecord?id=CVE-2025-26794): SQL injection in e-mail agent through SQLite integration
- [CVE-2023-32530](https://www.cve.org/CVERecord?id=CVE-2023-32530): SQL injection in security product dashboard using crafted certificate fields
- [CVE-2021-42258](../../vulnrichment/2021/CVE-2021-42258.md): SQL injection in time and billing software, as exploited in the wild per CISA KEV.
- [CVE-2021-27101](../../vulnrichment/2021/CVE-2021-27101.md): SQL injection in file-transfer system via a crafted Host header, as exploited in the wild per CISA KEV.
- [CVE-2020-12271](../../vulnrichment/2020/CVE-2020-12271.md): SQL injection in firewall product's admin interface or user portal, as exploited in the wild per CISA KEV.
- [CVE-2019-3792](https://www.cve.org/CVERecord?id=CVE-2019-3792): An automation system written in Go contains an API that is vulnerable to SQL injection allowing the attacker to read privileged data.
- [CVE-2004-0366](https://www.cve.org/CVERecord?id=CVE-2004-0366): Chain: SQL injection in library intended for database authentication allows SQL injection and authentication bypass.
- [CVE-2008-2790](https://www.cve.org/CVERecord?id=CVE-2008-2790): SQL injection through an ID that was supposed to be numeric.
- [CVE-2008-2223](https://www.cve.org/CVERecord?id=CVE-2008-2223): SQL injection through an ID that was supposed to be numeric.
- [CVE-2007-6602](https://www.cve.org/CVERecord?id=CVE-2007-6602): SQL injection via user name.
- [CVE-2008-5817](https://www.cve.org/CVERecord?id=CVE-2008-5817): SQL injection via user name or password fields.
- [CVE-2003-0377](https://www.cve.org/CVERecord?id=CVE-2003-0377): SQL injection in security product, using a crafted group name.
- [CVE-2008-2380](https://www.cve.org/CVERecord?id=CVE-2008-2380): SQL injection in authentication library.
- [CVE-2017-11508](https://www.cve.org/CVERecord?id=CVE-2017-11508): SQL injection in vulnerability management and reporting tool, using a crafted password.

## Taxonomy Mappings

- **Taxonomy Mapping**:

  Taxonomy Name: PLOVER

  - **Entry Name**: SQL injection
- **Taxonomy Mapping**:

  Taxonomy Name: 7 Pernicious Kingdoms

  - **Entry Name**: SQL Injection
- **Taxonomy Mapping**:

  Taxonomy Name: CLASP

  - **Entry Name**: SQL injection
- **Taxonomy Mapping**:

  Taxonomy Name: OWASP Top Ten 2007

  - **Entry ID**: A2
  - **Entry Name**: Injection Flaws
  - **Mapping Fit**: CWE More Specific
- **Taxonomy Mapping**:

  Taxonomy Name: OWASP Top Ten 2004

  - **Entry ID**: A1
  - **Entry Name**: Unvalidated Input
  - **Mapping Fit**: CWE More Specific
- **Taxonomy Mapping**:

  Taxonomy Name: OWASP Top Ten 2004

  - **Entry ID**: A6
  - **Entry Name**: Injection Flaws
  - **Mapping Fit**: CWE More Specific
- **Taxonomy Mapping**:

  Taxonomy Name: WASC

  - **Entry ID**: 19
  - **Entry Name**: SQL Injection
- **Taxonomy Mapping**:

  Taxonomy Name: Software Fault Patterns

  - **Entry ID**: SFP24
  - **Entry Name**: Tainted input to command
- **Taxonomy Mapping**:

  Taxonomy Name: OMG ASCSM

  - **Entry ID**: ASCSM-CWE-89
- **Taxonomy Mapping**:

  Taxonomy Name: SEI CERT Oracle Coding Standard for Java

  - **Entry ID**: IDS00-J
  - **Entry Name**: Prevent SQL injection
  - **Mapping Fit**: Exact
- **Taxonomy Mapping**:

  Taxonomy Name: OpenSSF Secure Coding Guide for Python

  - **Entry ID**: pyscg-0010
  - **Entry Name**: Prevent SQL Injection
- **Taxonomy Mapping**:

  Taxonomy Name: OWASP Golang Secure Coding Practices Guide

  - **Entry Name**: Database Security

## Related Attack Patterns

- [CAPEC-108](https://capec.mitre.org/data/definitions/108.html)
- [CAPEC-109](https://capec.mitre.org/data/definitions/109.html)
- [CAPEC-110](https://capec.mitre.org/data/definitions/110.html)
- [CAPEC-470](https://capec.mitre.org/data/definitions/470.html)
- [CAPEC-66](https://capec.mitre.org/data/definitions/66.html)
- [CAPEC-7](https://capec.mitre.org/data/definitions/7.html)

## References

- rain.forest.puppy. NT Web Technology Vulnerabilities. Phrack Issue 54, Volume 8. 1998. --12. ---25 <https://phrack.org/issues/54/8> (accessed 2025-07-24) [REF-1460]
- Michael Howard, David LeBlanc, John Viega. 24 Deadly Sins of Software Security. McGraw-Hill. 2010 Section: "Sin 1: SQL Injection." Page 3. [REF-44]
- Michael Howard, David LeBlanc. Writing Secure Code. 2nd Edition. Microsoft Press. 2002. --12. ---04 <https://www.microsoftpressstore.com/store/writing-secure-code-9780735617223> Section: Chapter 12, "Database Input Issues" Page 397. [REF-7]
- OWASP. SQL Injection Prevention Cheat Sheet <https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html> (accessed 2025-08-04) [REF-867]
- Steven Friedl. SQL Injection Attacks by Example. 2007. --10. ---10 <http://www.unixwiz.net/techtips/sql-injection.html> [REF-868]
- Ferruh Mavituna. SQL Injection Cheat Sheet. 2007. --03. ---15 <https://web.archive.org/web/20080126180244/http://ferruh.mavituna.com/sql-injection-cheatsheet-oku/> (accessed 2023-04-07) [REF-869]
- David Litchfield, Chris Anley, John Heasman, Bill Grindlay. The Database Hacker's Handbook: Defending Database Servers. Wiley. 2005. --07. ---14 [REF-870]
- David Litchfield. The Oracle Hacker's Handbook: Hacking and Defending Oracle. Wiley. 2007. --01. ---30 [REF-871]
- Microsoft. SQL Injection. 2008. --12 <https://learn.microsoft.com/en-us/previous-versions/sql/sql-server-2008-r2/ms161953(v=sql.105)?redirectedfrom=MSDN> (accessed 2023-04-07) [REF-872]
- Microsoft Security Vulnerability Research & Defense. SQL Injection Attack <https://msrc.microsoft.com/blog/2008/05/sql-injection-attack/> (accessed 2023-04-07) [REF-873]
- Michael Howard. Giving SQL Injection the Respect it Deserves. 2008. --05. ---15 <https://learn.microsoft.com/en-us/archive/blogs/michael_howard/giving-sql-injection-the-respect-it-deserves> (accessed 2023-04-07) [REF-874]
- Frank Kim. Top 25 Series - Rank 2 - SQL Injection. SANS Software Security Institute. 2010. --03. ---01 <https://www.sans.org/blog/top-25-series-rank-2-sql-injection/> (accessed 2023-04-07) [REF-875]
- Sean Barnum, Michael Gegick. Least Privilege. 2005. --09. ---14 <https://web.archive.org/web/20211209014121/https://www.cisa.gov/uscert/bsi/articles/knowledge/principles/least-privilege> (accessed 2023-04-07) [REF-76]
- Mark Dowd, John McDonald, Justin Schuh. The Art of Software Security Assessment. 1st Edition. Addison Wesley. 2006 Section: Chapter 8, "SQL Queries", Page 431. [REF-62]
- Mark Dowd, John McDonald, Justin Schuh. The Art of Software Security Assessment. 1st Edition. Addison Wesley. 2006 Section: Chapter 17, "SQL Injection", Page 1061. [REF-62]
- Object Management Group (OMG). Automated Source Code Security Measure (ASCSM). 2016. --01 <http://www.omg.org/spec/ASCSM/1.0/> Section: ASCSM-CWE-89. [REF-962]
- Cybersecurity and Infrastructure Security Agency. Secure by Design Alert: Eliminating SQL Injection Vulnerabilities in Software. 2024. --03. ---25 <https://www.cisa.gov/resources-tools/resources/secure-design-alert-eliminating-sql-injection-vulnerabilities-software> (accessed 2024-07-14) [REF-1447]
- Gregory Larsen, E. Kenneth Hong Fong, David A. Wheeler, Rama S. Moorthy. State-of-the-Art Resources (SOAR) for Software Vulnerability Detection, Test, and Evaluation. 2014. --07 <https://www.ida.org/-/media/feature/publications/s/st/stateoftheart-resources-soar-for-software-vulnerability-detection-test-and-evaluation/p-5061.ashx> (accessed 2025-09-05) [REF-1479]
- D3FEND. D3FEND: Application Layer Firewall <https://d3fend.mitre.org/dao/artifact/d3f:ApplicationLayerFirewall/> (accessed 2025-09-06) [REF-1481]
- OWASP. Golang Secure Coding Practices guide. 2024 <https://github.com/OWASP/Go-SCP> (accessed 2026-10-19) Section: Database Security, page 65. [REF-1566]
- D3FEND. D3FEND: D3-TL Trusted Library <https://d3fend.mitre.org/technique/d3f:TrustedLibrary/> (accessed 2025-09-06) [REF-1482]
- OMG. Automated Technical Debt Measure, Version 2. 2024. --08 <https://www.omg.org/spec/ATDM2/1.0/PDF> (accessed 2026-07-16) [REF-1534]
- OpenSSF. Secure Coding Guide for Python <https://best.openssf.org/Secure-Coding-Guide-for-Python/> (accessed 2026-10-06) Section: 04 Neutralization. [REF-1541]

## Mapping Notes

- **Usage**: Allowed
- **Rationale**: This CWE entry is at the Base level of abstraction, which is a preferred level of abstraction for mapping to the root causes of vulnerabilities.
- **Comments**: Carefully read both the name and description to ensure that this mapping is an appropriate fit. Do not try to 'force' a mapping to a lower-level Base/Variant simply to comply with this preferred level of abstraction.
- **Reasons**: - **Reason**: Type: Acceptable-Use

## Notes

- **Note**:

  Type: Relationship

  SQL injection can be resultant from special character mismanagement, MAID, or denylist/allowlist problems. It can be primary to authentication errors.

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

  - **Modification Organization**: KDM Analytics
  - **Modification Date**: 2008-08-01
  - **Modification Version**: 1.0
  - **Modification ReleaseDate**: 2008-09-09
  - **Modification Comment**: added/updated white box definitions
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
  - **Modification Comment**: updated Applicable_Platforms, Common_Consequences, Modes_of_Introduction, Name, Relationships, Other_Notes, Relationship_Notes, Taxonomy_Mappings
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
  - **Modification Comment**: updated Observed_Examples
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-01-12
  - **Modification Version**: 1.2
  - **Modification ReleaseDate**: 2009-01-12
  - **Modification Comment**: updated Demonstrative_Examples, Description, Enabling_Factors_for_Exploitation, Modes_of_Introduction, Name, Observed_Examples, Other_Notes, Potential_Mitigations, References, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-03-10
  - **Modification Version**: 1.3
  - **Modification ReleaseDate**: 2009-03-10
  - **Modification Comment**: updated Potential_Mitigations
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-05-27
  - **Modification Version**: 1.4
  - **Modification ReleaseDate**: 2009-05-27
  - **Modification Comment**: updated Demonstrative_Examples, Name, Related_Attack_Patterns
- **Modification**:

  - **Modification Name**: KDM Analytics
  - **Modification Date**: 2009-07-17
  - **Modification Version**: 1.5
  - **Modification ReleaseDate**: 2009-07-27
  - **Modification Comment**: Improved the White_Box_Definition
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-07-27
  - **Modification Version**: 1.5
  - **Modification ReleaseDate**: 2009-07-27
  - **Modification Comment**: updated Description, Name, White_Box_Definitions
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2009-12-28
  - **Modification Version**: 1.7
  - **Modification ReleaseDate**: 2009-12-28
  - **Modification Comment**: updated Potential_Mitigations
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2010-02-16
  - **Modification Version**: 1.8
  - **Modification ReleaseDate**: 2010-02-16
  - **Modification Comment**: updated Demonstrative_Examples, Detection_Factors, Potential_Mitigations, References, Relationships, Taxonomy_Mappings
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2010-04-05
  - **Modification Version**: 1.8.1
  - **Modification ReleaseDate**: 2010-04-05
  - **Modification Comment**: updated Demonstrative_Examples, Potential_Mitigations
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2010-06-21
  - **Modification Version**: 1.9
  - **Modification ReleaseDate**: 2010-06-21
  - **Modification Comment**: updated Common_Consequences, Demonstrative_Examples, Description, Detection_Factors, Name, Potential_Mitigations, References, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2010-09-27
  - **Modification Version**: 1.10
  - **Modification ReleaseDate**: 2010-09-27
  - **Modification Comment**: updated Potential_Mitigations
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2011-03-29
  - **Modification Version**: 1.12
  - **Modification ReleaseDate**: 2011-03-30
  - **Modification Comment**: updated Demonstrative_Examples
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
  - **Modification Date**: 2011-06-27
  - **Modification Version**: 2.0
  - **Modification ReleaseDate**: 2011-06-27
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2011-09-13
  - **Modification Version**: 2.1
  - **Modification ReleaseDate**: 2011-09-13
  - **Modification Comment**: updated Potential_Mitigations, References
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2012-05-11
  - **Modification Version**: 2.2
  - **Modification ReleaseDate**: 2012-05-15
  - **Modification Comment**: updated Potential_Mitigations, References, Related_Attack_Patterns, Relationships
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
  - **Modification Date**: 2013-07-17
  - **Modification Version**: 2.5
  - **Modification ReleaseDate**: 2013-07-17
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2014-06-23
  - **Modification Version**: 2.7
  - **Modification ReleaseDate**: 2014-06-23
  - **Modification Comment**: updated Relationships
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
  - **Modification Date**: 2017-05-03
  - **Modification Version**: 2.11
  - **Modification ReleaseDate**: 2017-05-05
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2017-11-08
  - **Modification Version**: 3.0
  - **Modification ReleaseDate**: 2017-11-08
  - **Modification Comment**: updated Applicable_Platforms, Demonstrative_Examples, Enabling_Factors_for_Exploitation, Likelihood_of_Exploit, Modes_of_Introduction, Observed_Examples, References, Relationships, White_Box_Definitions
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2018-03-27
  - **Modification Version**: 3.1
  - **Modification ReleaseDate**: 2018-03-27
  - **Modification Comment**: updated References, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2019-01-03
  - **Modification Version**: 3.2
  - **Modification ReleaseDate**: 2019-01-03
  - **Modification Comment**: updated References, Relationships, Taxonomy_Mappings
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
  - **Modification Comment**: updated Potential_Mitigations, Relationships, Time_of_Introduction
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2020-06-25
  - **Modification Version**: 4.1
  - **Modification ReleaseDate**: 2020-06-25
  - **Modification Comment**: updated Demonstrative_Examples, Potential_Mitigations, Relationship_Notes
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2020-08-20
  - **Modification Version**: 4.2
  - **Modification ReleaseDate**: 2020-08-20
  - **Modification Comment**: updated Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2020-12-10
  - **Modification Version**: 4.3
  - **Modification ReleaseDate**: 2020-12-10
  - **Modification Comment**: updated Potential_Mitigations, Relationships
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2021-07-20
  - **Modification Version**: 4.5
  - **Modification ReleaseDate**: 2021-07-20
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
  - **Modification Comment**: updated Observed_Examples, References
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
  - **Modification Comment**: updated References, Relationships, Time_of_Introduction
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
  - **Modification Date**: 2024-02-29
  - **Modification Version**: 4.14
  - **Modification ReleaseDate**: 2024-02-29
  - **Modification Comment**: updated Demonstrative_Examples, Observed_Examples
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2024-07-16
  - **Modification Version**: 4.15
  - **Modification ReleaseDate**: 2024-07-16
  - **Modification Comment**: updated Alternate_Terms, Common_Consequences, Description, Diagram, References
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
  - **Modification Comment**: updated Applicable_Platforms, Demonstrative_Examples, References
- **Modification**:

  - **Modification Name**: CWE Content Team
  - **Modification Organization**: MITRE
  - **Modification Date**: 2025-09-09
  - **Modification Version**: 4.18
  - **Modification ReleaseDate**: 2025-09-09
  - **Modification Comment**: updated Detection_Factors, Potential_Mitigations, References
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
  - **Modification Comment**: updated Applicable_Platforms, Demonstrative_Examples, Dimensions, Name, References, Relationships, Taxonomy_Mappings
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
  - **Contribution Version**: 4.15
  - **Contribution ReleaseDate**: 2024-07-16
  - **Contribution Comment**: Provided diagram to improve CWE usability
- **Previous Entry Name**:

  Date: 2008-04-11

  SQL Injection
- **Previous Entry Name**:

  Date: 2008-09-09

  Failure to Sanitize Data into SQL Queries (aka 'SQL Injection')
- **Previous Entry Name**:

  Date: 2009-01-12

  Failure to Sanitize Data within SQL Queries (aka 'SQL Injection')
- **Previous Entry Name**:

  Date: 2009-05-27

  Failure to Preserve SQL Query Structure (aka 'SQL Injection')
- **Previous Entry Name**:

  Date: 2009-07-27

  Failure to Preserve SQL Query Structure ('SQL Injection')
- **Previous Entry Name**:

  Date: 2010-06-21

  Improper Sanitization of Special Elements used in an SQL Command ('SQL Injection')
- **Previous Entry Name**:

  Date: 2026-10-28

  Improper Neutralization of Special Elements used in an SQL Command ('SQL Injection')

---

© 2006–2026, The MITRE Corporation. CWE, CWSS, CWRAF, and the CWE logo are trademarks of The MITRE Corporation. Reproduced under the [CWE Terms of Use](https://cwe.mitre.org/about/termsofuse.html); entry text unchanged. Source: <https://cwe.mitre.org/data/definitions/89.html>
