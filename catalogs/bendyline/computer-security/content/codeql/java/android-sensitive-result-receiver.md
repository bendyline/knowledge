---
id: "codeql-java-android-sensitive-result-receiver"
title: "Leaking sensitive information through a ResultReceiver (Java and Kotlin)"
aliases:
  - "java/android/sensitive-result-receiver"
  - "CWE-927"
codeql:
  id: "java/android/sensitive-result-receiver"
  language: "java"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 8.2
  precision: "medium"
  cwes:
    - "CWE-927"
---

# Leaking sensitive information through a ResultReceiver

Sending sensitive data to a 'ResultReceiver' obtained from an untrusted source can allow malicious actors access to your information.

| Field | Value |
| --- | --- |
| Query | `java/android/sensitive-result-receiver` |
| Language | Java and Kotlin |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 8.2 |
| Precision | medium |
| Weaknesses | [CWE-927](https://cwe.mitre.org/data/definitions/927.html) |
| Tags | `security` |

## Overview

If a `ResultReceiver` is obtained from an untrusted source, such as an `Intent` received by an exported component, do not send it sensitive data. Otherwise, the information may be leaked to a malicious application.

## Recommendation

Do not send sensitive data to an untrusted `ResultReceiver`.

## Example

In the following (bad) example, sensitive data is sent to an untrusted `ResultReceiver`.

```java
// BAD: Sensitive data is sent to an untrusted result receiver 
void bad(String password) {
    Intent intent = getIntent();
    ResultReceiver rec = intent.getParcelableExtra("Receiver");
    Bundle b = new Bundle();
    b.putCharSequence("pass", password);
    rec.send(0, b); 
}
```

## References
