---
id: "codeql-java-unreachable-exit-in-loop"
title: "Loop with unreachable exit condition (Java and Kotlin)"
aliases:
  - "java/unreachable-exit-in-loop"
  - "CWE-835"
codeql:
  id: "java/unreachable-exit-in-loop"
  language: "java"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "medium"
  cwes:
    - "CWE-835"
---

# Loop with unreachable exit condition

An iteration or loop with an exit condition that cannot be reached is an indication of faulty logic and can likely lead to infinite looping.

| Field | Value |
| --- | --- |
| Query | `java/unreachable-exit-in-loop` |
| Language | Java and Kotlin |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | medium |
| Weaknesses | [CWE-835](https://cwe.mitre.org/data/definitions/835.html) |
| Tags | `security` |

## Overview

Loops can contain multiple exit conditions, either directly in the loop condition or as guards around `break` or `return` statements. If an exit condition cannot be satisfied, then the code is misleading at best, and the loop might not terminate.

## Recommendation

When writing a loop that is intended to terminate, make sure that all the necessary exit conditions can be satisfied and that loop termination is clear.

## Example

The following example shows a potentially infinite loop, since the inner loop condition is constantly true. Of course, the loop may or may not be infinite depending on the behavior of `shouldBreak`, but if this was intended as the only exit condition the loop should be rewritten to make this clear.

```java
for (int i=0; i<10; i++) {
    for (int j=0; i<10; j++) { // BAD: Potential infinite loop: i should be j
        // do stuff
        if (shouldBreak()) break;
    }
}
```

To fix the loop the condition is corrected to check the right variable.

```java
for (int i=0; i<10; i++) {
    for (int j=0; j<10; j++) { // GOOD: correct variable j
        // do stuff
        if (shouldBreak()) break;
    }
}
```

## References

- Java Language Specification: [Blocks and Statements](https://docs.oracle.com/javase/specs/jls/se11/html/jls-14.html).
