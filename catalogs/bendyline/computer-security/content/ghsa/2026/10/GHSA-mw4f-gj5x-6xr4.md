---
id: "ghsa-mw4f-gj5x-6xr4"
title: "GHSA-mw4f-gj5x-6xr4: Highcharts Core: `javascript:` URL in an `xlink:href` attribute survives text filtering and reaches exported charts"
aliases:
  - "GHSA-mw4f-gj5x-6xr4"
  - "CVE-2026-116796"
order: 79738971
ghsa:
  id: "GHSA-mw4f-gj5x-6xr4"
  severity: "HIGH"
  published: "2026-10-28T19:55:10Z"
  modified: "2026-10-28T19:55:10Z"
  ecosystems:
    - "npm"
  packages:
    - "highcharts"
  cwes:
    - "CWE-79"
---

# GHSA-mw4f-gj5x-6xr4: Highcharts Core: \`javascript:\` URL in an \`xlink\:href\` attribute survives text filtering and reaches exported charts

| Field | Value |
| --- | --- |
| Advisory | GHSA-mw4f-gj5x-6xr4 |
| Aliases | CVE-2026-116796 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:L/UI:A/VC:H/VI:H/VA:N/SC:L/SI:L/SA:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-28T19:55:10Z |
| Modified | 2026-10-28T19:55:10Z |
| Reviewed by GitHub | 2026-10-28T19:55:10Z |
| Published by NVD | 2026-10-28T18:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | highcharts | introduced 10.3.2, fixed 11.4.9 |  |
| npm | highcharts | introduced 12.0.0, fixed 12.6.2 |  |
| npm | highcharts | introduced 13.0.0, fixed 13.1.1 | \<= 13.1.0 |

## Details

##### Impact
The filter applied to markup in text options checks `href`, `src` and a few similar attributes against an allowed-scheme list, but accepts `xlink:href` without that check, so an SVG anchor whose `xlink:href` is a `javascript:` URL passes the filter, whether or not the option is rendered with `useHTML`. In the live page the attribute is written without the XLink namespace, so browsers do not treat the anchor as a link there.

The attribute is preserved verbatim in the chart's serialised output: the SVG produced by the exporting module, including the default SVG download, declares the XLink namespace and contains the anchor, and so does the markup of the chart container. Any document that parses that output again, such as the downloaded SVG opened in a browser or a page that inlines exported or server-rendered chart markup, then holds a working link, and an attacker who controls the chart configuration can thereby run script in the origin of that document when a user activates the link.

Exploitation requires that untrusted data reach a text option such as the title, that the chart be exported or its markup be serialised and parsed again, and that a user activate the link.

##### Workarounds
Drop-in fix for all affected versions (10.3.2 - 13.1.0).

Add the below IIFE to run after Highcharts is loaded, before creating a chart.

```
!function(t){var e=t&&t.AST;if(e&&"function"==typeof e.filterUserAttributes&&!e.xlinkHrefPatched){var r=e.filterUserAttributes,n=Object.prototype.hasOwnProperty;e.filterUserAttributes=function(t){return t&&n.call(t,"xlink:href")&&!o(t["xlink:href"])&&delete t["xlink:href"],r.call(this,t)},e.xlinkHrefPatched=!0}function o(t){var r=e.allowedReferences||["https://","http://","mailto:","/","../","./","#"];return"string"==typeof t&&r.some(function(e){return 0===t.indexOf(e)})}}(Highcharts);
```

##### Obtaining the patched version
The patched releases are available from all the usual distribution channels. With npm, upgrade the affected package to the patched version listed above, for example `npm install highcharts@13.1.1`. If you load Highcharts from the CDN, use the versioned URLs on code.highcharts.com, for example `https://code.highcharts.com/13.1.1/highcharts.js`. For more on each installation method, see the [installation guide](https://www.highcharts.com/docs/getting-started/installation).

## References

- WEB: <https://github.com/highcharts/highcharts/security/advisories/GHSA-mw4f-gj5x-6xr4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-116796>
- WEB: <https://github.com/highcharts/highcharts/commit/6cf359fb144aa51fdc105e2b9bbd013439b02c88>
- PACKAGE: <https://github.com/highcharts/highcharts>
- WEB: <https://github.com/highcharts/highcharts/releases/tag/v13.1.1>
