---
id: "codeql-java-non-ssl-socket-factory"
title: "Failure to use SSL socket factories (Java and Kotlin)"
aliases:
  - "java/non-ssl-socket-factory"
  - "CWE-319"
codeql:
  id: "java/non-ssl-socket-factory"
  language: "java"
  kind: "problem"
  severity: "recommendation"
  securitySeverity: 7.5
  precision: "medium"
  cwes:
    - "CWE-319"
---

# Failure to use SSL socket factories

Connections that are specified by non-SSL socket factories can be intercepted by third parties.

| Field | Value |
| --- | --- |
| Query | `java/non-ssl-socket-factory` |
| Language | Java and Kotlin |
| Kind | problem |
| Severity | recommendation |
| Security severity (CVSS-style) | 7.5 |
| Precision | medium |
| Weaknesses | [CWE-319](https://cwe.mitre.org/data/definitions/319.html) |
| Tags | `security` |

## Overview

Various networking and Remote Method Invocation (RMI) methods may use `SocketFactories` to specify the kind of connections to use. Using the default factory or a non-SSL factory leads to vulnerable connections.

## Recommendation

Use SSL factories instead of the default factories. SSL factories can be found in `javax.net.ssl` or `java.rmi.ssl`. If you want to define your own custom factories, consider inheriting from one of the SSL factories.

## Example

The following example shows two ways of using RMI to export an object. The first use of `exportObject` uses the default socket factories. The second use of `exportObject` uses explicit SSL factories, which are preferable.

```java
public static void main(String[] args) {
    {
        try {
            TestImpl obj = new TestImpl();

            // BAD: default socket factory is used
            Test stub = (Test) UnicastRemoteObject.exportObject(obj, 0);
        } catch (Exception e) {
            // fail
        }
    }

    {
        try {
            TestImpl obj = new TestImpl();
            SslRMIClientSocketFactory csf = new SslRMIClientSocketFactory();
            SslRMIServerSocketFactory ssf = new SslRMIServerSocketFactory();

            // GOOD: SSL factories are used
            Test stub = (Test) UnicastRemoteObject.exportObject(obj, 0, csf, ssf);
        } catch (Exception e) {
            // fail
        }
    }
}
```

## References

- SEI CERT Oracle Coding Standard for Java: [SER03-J. Do not serialize unencrypted, sensitive data](https://wiki.sei.cmu.edu/confluence/display/java/SER03-J.+Do+not+serialize+unencrypted+sensitive+data).
- Java API Specification: [Class SSLSocketFactory](https://docs.oracle.com/en/java/javase/11/docs/api/java.base/javax/net/ssl/SSLSocketFactory.html).
- OWASP: [Transport Layer Protection Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Protection_Cheat_Sheet.html).
