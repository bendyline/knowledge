---
id: "ghsa-gfvx-2c2g-38wq"
title: "GHSA-gfvx-2c2g-38wq: Highcharts: series column construction writes to Object.prototype"
aliases:
  - "GHSA-gfvx-2c2g-38wq"
  - "CVE-2026-118249"
order: 79738971
ghsa:
  id: "GHSA-gfvx-2c2g-38wq"
  severity: "HIGH"
  published: "2026-10-28T19:56:13Z"
  modified: "2026-10-28T19:56:13Z"
  ecosystems:
    - "npm"
  packages:
    - "highcharts"
  cwes:
    - "CWE-1321"
---

# GHSA-gfvx-2c2g-38wq: Highcharts: series column construction writes to Object.prototype

| Field | Value |
| --- | --- |
| Advisory | GHSA-gfvx-2c2g-38wq |
| Aliases | CVE-2026-118249 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:L/VA:H/SC:L/SI:L/SA:L` |
| Weaknesses | [CWE-1321](https://cwe.mitre.org/data/definitions/1321.html) |
| Published | 2026-10-28T19:56:13Z |
| Modified | 2026-10-28T19:56:13Z |
| Reviewed by GitHub | 2026-10-28T19:56:13Z |
| Published by NVD | 2026-10-28T18:17:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | highcharts | introduced 13.0.0, fixed 13.1.0 | \<= 13.0.2 |

## Details

##### Impact
When series columns are built from point objects, the point option keys are used directly as data column ids, so the write that populates a column reaches `Object.prototype` and the `Object` constructor. Keys named `__proto__` and `constructor` survive `JSON.parse` as own enumerable properties, so an attacker who controls the point objects can set integer-keyed properties on `Object.prototype`, one per point index, to values of their choosing. Named properties cannot be reached this way. The integer keys still affect every object in the page: reading an out-of-range index on any array or plain object returns the attacker's value, and `for...in` over any object yields the injected keys, so unrelated code can take branches it should not using attacker-supplied data, and rendering can fail as a side effect. The properties remain in place once the chart has been built, and no user interaction is required beyond rendering the chart.

Consequences beyond disruption depend on the consuming application.

##### Workarounds
Drop-in fix - for any versions affected (6.1.0-13.0.2).
Add the below IIFE to run after Highcharts is loaded.

```javascript
;!function(t){if(t&&t.Point&&!t.Point.prototype.protoPollutionPatched){var o=t.Point.prototype,r=o.optionsToObject,e=o.setNestedProperty,n=Object.prototype.hasOwnProperty;o.optionsToObject=function(t){if(t&&"object"==typeof t&&!Array.isArray(t)&&(n.call(t,"__proto__")||n.call(t,"constructor"))){var o={};for(var e in t)n.call(t,e)&&!c(e)&&(o[e]=t[e]);t=o}return r.call(this,t)},o.setNestedProperty=function(t,o,r){return String(r).split(".").some(c)?t:e.call(this,t,o,r)},o.protoPollutionPatched=!0}function c(t){return"__proto__"===t||"constructor"===t}}(Highcharts);
```

[Live demo & testing](https://jsfiddle.net/BlackLabel/nopc6vhj/)

##### Obtaining the patched version
The patched releases are available from all the usual distribution channels. With npm, upgrade the affected package to the patched version listed above, for example `npm install highcharts@13.1.0`. If you load Highcharts from the CDN, use the versioned URLs on code.highcharts.com, for example `https://code.highcharts.com/13.1.0/highcharts.js`. For more on each installation method, see the [installation guide](https://www.highcharts.com/docs/getting-started/installation).

## References

- WEB: <https://github.com/highcharts/highcharts/security/advisories/GHSA-gfvx-2c2g-38wq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-118249>
- WEB: <https://github.com/highcharts/highcharts/pull/25321>
- WEB: <https://github.com/highcharts/highcharts/commit/d3357705c8f348904441327e32f50ab528c3a205>
- PACKAGE: <https://github.com/highcharts/highcharts>
- WEB: <https://github.com/highcharts/highcharts/releases/tag/v13.1.0>
