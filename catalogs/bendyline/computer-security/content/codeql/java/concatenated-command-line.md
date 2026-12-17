---
id: "codeql-java-concatenated-command-line"
title: "Building a command line with string concatenation (Java and Kotlin)"
aliases:
  - "java/concatenated-command-line"
  - "CWE-78"
  - "CWE-88"
codeql:
  id: "java/concatenated-command-line"
  language: "java"
  kind: "problem"
  severity: "error"
  securitySeverity: 9.8
  precision: "medium"
  cwes:
    - "CWE-78"
    - "CWE-88"
---

# Building a command line with string concatenation

Using concatenated strings in a command line is vulnerable to malicious insertion of special characters in the strings.

| Field | Value |
| --- | --- |
| Query | `java/concatenated-command-line` |
| Language | Java and Kotlin |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 9.8 |
| Precision | medium |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html), [CWE-88](https://cwe.mitre.org/data/definitions/88.html) |
| Tags | `security` |

## Overview

Code that builds a command line by concatenating strings that have been entered by a user allows the user to execute malicious code.

## Recommendation

Execute external commands using an array of strings rather than a single string. By using an array, many possible vulnerabilities in the formatting of the string are avoided.

## Example

In the following example, `latlonCoords` contains a string that has been entered by a user but not validated by the program. This allows the user to, for example, append an ampersand (&) followed by the command for a malicious program to the end of the string. The ampersand instructs Windows to execute another program. In the block marked 'BAD', `latlonCoords` is passed to `exec` as part of a concatenated string, which allows more than one command to be executed. However, in the block marked 'GOOD', `latlonCoords` is passed as part of an array, which means that `exec` treats it only as an argument.

```java
class Test {
    public static void main(String[] args) {
        // BAD: user input might include special characters such as ampersands
        {
            String latlonCoords = args[1];
            Runtime rt = Runtime.getRuntime();
            Process exec = rt.exec("cmd.exe /C latlon2utm.exe " + latlonCoords);
        }

        // GOOD: use an array of arguments instead of executing a string
        {
            String latlonCoords = args[1];
            Runtime rt = Runtime.getRuntime();
            Process exec = rt.exec(new String[] {
                    "c:\\path\to\latlon2utm.exe",
                    latlonCoords });
        }
    }
}
```

## References

- OWASP: [Command Injection](https://community.owasp.org/attacks/Command_Injection).
- SEI CERT Oracle Coding Standard for Java: [IDS07-J. Sanitize untrusted data passed to the Runtime.exec() method](https://wiki.sei.cmu.edu/confluence/display/java/IDS07-J.+Sanitize+untrusted+data+passed+to+the+Runtime.exec%28%29+method).
