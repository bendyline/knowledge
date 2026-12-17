---
id: "codeql-js-incomplete-url-scheme-check"
title: "Incomplete URL scheme check (JavaScript and TypeScript)"
aliases:
  - "js/incomplete-url-scheme-check"
  - "CWE-20"
  - "CWE-184"
codeql:
  id: "js/incomplete-url-scheme-check"
  language: "javascript"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.8
  precision: "high"
  cwes:
    - "CWE-20"
    - "CWE-184"
---

# Incomplete URL scheme check

Checking for the "javascript:" URL scheme without also checking for "vbscript:" and "data:" suggests a logic error or even a security vulnerability.

| Field | Value |
| --- | --- |
| Query | `js/incomplete-url-scheme-check` |
| Language | JavaScript and TypeScript |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.8 |
| Precision | high |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html), [CWE-184](https://cwe.mitre.org/data/definitions/184.html) |
| Tags | `security`, `correctness` |

## Overview

URLs starting with `javascript:` can be used to encode JavaScript code to be executed when the URL is visited. While this is a powerful mechanism for creating feature-rich and responsive web applications, it is also a potential security risk: if the URL comes from an untrusted source, it might contain harmful JavaScript code. For this reason, many frameworks and libraries first check the URL scheme of any untrusted URL, and reject URLs with the `javascript:` scheme.

However, the `data:` and `vbscript:` schemes can be used to represent executable code in a very similar way, so any validation logic that checks against `javascript:`, but not against `data:` and `vbscript:`, is likely to be insufficient.

## Recommendation

Add checks covering both `data:` and `vbscript:`.

## Example

The following function validates a (presumably untrusted) URL `url`. If it starts with `javascript:` (case-insensitive and potentially preceded by whitespace), the harmless placeholder URL `about:blank` is returned to prevent code injection; otherwise `url` itself is returned.

```javascript
function sanitizeUrl(url) {
    let u = decodeURI(url).trim().toLowerCase();
    if (u.startsWith("javascript:"))
        return "about:blank";
    return url;
}
```

While this check provides partial projection, it should be extended to cover `data:` and `vbscript:` as well:

```javascript
function sanitizeUrl(url) {
    let u = decodeURI(url).trim().toLowerCase();
    if (u.startsWith("javascript:") || u.startsWith("data:") || u.startsWith("vbscript:"))
        return "about:blank";
    return url;
}
```

## References

- WHATWG: [URL schemes](https://wiki.whatwg.org/wiki/URL_schemes).
