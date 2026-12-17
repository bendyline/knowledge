---
id: "ghsa-65hg-cf3f-5m39"
title: "GHSA-65hg-cf3f-5m39: Highcharts Core: HTML text parsing falls back to unfiltered `innerHTML` during printing"
aliases:
  - "GHSA-65hg-cf3f-5m39"
  - "CVE-2026-118244"
order: 79738971
ghsa:
  id: "GHSA-65hg-cf3f-5m39"
  severity: "HIGH"
  published: "2026-10-28T19:55:22Z"
  modified: "2026-10-28T19:55:23Z"
  ecosystems:
    - "npm"
  packages:
    - "highcharts"
  cwes:
    - "CWE-79"
---

# GHSA-65hg-cf3f-5m39: Highcharts Core: HTML text parsing falls back to unfiltered \`innerHTML\` during printing

| Field | Value |
| --- | --- |
| Advisory | GHSA-65hg-cf3f-5m39 |
| Aliases | CVE-2026-118244 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:L/UI:A/VC:H/VI:H/VA:N/SC:L/SI:L/SA:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-28T19:55:22Z |
| Modified | 2026-10-28T19:55:23Z |
| Reviewed by GitHub | 2026-10-28T19:55:22Z |
| Published by NVD | 2026-10-28T18:17:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | highcharts | introduced 12.0.0, fixed 12.6.1 |  |
| npm | highcharts | introduced 13.0.0, fixed 13.1.0 | \<= 13.0.2 |

## Details

##### Impact
When the HTML text parser cannot obtain a document from `DOMParser` because the call throws, it falls back to assigning the raw markup to the `innerHTML` of an element created in the hosting document, and the allow-list is applied only to the resulting DOM afterwards. In Chromium the Trusted Types policy callback that the parser uses throws while a `beforeprint` handler is running, so if the hosting page re-renders the chart from a `beforeprint` handler, every HTML-rendered text option parsed at that moment, such as `useHTML` titles, axis labels and data labels or text set by responsive rules, is inserted unsanitized, and event handlers embedded in that markup run in the origin of the page hosting the chart. Exploitation requires that untrusted data reach the chart configuration, that the hosting page update the chart from a `beforeprint` handler in Chromium, and that printing be started, which the print item of the exporting menu does on its own. Charts built with Highcharts Stock, Maps and Gantt are included, since those ship from the same package as Core.

##### Workarounds
**Drop-in fix - for any versions affected (12.0.0-13.0.2).**
Add the below IIFE to run after Highcharts is loaded. 
```
((n)=>{n.AST.prototype.parseMarkup=function parseMarkup(t){let e,i=[];t=t.trim().replace(/ style=(["'])/g," data-style=$1");try{e=new DOMParser().parseFromString(tI?tI.createHTML(t):t,"text/html")}catch{}if(!e)try{e=new DOMParser().parseFromString(t,"text/html")}catch{}e||((e=n.doc.implementation.createHTMLDocument("")).body.innerHTML=t);let s=(t,e)=>{let i=t.localName||t.nodeName.toLowerCase(),o={tagName:i};"#text"===i&&(o.textContent=t.textContent||"");let r=t.attributes;if(r){let t={};[].forEach.call(r,e=>{"data-style"===e.name?o.style=tB.parseStyle(e.value):t[e.name]=e.value}),o.attributes=t}if(t.childNodes.length){let e=[];[].forEach.call(t.childNodes,t=>{s(t,e)}),e.length&&(o.children=e)}e.push(o)};return[].forEach.call(e.body.childNodes,t=>s(t,i)),i};})(Highcharts);
```
[Live demo & testing](https://jsfiddle.net/BlackLabel/pb6jLf7g/)

##### Obtaining the patched version
The patched releases are available from all the usual distribution channels. With npm, upgrade the affected package to the patched version listed above, for example npm install highcharts@13.1.0. If you load Highcharts from the CDN, use the versioned URLs on code.highcharts.com, for example https://code.highcharts.com/13.1.0/highcharts.js. For more on each installation method, see the [installation guide](https://www.highcharts.com/docs/getting-started/installation).

## References

- WEB: <https://github.com/highcharts/highcharts/security/advisories/GHSA-65hg-cf3f-5m39>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-118244>
- WEB: <https://github.com/highcharts/highcharts/commit/abde7c576793bf50b0e0636e59b49630de6dd0d5>
- PACKAGE: <https://github.com/highcharts/highcharts>
- WEB: <https://github.com/highcharts/highcharts/releases/tag/v13.1.0>
