---
id: "codeql-js-missing-origin-check"
title: "Missing origin verification in `postMessage` handler (JavaScript and TypeScript)"
aliases:
  - "js/missing-origin-check"
  - "CWE-20"
  - "CWE-940"
codeql:
  id: "js/missing-origin-check"
  language: "javascript"
  kind: "problem"
  severity: "warning"
  securitySeverity: 5
  precision: "medium"
  cwes:
    - "CWE-20"
    - "CWE-940"
---

# Missing origin verification in \`postMessage\` handler

Missing origin verification in a \`postMessage\` handler allows any windows to send arbitrary data to the handler.

| Field | Value |
| --- | --- |
| Query | `js/missing-origin-check` |
| Language | JavaScript and TypeScript |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 5 |
| Precision | medium |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html), [CWE-940](https://cwe.mitre.org/data/definitions/940.html) |
| Tags | `correctness`, `security` |

## Overview

The `"message"` event is used to send messages between windows. An untrusted window can send a message to a trusted window, and it is up to the receiver to verify the legitimacy of the message. One way of performing that verification is to check the `origin` of the message ensure that it originates from a trusted window.

## Recommendation

Always verify the origin of incoming messages.

## Example

The example below uses a received message to execute some code. However, the origin of the message is not checked, so it might be possible for an attacker to execute arbitrary code.

```javascript
function postMessageHandler(event) {
    let origin = event.origin.toLowerCase();

    console.log(origin)
    // BAD: the origin property is not checked
    eval(event.data);
}

window.addEventListener('message', postMessageHandler, false);
```

The example is fixed below, where the origin is checked to be trusted. It is therefore not possible for a malicious user to perform an attack using an untrusted origin.

```javascript
function postMessageHandler(event) {
    console.log(event.origin)
    // GOOD: the origin property is checked
    if (event.origin === 'https://www.example.com') {
        // do something
    }
}

window.addEventListener('message', postMessageHandler, false);
```

## References

- [Window.postMessage()](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage).
- [Web message manipulation](https://portswigger.net/web-security/dom-based/web-message-manipulation).
- [The pitfalls of postMessage](https://labs.detectify.com/2016/12/08/the-pitfalls-of-postmessage/).
