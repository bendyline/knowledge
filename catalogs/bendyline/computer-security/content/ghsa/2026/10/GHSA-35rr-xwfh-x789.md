---
id: "ghsa-35rr-xwfh-x789"
title: "GHSA-35rr-xwfh-x789: Highcharts Core: `breadcrumbs.style` keys become SVG event-handler attributes"
aliases:
  - "GHSA-35rr-xwfh-x789"
  - "CVE-2026-118246"
order: 79738971
ghsa:
  id: "GHSA-35rr-xwfh-x789"
  severity: "HIGH"
  published: "2026-10-28T19:56:07Z"
  modified: "2026-10-28T19:56:07Z"
  ecosystems:
    - "npm"
  packages:
    - "highcharts"
  cwes:
    - "CWE-79"
---

# GHSA-35rr-xwfh-x789: Highcharts Core: \`breadcrumbs.style\` keys become SVG event-handler attributes

| Field | Value |
| --- | --- |
| Advisory | GHSA-35rr-xwfh-x789 |
| Aliases | CVE-2026-118246 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:A/VC:H/VI:H/VA:N/SC:L/SI:L/SA:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-28T19:56:07Z |
| Modified | 2026-10-28T19:56:07Z |
| Reviewed by GitHub | 2026-10-28T19:56:07Z |
| Published by NVD | 2026-10-28T18:17:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | highcharts | introduced 10.0.0, fixed 11.4.9 |  |
| npm | highcharts | introduced 12.0.0, fixed 12.6.1 |  |
| npm | highcharts | introduced 13.0.0, fixed 13.1.0 | \<= 13.0.2 |

## Details

##### Impact
The breadcrumbs `style` option is applied to the breadcrumb button as SVG attributes rather than as CSS, and the attribute names are not filtered. An attacker who controls the chart configuration can supply keys under `breadcrumbs.style` that name event handlers, and those keys become live handlers on the breadcrumb button, so the attacker's script runs in the origin of the page hosting the chart. The option is reached through `drilldown.breadcrumbs`, `navigation.breadcrumbs` and the `breadcrumbs` option of the treemap, sunburst and treegraph series. Exploitation requires that untrusted data reach the chart configuration and that a user drill down, or traverse into a level of a hierarchical series, so that the breadcrumbs render, and then hover over or activate the breadcrumb button. Charts rendered in styled mode do not apply the option and are not affected. Charts built with Highcharts Stock, Maps and Gantt are included, since those ship from the same package as Core.

##### Workarounds
Verified against published bundles on 10.0.0, 11.4.8, 12.3.0 and 13.0.2.

Load immediately after Highcharts, before any chart is created:

```js
// Workaround fix for all affected Highcharts versions: 10.0.0-13.0.2
((H)=>{const S=H.SVGElement.prototype,D=S._defaultSetter;S._defaultSetter=function _defaultSetter(v,k,e){/^on/i.test(k)||D.call(this,v,k,e)};})(Highcharts);
// End of the workaround fix
```

##### Obtaining the patched version
The patched releases are available from all the usual distribution channels. With npm, upgrade the affected package to the patched version listed above, for example `npm install highcharts@13.1.0`. If you load Highcharts from the CDN, use the versioned URLs on code.highcharts.com, for example `https://code.highcharts.com/13.1.0/highcharts.js`. For more on each installation method, see the [installation guide](https://www.highcharts.com/docs/getting-started/installation).

## References

- WEB: <https://github.com/highcharts/highcharts/security/advisories/GHSA-35rr-xwfh-x789>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-118246>
- WEB: <https://github.com/highcharts/highcharts/commit/b0fafdaaee7d0cac2ecfeb0eaf37b11cd40594ef>
- PACKAGE: <https://github.com/highcharts/highcharts>
- WEB: <https://github.com/highcharts/highcharts/releases/tag/v13.1.0>
