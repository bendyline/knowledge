---
id: "ghsa-6rf4-v2fh-m6p4"
title: "GHSA-6rf4-v2fh-m6p4: SunEditor: Critical XSS vulnerability - sanitizer bypass"
aliases:
  - "GHSA-6rf4-v2fh-m6p4"
  - "CVE-2026-59167"
order: 79739075
ghsa:
  id: "GHSA-6rf4-v2fh-m6p4"
  severity: "CRITICAL"
  published: "2026-09-24T14:57:55Z"
  modified: "2026-09-24T14:57:55Z"
  ecosystems:
    - "npm"
  packages:
    - "suneditor"
  cwes:
    - "CWE-79"
---

# GHSA-6rf4-v2fh-m6p4: SunEditor: Critical XSS vulnerability - sanitizer bypass

| Field | Value |
| --- | --- |
| Advisory | GHSA-6rf4-v2fh-m6p4 |
| Aliases | CVE-2026-59167 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-09-24T14:57:55Z |
| Modified | 2026-09-24T14:57:55Z |
| Reviewed by GitHub | 2026-09-24T14:57:55Z |
| Published by NVD | 2026-09-23T14:17:07Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | suneditor | introduced 0, fixed 2.47.11 | \<= 2.47.10 |

## Details

#### Summary

SUNEDITOR `v2.47.10` appears to allow JavaScript execution through crafted namespaced HTML elements.

The sanitization logic does not fully remove executable event-handler attributes from certain custom/namespaced tags. As a result, an attacker may be able to inject HTML content that executes JavaScript when the rendered element is interacted with.

This behavior was observed after the changes introduced in this commit:

https://github.com/JiHong88/suneditor/commit/9ed405fb0de676e56cd0e6a13c19c103ad5948d3

---

#### Affected Version

Confirmed vulnerable:

* SUNEDITOR =< `2.47.10`

Potentially affected:

* Previous versions, if the same sanitization logic is still present

---

#### Proof of Concept

The following payload preserves an executable event handler:

```html
<a:b src="/x"><iframe src=javascript:alert(1)></iframe></a:b>

<p><a:b src="/x" onclick="document.body.style.background='red'">click</a:b></p>
```

Simplified PoC:

```html
<a:b src="/x" onclick="console.log('XSS:',document.domain,document.cookie)">click</a:b>
```

```html
<p><a:b src="/x" onmouseover="alert('XSS — '+document.domain)">📎 Click here for solutions</a:b></p>
```
---

#### Steps to Reproduce

1. Open SUNEDITOR using version `2.47.10`.
2. Insert the payload above into the editor.
3. Save or render the generated content.
4. Click the generated element.
5. Observe that JavaScript is executed.

---

#### Impact

This may allow an attacker to inject arbitrary JavaScript into rendered editor content.

Depending on how SUNEDITOR is integrated into an application, this could lead to:

* Stored XSS
* DOM manipulation
* Session theft
* Credential theft
* Account takeover actions performed in the victim’s browser context

---

#### Technical Details

The issue appears to be related to incomplete handling of namespaced/custom HTML elements such as:

```html
<a:b>
```

Event-handler attributes such as `onclick` can remain attached to these crafted elements and execute when interacted with.

This suggests that the sanitization process may not consistently normalize and validate custom or namespaced elements before applying attribute filtering.

---

#### Suggested Remediation

Possible mitigations include:

* Normalize DOM elements before sanitization.
* Explicitly reject or unwrap unknown/custom/namespaced tags.
* Strip all event-handler attributes from all elements, including unknown/custom elements.
* Re-validate sanitized output after browser DOM parsing.
* Add regression tests for namespaced/custom tag payloads.

---

## References

- WEB: <https://github.com/JiHong88/suneditor/security/advisories/GHSA-6rf4-v2fh-m6p4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-59167>
- WEB: <https://github.com/JiHong88/suneditor/issues/1646>
- WEB: <https://github.com/JiHong88/suneditor/commit/a94ace269c7102bfb6de58a27a6547bc4eb09045>
- PACKAGE: <https://github.com/JiHong88/suneditor>
- WEB: <https://github.com/JiHong88/suneditor/releases/tag/2.47.11>
