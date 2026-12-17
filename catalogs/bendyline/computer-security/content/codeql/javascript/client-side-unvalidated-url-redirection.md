---
id: "codeql-js-client-side-unvalidated-url-redirection"
title: "Client-side URL redirect (JavaScript and TypeScript)"
aliases:
  - "js/client-side-unvalidated-url-redirection"
  - "CWE-79"
  - "CWE-116"
  - "CWE-601"
codeql:
  id: "js/client-side-unvalidated-url-redirection"
  language: "javascript"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 6.1
  precision: "high"
  cwes:
    - "CWE-79"
    - "CWE-116"
    - "CWE-601"
---

# Client-side URL redirect

Client-side URL redirection based on unvalidated user input may cause redirection to malicious web sites.

| Field | Value |
| --- | --- |
| Query | `js/client-side-unvalidated-url-redirection` |
| Language | JavaScript and TypeScript |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 6.1 |
| Precision | high |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html), [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-601](https://cwe.mitre.org/data/definitions/601.html) |
| Tags | `security` |

## Overview

Redirecting to a URL that is constructed from parts of the DOM that may be controlled by an attacker can facilitate phishing attacks. In these attacks, unsuspecting users can be redirected to a malicious site that looks very similar to the real site they intend to visit, but which is controlled by the attacker.

## Recommendation

To guard against untrusted URL redirection, it is advisable to avoid putting user input directly into a redirect URL. Instead, maintain a list of authorized redirects on the server; then choose from that list based on the user input provided.

## Example

The following example uses a regular expression to extract a query parameter from the document URL, and then uses it to construct a new URL to redirect to without any further validation. This may allow an attacker to craft a link that redirects from a trusted website to some arbitrary website of their choosing, which facilitates phishing attacks:

```javascript
window.location = /.*redirect=([^&]*).*/.exec(document.location.href)[1];
```

## References

- OWASP: [XSS Unvalidated Redirects and Forwards Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html).
