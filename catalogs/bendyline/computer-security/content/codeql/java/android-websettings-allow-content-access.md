---
id: "codeql-java-android-websettings-allow-content-access"
title: "Android WebView settings allows access to content links (Java and Kotlin)"
aliases:
  - "java/android/websettings-allow-content-access"
  - "CWE-200"
codeql:
  id: "java/android/websettings-allow-content-access"
  language: "java"
  kind: "problem"
  severity: "warning"
  securitySeverity: 6.5
  precision: "medium"
  cwes:
    - "CWE-200"
---

# Android WebView settings allows access to content links

Access to content providers in a WebView can allow access to protected information by loading content:// links.

| Field | Value |
| --- | --- |
| Query | `java/android/websettings-allow-content-access` |
| Language | Java and Kotlin |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 6.5 |
| Precision | medium |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html) |
| Tags | `security` |

## Overview

Android can provide access to content providers within a WebView using the `setAllowContentAccess` setting.

Allowing access to content providers via `content://` URLs may allow JavaScript to access protected content.

## Recommendation

If your app does not require access to the `content://` URL functionality, you should explicitly disable the setting by calling `setAllowContentAccess(false)` on the settings of the WebView.

## Example

In the following (bad) example, access to `content://` URLs is explicitly allowed.

```java
WebSettings settings = webview.getSettings();

// BAD: WebView is configured to allow content access
settings.setAllowContentAccess(true);
```

In the following (good) example, access to `content://` URLs is explicitly denied.

```java
WebSettings settings = webview.getSettings();

// GOOD: WebView is configured to disallow content access
settings.setAllowContentAccess(false);
```

## References

- Android Documentation: [setAllowContentAccess](https://developer.android.com/reference/android/webkit/WebSettings#setAllowContentAccess%28boolean%29).
