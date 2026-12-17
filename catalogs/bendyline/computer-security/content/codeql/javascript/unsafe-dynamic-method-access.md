---
id: "codeql-js-unsafe-dynamic-method-access"
title: "Unsafe dynamic method access (JavaScript and TypeScript)"
aliases:
  - "js/unsafe-dynamic-method-access"
  - "CWE-94"
codeql:
  id: "js/unsafe-dynamic-method-access"
  language: "javascript"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 9.3
  precision: "high"
  cwes:
    - "CWE-94"
---

# Unsafe dynamic method access

Invoking user-controlled methods on certain objects can lead to remote code execution.

| Field | Value |
| --- | --- |
| Query | `js/unsafe-dynamic-method-access` |
| Language | JavaScript and TypeScript |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.3 |
| Precision | high |
| Weaknesses | [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Tags | `security` |

## Overview

Calling a user-controlled method on certain objects can lead to invocation of unsafe functions, such as `eval` or the `Function` constructor. In particular, the global object contains the `eval` function, and any function object contains the `Function` constructor in its `constructor` property.

## Recommendation

Avoid invoking user-controlled methods on the global object or on any function object. Whitelist the permitted method names or change the type of object the methods are stored on.

## Example

In the following example, a message from the document's parent frame can invoke the `play` or `pause` method. However, it can also invoke `eval`. A malicious website could embed the page in an iframe and execute arbitrary code by sending a message with the name `eval`.

```javascript
// API methods
function play(data) {
  // ...
}
function pause(data) {
  // ...
}

window.addEventListener("message", (ev) => {
    let message = JSON.parse(ev.data);

    // Let the parent frame call the 'play' or 'pause' function 
    window[message.name](message.payload);
});
```

Instead of storing the API methods in the global scope, put them in an API object or Map. It is also good practice to prevent invocation of inherited methods like `toString` and `valueOf`.

```javascript
// API methods
let api = {
  play: function(data) {
    // ...
  },
  pause: function(data) {
    // ...
  }
};

window.addEventListener("message", (ev) => {
    let message = JSON.parse(ev.data);

    // Let the parent frame call the 'play' or 'pause' function
    if (!api.hasOwnProperty(message.name)) {
      return;
    }
    api[message.name](message.payload);
});
```

## References

- OWASP: [Code Injection](https://www.owasp.org/index.php/Code_Injection).
- MDN: [Global functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects#Function_properties).
- MDN: [Function constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function).
