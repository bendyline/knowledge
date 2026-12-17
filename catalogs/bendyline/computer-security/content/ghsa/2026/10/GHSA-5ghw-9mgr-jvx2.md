---
id: "ghsa-5ghw-9mgr-jvx2"
title: "GHSA-5ghw-9mgr-jvx2: Highcharts Grid Pro: cell-renderer `attributes` map written with raw `setAttribute`"
aliases:
  - "GHSA-5ghw-9mgr-jvx2"
  - "CVE-2026-116797"
order: 79738971
ghsa:
  id: "GHSA-5ghw-9mgr-jvx2"
  severity: "HIGH"
  published: "2026-10-28T19:56:02Z"
  modified: "2026-10-28T19:56:03Z"
  ecosystems:
    - "npm"
  packages:
    - "@highcharts/grid-pro"
    - "@highcharts/dashboards"
  cwes:
    - "CWE-79"
---

# GHSA-5ghw-9mgr-jvx2: Highcharts Grid Pro: cell-renderer \`attributes\` map written with raw \`setAttribute\`

| Field | Value |
| --- | --- |
| Advisory | GHSA-5ghw-9mgr-jvx2 |
| Aliases | CVE-2026-116797 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:P/VC:H/VI:H/VA:N/SC:L/SI:L/SA:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-28T19:56:02Z |
| Modified | 2026-10-28T19:56:03Z |
| Reviewed by GitHub | 2026-10-28T19:56:02Z |
| Published by NVD | 2026-10-28T18:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @highcharts/grid-pro | introduced 2.0.0, fixed 3.2.0 | \<= 3.1.0 |
| npm | @highcharts/dashboards | introduced 3.6.0, fixed 4.0.0; versions 3.6.0 |  |

## Details

##### Impact
The input-type cell renderers copy every entry of the renderer's `attributes` option onto the input or select element they create, without checking the attribute names. An attacker who controls the Grid configuration can supply entries under a column's `cells.renderer.attributes` or `cells.editMode.renderer.attributes` whose names are event handlers, and those handlers execute in the origin of the page hosting the Grid. A view renderer places the handler on the input rendered in every row of the column as soon as the Grid renders; an edit-mode renderer places it on the input created when a cell enters edit mode, and that input is focused immediately, so a `focus` handler runs as soon as the user starts editing. Exploitation requires that untrusted data reach the Grid configuration and that a user hover over or focus one of the rendered inputs, or begin editing a cell. The Pro DataGrid that shipped inside the Dashboards package is included.

##### Workarounds

If your column configuration comes from a source you do not fully control, paste this snippet right after importing the `Grid` module:

```ts
const ALLOWED_RENDERER_ATTRIBUTES = [
    'autofocus', 'checked', 'max', 'maxlength', 'min', 'minlength',
    'multiple', 'pattern', 'placeholder', 'size', 'step'
];

const scrubColumn = (column) => {
    const cells = column?.cells;

    for (const renderer of [cells?.renderer, cells?.editMode?.renderer]) {
        const attributes = renderer?.attributes;

        if (attributes) {
            for (const key of Object.keys(attributes)) {
                if (!ALLOWED_RENDERER_ATTRIBUTES.includes(key.toLowerCase())) {
                    delete attributes[key];
                }
            }
        }
    }

    return column;
};

const scrubOptions = (options) => {
    scrubColumn(options?.columnDefaults);
    (options?.columns || []).forEach(scrubColumn);
    return options;
};

const proto = Grid.Grid.prototype;

const loadUserOptions = proto.loadUserOptions;
proto.loadUserOptions = function (options, ...rest) {
    scrubOptions(Grid.defaultOptions);
    return loadUserOptions.call(this, scrubOptions(options), ...rest);
};

const updateColumn = proto.updateColumn;
proto.updateColumn = function (columnId, options, ...rest) {
    return updateColumn.call(this, columnId, scrubColumn(options), ...rest);
};
```

##### Obtaining the patched version
The patched releases are available from all the usual distribution channels. With npm, upgrade the affected package to the patched version listed above, for example `npm install @highcharts/grid-lite@3.2.0`. If you load Highcharts Grid from a CDN, use a versioned URL, for example `https://cdn.jsdelivr.net/npm/@highcharts/grid-lite@3.2.0/grid-lite.js`. For more on each installation method, see the [installation guide](https://www.highcharts.com/docs/grid/installation).

## References

- WEB: <https://github.com/highcharts/highcharts/security/advisories/GHSA-5ghw-9mgr-jvx2>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-116797>
- WEB: <https://github.com/highcharts/highcharts/commit/52abd4f8f8db87dd20eab7c01444112380e30e98>
- PACKAGE: <https://github.com/highcharts/highcharts>
