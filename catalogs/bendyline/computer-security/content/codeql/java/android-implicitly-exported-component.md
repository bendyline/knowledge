---
id: "codeql-java-android-implicitly-exported-component"
title: "Implicitly exported Android component (Java and Kotlin)"
aliases:
  - "java/android/implicitly-exported-component"
  - "CWE-926"
codeql:
  id: "java/android/implicitly-exported-component"
  language: "java"
  kind: "problem"
  severity: "warning"
  securitySeverity: 8.2
  precision: "high"
  cwes:
    - "CWE-926"
---

# Implicitly exported Android component

Android components with an '\<intent-filter\>' and no 'android\:exported' attribute are implicitly exported, which can allow for improper access to the components themselves and to their data.

| Field | Value |
| --- | --- |
| Query | `java/android/implicitly-exported-component` |
| Language | Java and Kotlin |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 8.2 |
| Precision | high |
| Weaknesses | [CWE-926](https://cwe.mitre.org/data/definitions/926.html) |
| Tags | `security` |

## Overview

The Android manifest file defines configuration settings for Android applications. In this file, components can be declared with intent filters which specify what the components can do and what types of intents the components can respond to. If the `android:exported` attribute is omitted from the component when an intent filter is included, then the component will be implicitly exported.

An implicitly exported component could allow for improper access to the component and its data.

## Recommendation

Explicitly set the `android:exported` attribute for every component or use permissions to limit access to the component.

## Example

In the example below, the `android:exported` attribute is omitted when an intent filter is used.

```xml
<manifest ... >
    <application ...
        <!-- BAD: this component is implicitly exported -->
        <activity>
            android:name=".Activity">
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
            </intent-filter>
        </activity>
    </application>
</manifest>
```

A corrected version sets the `android:exported` attribute to `false`.

```xml
<manifest ... >
    <application ...
        <!-- GOOD: this component is not exported due to 'android:exported' explicitly set to 'false'-->
        <activity>
            android:name=".Activity">
            android:exported="false"
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
            </intent-filter>
        </activity>
    </application>
</manifest>
```

## References

- Android Developers: [App Manifest Overview](https://developer.android.com/guide/topics/manifest/manifest-intro).
- Android Developers: [The \<intent-filter\> element](https://developer.android.com/guide/topics/manifest/intent-filter-element).
- Android Developers: [The android\:exported attribute](https://developer.android.com/guide/topics/manifest/activity-element#exported).
- Android Developers: [The android\:permission attribute](https://developer.android.com/guide/topics/manifest/activity-element#prmsn).
- Android Developers: [Safer component exporting](https://developer.android.com/about/versions/12/behavior-changes-12#exported).
