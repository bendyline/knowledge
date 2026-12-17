---
id: "ghsa-6hgp-fmhr-mrg4"
title: "GHSA-6hgp-fmhr-mrg4: Highcharts Grid: `javascript:` URL in credits.href runs script on click"
aliases:
  - "GHSA-6hgp-fmhr-mrg4"
  - "CVE-2026-118255"
order: 79738971
ghsa:
  id: "GHSA-6hgp-fmhr-mrg4"
  severity: "HIGH"
  published: "2026-10-28T19:57:48Z"
  modified: "2026-10-28T19:57:48Z"
  ecosystems:
    - "npm"
  packages:
    - "@highcharts/dashboards"
    - "@highcharts/grid-pro"
  cwes:
    - "CWE-79"
---

# GHSA-6hgp-fmhr-mrg4: Highcharts Grid: \`javascript:\` URL in credits.href runs script on click

| Field | Value |
| --- | --- |
| Advisory | GHSA-6hgp-fmhr-mrg4 |
| Aliases | CVE-2026-118255 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:A/VC:H/VI:H/VA:N/SC:L/SI:L/SA:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-28T19:57:48Z |
| Modified | 2026-10-28T19:57:48Z |
| Reviewed by GitHub | 2026-10-28T19:57:48Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @highcharts/dashboards | introduced 3.2.0, fixed 4.0.0 | \<= 3.6.0 |
| npm | @highcharts/grid-pro | introduced 2.0.0, fixed 3.2.0 | \<= 3.1.0 |

## Details

##### Impact
An attacker who controls the Grid configuration can set `credits.href` to a `javascript:` URL. The value is not validated against an allowed-scheme list before it is applied to the credits link, so activating that link runs attacker-supplied script in the origin of the page hosting the Grid. Exploitation requires that untrusted data reach the Grid configuration and that a user activate the credits link. Script running this way has the same access to page data, storage and session state as the hosting application.

##### Workarounds
Paste in after the Grid Pro module is imported, before a Grid is created.

```javascript
const { AST } = Grid;

function sanitize(options) {
    const credits = options && options.credits;

    if (credits && typeof credits.href === 'string') {
        const filtered = AST.filterUserAttributes({ href: credits.href });

        if (!filtered.href) {
            delete credits.href;
        }
    }

    return options;
}

// Both Grid.grid() and grid.update() funnel through loadUserOptions, so one
// hook covers both entry points.
const { prototype } = Grid.Grid;
const loadUserOptions = prototype.loadUserOptions;

prototype.loadUserOptions = function (options, ...rest) {
    sanitize(options);
    return loadUserOptions.call(this, options, ...rest);
};
```

##### Obtaining the patched version
The patched releases are available from all the usual distribution channels. With npm, upgrade the affected package to the patched version listed above, for example `npm install @highcharts/grid-lite@3.2.0`. If you load Highcharts Grid from a CDN, use a versioned URL, for example `https://cdn.jsdelivr.net/npm/@highcharts/grid-lite@3.2.0/grid-lite.js`. For more on each installation method, see the [installation guide](https://www.highcharts.com/docs/grid/installation).

## References

- WEB: <https://github.com/highcharts/highcharts/security/advisories/GHSA-6hgp-fmhr-mrg4>
- WEB: <https://github.com/highcharts/highcharts/pull/25351>
- WEB: <https://github.com/highcharts/highcharts/commit/45b74403acafbe9f621c4a343506721d9129e991>
- PACKAGE: <https://github.com/highcharts/highcharts>
- WEB: <https://github.com/highcharts/highcharts/releases/tag/grid-v3.2.0>
