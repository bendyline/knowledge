---
id: "codeql-java-android-websettings-javascript-enabled"
title: "Android WebView JavaScript settings (Java and Kotlin)"
aliases:
  - "java/android/websettings-javascript-enabled"
  - "CWE-79"
codeql:
  id: "java/android/websettings-javascript-enabled"
  language: "java"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.8
  precision: "medium"
  cwes:
    - "CWE-79"
---

# Android WebView JavaScript settings

Enabling JavaScript execution in a WebView can result in cross-site scripting attacks.

| Field | Value |
| --- | --- |
| Query | `java/android/websettings-javascript-enabled` |
| Language | Java and Kotlin |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.8 |
| Precision | medium |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Tags | `security` |

## Overview

Enabling JavaScript in an Android WebView allows the execution of JavaScript code in the context of the running application. This creates a cross-site scripting vulnerability.

For example, if your application's WebView allows for visiting web pages that you do not trust, it is possible for an attacker to lead the user to a page which loads malicious JavaScript.

You can enable or disable Javascript execution using the `setJavaScriptEnabled` method of the settings of a WebView.

## Recommendation

JavaScript execution is disabled by default. You can explicitly disable it by calling `setJavaScriptEnabled(false)` on the settings of the WebView.

If JavaScript is necessary, only load content from trusted servers using encrypted channels, such as HTTPS with certificate verification.

## Example

In the following (bad) example, a WebView has JavaScript enabled in its settings:

```java
WebSettings settings = webview.getSettings();
settings.setJavaScriptEnabled(true); // BAD: webview has JavaScript enabled
```

In the following (good) example, a WebView explicitly disallows JavaScript execution:

```java
WebSettings settings = webview.getSettings();
settings.setJavaScriptEnabled(false); // GOOD: webview has JavaScript disabled
```

## References

- Android documentation: [setJavaScriptEnabled](https://developer.android.com/reference/android/webkit/WebSettings#setJavaScriptEnabled%28boolean%29)
