---
id: "ghsa-rmqc-xvr3-v46c"
title: "GHSA-rmqc-xvr3-v46c: Highcharts: dotted series.keys paths write to Object.prototype"
aliases:
  - "GHSA-rmqc-xvr3-v46c"
  - "CVE-2026-118250"
order: 79738971
ghsa:
  id: "GHSA-rmqc-xvr3-v46c"
  severity: "HIGH"
  published: "2026-10-28T19:56:18Z"
  modified: "2026-10-28T19:56:18Z"
  ecosystems:
    - "npm"
  packages:
    - "highcharts"
  cwes:
    - "CWE-1321"
---

# GHSA-rmqc-xvr3-v46c: Highcharts: dotted series.keys paths write to Object.prototype

| Field | Value |
| --- | --- |
| Advisory | GHSA-rmqc-xvr3-v46c |
| Aliases | CVE-2026-118250 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:H/VA:H/SC:L/SI:L/SA:L` |
| Weaknesses | [CWE-1321](https://cwe.mitre.org/data/definitions/1321.html) |
| Published | 2026-10-28T19:56:18Z |
| Modified | 2026-10-28T19:56:18Z |
| Reviewed by GitHub | 2026-10-28T19:56:18Z |
| Published by NVD | 2026-10-28T18:17:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | highcharts | introduced 12.0.0, fixed 12.6.1 |  |
| npm | highcharts | introduced 13.0.0, fixed 13.1.0 | \<= 13.0.2 |
| npm | highcharts | introduced 6.1.0, fixed 11.4.9 |  |

## Details

##### Impact
A dot-separated key path taken from `series.keys` is followed without filtering the individual segments. An attacker who controls `series.keys` and the matching point data can use a path such as `__proto__.polluted` to set arbitrary properties on `Object.prototype`. The resulting properties are visible to all JavaScript running in the page, not only to the chart. No user interaction is required beyond rendering the chart.

The injected properties are inert until other code on the page reads them, so consequences depend on the consuming application.

##### Workarounds
Drop-in fix - for any versions affected (6.1.0-13.0.2). Add the below IIFE to run after Highcharts is loaded.

```javascript
((H)=>{const X = H.isObject;H.Point.prototype.setNestedProperty = function setNestedProperty(t,e,i){let s=i.split(".");return s.some(t=>"__proto__"===t||"constructor"===t)||s.reduce(function(t,i,s,o){let r=o.length-1===s;return t[i]=r?e:X(t[i],!0)?t[i]:{},t[i]},t),t};})(Highcharts);
```

[Live demo & testing](https://jsfiddle.net/BlackLabel/z3rbtm7u/)

##### Obtaining the patched version
The patched releases are available from all the usual distribution channels. With npm, upgrade the affected package to the patched version listed above, for example `npm install highcharts@13.1.1`. If you load Highcharts from the CDN, use the versioned URLs on code.highcharts.com, for example `https://code.highcharts.com/13.1.1/highcharts.js`. For more on each installation method, see the [installation guide](https://www.highcharts.com/docs/getting-started/installation).

## References

- WEB: <https://github.com/highcharts/highcharts/security/advisories/GHSA-rmqc-xvr3-v46c>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-118250>
- WEB: <https://github.com/highcharts/highcharts/pull/25313>
- WEB: <https://github.com/highcharts/highcharts/commit/fd4ee8140732618bbe71295aba55398fb1f8fa9e>
- PACKAGE: <https://github.com/highcharts/highcharts>
- WEB: <https://github.com/highcharts/highcharts/releases/tag/v13.1.0>
