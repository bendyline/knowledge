---
id: "ghsa-grj7-r4jv-pw9j"
title: "GHSA-grj7-r4jv-pw9j: Highcharts Dashboards: `chartConstructor` is an unchecked lookup into the Highcharts namespace"
aliases:
  - "GHSA-grj7-r4jv-pw9j"
  - "CVE-2026-118245"
order: 79738971
ghsa:
  id: "GHSA-grj7-r4jv-pw9j"
  severity: "HIGH"
  published: "2026-10-28T19:55:41Z"
  modified: "2026-10-28T19:55:41Z"
  ecosystems:
    - "npm"
  packages:
    - "@highcharts/dashboards"
  cwes:
    - "CWE-79"
---

# GHSA-grj7-r4jv-pw9j: Highcharts Dashboards: \`chartConstructor\` is an unchecked lookup into the Highcharts namespace

| Field | Value |
| --- | --- |
| Advisory | GHSA-grj7-r4jv-pw9j |
| Aliases | CVE-2026-118245 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:N/SC:L/SI:L/SA:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-28T19:55:41Z |
| Modified | 2026-10-28T19:55:41Z |
| Reviewed by GitHub | 2026-10-28T19:55:41Z |
| Published by NVD | 2026-10-28T18:17:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @highcharts/dashboards | introduced 1.0.0, fixed 4.2.2 | \<= 4.2.1 |

## Details

##### Impact
The Highcharts component uses the value of `chartConstructor` to select a function from the Highcharts namespace and invokes it with the component's container element and its `chartOptions`, without checking the value against the supported chart constructors. An attacker who controls the dashboard configuration can therefore name any other public member of that namespace; utility functions in that namespace copy the supplied options onto the container element as properties or attributes, so markup and event handlers carried in `chartOptions` land in the page and run in the origin of the page hosting the dashboard. Exploitation requires that untrusted data reach the Dashboards component configuration. No user interaction is required beyond rendering the board.

##### Workarounds
If your board configuration comes from a source you do not fully control, paste this snippet right after importing libraries:
```ts
(function () {
    const HighchartsComponent =
        Dashboards && Dashboards.HighchartsComponent;

    if (!HighchartsComponent || !HighchartsComponent.prototype.createChart) {
        return; // HighchartsComponent not loaded
    }

    const allowedConstructors = [
        'chart',
        'stockChart',
        'mapChart',
        'ganttChart'
    ];
    const originalCreateChart = HighchartsComponent.prototype.createChart;

    HighchartsComponent.prototype.createChart = function () {
        if (allowedConstructors.indexOf(this.chartConstructor) === -1) {
            this.chartConstructor = 'chart';
        }

        return originalCreateChart.apply(this, arguments);
    };
}());
```

##### Obtaining the patched version
The patched releases are available from all the usual distribution channels. With npm, upgrade the affected package to the patched version listed above, for example `npm install @highcharts/dashboards@4.2.2`. If you load Highcharts Dashboards from a CDN, use a versioned URL, for example `https://code.highcharts.com/dashboards/4.2.2/dashboards.js`. For more on each installation method, see the [installation guide](https://www.highcharts.com/docs/dashboards/installation).

## References

- WEB: <https://github.com/highcharts/highcharts/security/advisories/GHSA-grj7-r4jv-pw9j>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-118245>
- WEB: <https://github.com/highcharts/highcharts/commit/98d3652cdc4f66fbccbbb8b4184ecd8f647f74de>
- PACKAGE: <https://github.com/highcharts/highcharts>
- WEB: <https://github.com/highcharts/highcharts/releases/tag/dashboards-v4.2.2>
