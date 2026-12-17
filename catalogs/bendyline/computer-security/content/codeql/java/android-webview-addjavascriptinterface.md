---
id: "codeql-java-android-webview-addjavascriptinterface"
title: "Access Java object methods through JavaScript exposure (Java and Kotlin)"
aliases:
  - "java/android/webview-addjavascriptinterface"
  - "CWE-79"
codeql:
  id: "java/android/webview-addjavascriptinterface"
  language: "java"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.8
  precision: "medium"
  cwes:
    - "CWE-79"
---

# Access Java object methods through JavaScript exposure

Exposing a Java object in a WebView with a JavaScript interface can lead to malicious JavaScript controlling the application.

| Field | Value |
| --- | --- |
| Query | `java/android/webview-addjavascriptinterface` |
| Language | Java and Kotlin |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.8 |
| Precision | medium |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Tags | `security` |

## Overview

Calling the `addJavascriptInterface` method of the `android.webkit.WebView` class allows the web pages of a WebView to access a Java object's methods via JavaScript.

Objects exposed to JavaScript are available in all frames of the WebView.

## Recommendation

If you need to expose Java objects to JavaScript, guarantee that no untrusted third-party content is loaded into the WebView.

## Example

In the following (bad) example, a Java object is exposed to JavaScript.

```java
import android.webkit.JavascriptInterface;
import android.database.sqlite.SQLiteOpenHelper;

class ExposedObject extends SQLiteOpenHelper {
    @JavascriptInterface
    public String studentEmail(String studentName) {
        // SQL injection
        String query = "SELECT email FROM students WHERE studentname = '" + studentName + "'";

        Cursor cursor = db.rawQuery(query, null);
        cursor.moveToFirst();
        String email = cursor.getString(0);

        return email;
    }
}

webview.getSettings().setJavaScriptEnabled(true);
webview.addJavaScriptInterface(new ExposedObject(), "exposedObject");
webview.loadData("", "text/html", null);

String name = "Robert'; DROP TABLE students; --";
// BAD: Untrusted input loaded into WebView
webview.loadUrl("javascript:alert(exposedObject.studentEmail(\""+ name +"\"))");
```

## References

- Android Documentation: [addJavascriptInterface](https://developer.android.com/reference/android/webkit/WebView#addJavascriptInterface%28java.lang.Object,%20java.lang.String%29)
