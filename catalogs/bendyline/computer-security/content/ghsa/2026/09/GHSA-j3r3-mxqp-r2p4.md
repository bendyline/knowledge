---
id: "ghsa-j3r3-mxqp-r2p4"
title: "GHSA-j3r3-mxqp-r2p4: Angular SSR: XSS via Unescaped Processing Instruction (<?...?>) Nodes in Fallback Raw-Content Elements"
aliases:
  - "GHSA-j3r3-mxqp-r2p4"
  - "CVE-2026-88058"
order: 79739071
ghsa:
  id: "GHSA-j3r3-mxqp-r2p4"
  severity: "HIGH"
  published: "2026-09-28T20:39:26Z"
  modified: "2026-09-28T20:39:26Z"
  ecosystems:
    - "npm"
  packages:
    - "@angular/platform-server"
  cwes:
    - "CWE-116"
    - "CWE-79"
---

# GHSA-j3r3-mxqp-r2p4: Angular SSR: XSS via Unescaped Processing Instruction (\<?...?\>) Nodes in Fallback Raw-Content Elements

| Field | Value |
| --- | --- |
| Advisory | GHSA-j3r3-mxqp-r2p4 |
| Aliases | CVE-2026-88058 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-09-28T20:39:26Z |
| Modified | 2026-09-28T20:39:26Z |
| Reviewed by GitHub | 2026-09-28T20:39:26Z |
| Published by NVD | 2026-09-10T19:17:41Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @angular/platform-server | introduced 22.0.0, fixed 22.1.4 |  |
| npm | @angular/platform-server | introduced 21.0.0, fixed 21.2.22 |  |
| npm | @angular/platform-server | introduced 20.0.0, fixed 20.3.30 |  |
| npm | @angular/platform-server | introduced 0, last_affected 19.2.25 |  |

## Details

##### Summary
An XSS vulnerability exists in `@angular/platform-server` during server-side rendering (SSR) HTML serialization of `ProcessingInstruction` DOM nodes (`<?target data?>`, `nodeType === 7`) when nested inside fallback raw-content elements (`<noscript>`, `<iframe>`, `<noembed>`, `<noframes>`). While processing instruction data escaped `>` to `&gt;`, it did not check for or escape matching closing tags of ancestor fallback elements (e.g., `</noscript>`). When rendered in a browser with scripting enabled, an unescaped closing tag sequence in a processing instruction prematurely closes the fallback raw-content tag and causes subsequent sibling elements to execute as live HTML.

##### Technical Description
In HTML5 parsing, fallback raw-content elements (`<noscript>`, `<iframe>`, `<noembed>`, `<noframes>`) place the browser's HTML tokenizer into `RAWTEXT` mode. In `RAWTEXT` mode, processing instruction tokens (`<?...?>`) are treated as literal raw text rather than bogus comments, and the parser ignores `>` or `?>`. The only token sequence that terminates the container is an end tag matching the container tag name (`</noscript`, `</iframe`, etc.).

During server-side HTML serialization, processing instruction nodes previously only replaced `>` with `&gt;` (preventing bogus comment breakouts in normal HTML data states) but left `<` untouched. Crucially, processing instruction serialization never inspected ancestor fallback raw-content tags. As a result, if a `ProcessingInstruction` node inside `<noscript>` contained `</noscript ` in its data payload, it was emitted unescaped as `<?x </noscript ?>`.

##### Impact & Reachability
* **Reachability**: Processing instruction nodes cannot be authored directly through standard Angular template syntax (which parses `<?...>` into comment nodes in DOM position). Reaching this vulnerability requires application or library code calling `inject(DOCUMENT).createProcessingInstruction(target, data)` or `Renderer2` DOM insertion methods with untrusted user input passed to `data` inside a fallback raw-content container.
* **Impact**: In applications that programmatically construct processing instruction nodes inside fallback elements during server-side rendering, an attacker controlling the processing instruction data can break out of the container and execute arbitrary JavaScript in victims' browsers.

##### Proof of Concept (Minimal Reproduction)
```ts
import { Component, ElementRef, Renderer2, inject, DOCUMENT, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `<noscript id="host"></noscript>`
})
export class AppComponent implements AfterViewInit {
  private r = inject(Renderer2);
  private el = inject(ElementRef);
  private doc = inject(DOCUMENT);

  ngAfterViewInit() {
    const host = this.el.nativeElement.querySelector('#host');
    
    // Attacker-controlled input passed as Processing Instruction data
    const pi = this.doc.createProcessingInstruction('x', '</noscript ');
    this.r.appendChild(host, pi);
    
    // Sibling markup that should remain inert inside <noscript>
    const img = this.r.createElement('img');
    this.r.setAttribute(img, 'src', 'x');
    this.r.setAttribute(img, 'onerror', 'alert("SSR_PI_XSS")');
    this.r.appendChild(host, img);
  }
}
```
**Vulnerable SSR Output**:
```html
<noscript><?x </noscript ?><img src="x" onerror="alert('SSR_PI_XSS')"></noscript>
```

##### Workarounds
* Avoid passing untrusted user input into `document.createProcessingInstruction(target, data)` when the node is inserted into `<noscript>`, `<iframe>`, `<noembed>`, or `<noframes>` during server-side rendering.
* Manually sanitize or replace `<` with `&lt;` in any untrusted data passed to processing instruction nodes on the server.

## References

- WEB: <https://github.com/angular/angular/security/advisories/GHSA-j3r3-mxqp-r2p4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-88058>
- WEB: <https://github.com/angular/angular/issues/70146>
- WEB: <https://github.com/angular/angular/commit/73d8bbd27cb46495426d4132975a1355b47ad915>
- WEB: <https://github.com/angular/angular/commit/89b20568dfaee1ec8e0b3bcf1872acdddd2f4fef>
- WEB: <https://github.com/angular/angular/commit/ba3bc47b20b3d12f5eb141ec9c651373ae4d15e8>
- WEB: <https://github.com/angular/domino/commit/04f987dc08ff3736b427f50941adf1722458528f>
- PACKAGE: <https://github.com/angular/angular>
- WEB: <https://github.com/angular/angular/releases/tag/v20.3.30>
- WEB: <https://github.com/angular/angular/releases/tag/v21.2.22>
- WEB: <https://github.com/angular/angular/releases/tag/v22.1.4>
