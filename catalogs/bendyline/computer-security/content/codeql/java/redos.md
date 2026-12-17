---
id: "codeql-java-redos"
title: "Inefficient regular expression (Java and Kotlin)"
aliases:
  - "java/redos"
  - "CWE-1333"
  - "CWE-400"
codeql:
  id: "java/redos"
  language: "java"
  kind: "problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-1333"
    - "CWE-400"
---

# Inefficient regular expression

A regular expression that requires exponential time to match certain inputs can be a performance bottleneck, and may be vulnerable to denial-of-service attacks.

| Field | Value |
| --- | --- |
| Query | `java/redos` |
| Language | Java and Kotlin |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html), [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Tags | `security` |

## Overview

Some regular expressions take a long time to match certain input strings to the point where the time it takes to match a string of length *n* is proportional to *nk* or even *2n*. Such regular expressions can negatively affect performance, or even allow a malicious user to perform a Denial of Service ("DoS") attack by crafting an expensive input string for the regular expression to match.

The regular expression engine provided by Java uses a backtracking non-deterministic finite automata to implement regular expression matching. While this approach is space-efficient and allows supporting advanced features like capture groups, it is not time-efficient in general. The worst-case time complexity of such an automaton can be polynomial or even exponential, meaning that for strings of a certain shape, increasing the input length by ten characters may make the automaton about 1000 times slower.

Typically, a regular expression is affected by this problem if it contains a repetition of the form `r*` or `r+` where the sub-expression `r` is ambiguous in the sense that it can match some string in multiple ways. More information about the precise circumstances can be found in the references.

Note that Java versions 9 and above have some mitigations against ReDoS; however they aren't perfect and more complex regular expressions can still be affected by this problem.

## Recommendation

Modify the regular expression to remove the ambiguity, or ensure that the strings matched with the regular expression are short enough that the time-complexity does not matter. Alternatively, an alternate regex library that guarantees linear time execution, such as Google's RE2J, may be used.

## Example

Consider this regular expression:

```java
^_(__|.)+_$
```

Its sub-expression `"(__|.)+?"` can match the string `"__"` either by the first alternative `"__"` to the left of the `"|"` operator, or by two repetitions of the second alternative `"."` to the right. Thus, a string consisting of an odd number of underscores followed by some other character will cause the regular expression engine to run for an exponential amount of time before rejecting the input.

This problem can be avoided by rewriting the regular expression to remove the ambiguity between the two branches of the alternative inside the repetition:

```java
^_(__|[^_])+_$
```

## References

- OWASP: [Regular expression Denial of Service - ReDoS](https://community.owasp.org/attacks/Regular_expression_Denial_of_Service_-_ReDoS).
- Wikipedia: [ReDoS](https://en.wikipedia.org/wiki/ReDoS).
- Wikipedia: [Time complexity](https://en.wikipedia.org/wiki/Time_complexity).
- James Kirrage, Asiri Rathnayake, Hayo Thielecke: [Static Analysis for Regular Expression Denial-of-Service Attacks](https://arxiv.org/abs/1301.0849).
