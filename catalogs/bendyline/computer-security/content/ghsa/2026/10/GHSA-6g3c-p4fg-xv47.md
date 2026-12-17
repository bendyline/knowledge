---
id: "ghsa-6g3c-p4fg-xv47"
title: "GHSA-6g3c-p4fg-xv47: Highcharts Grid: custom icon definition objects written with raw `setAttribute` on `<path>`"
aliases:
  - "GHSA-6g3c-p4fg-xv47"
  - "CVE-2026-118242"
order: 79738971
ghsa:
  id: "GHSA-6g3c-p4fg-xv47"
  severity: "HIGH"
  published: "2026-10-28T19:55:46Z"
  modified: "2026-10-28T19:55:46Z"
  ecosystems:
    - "npm"
  packages:
    - "@highcharts/grid-lite"
    - "@highcharts/grid-pro"
  cwes:
    - "CWE-79"
---

# GHSA-6g3c-p4fg-xv47: Highcharts Grid: custom icon definition objects written with raw \`setAttribute\` on \`\<path\>\`

| Field | Value |
| --- | --- |
| Advisory | GHSA-6g3c-p4fg-xv47 |
| Aliases | CVE-2026-118242 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:P/VC:H/VI:H/VA:N/SC:L/SI:L/SA:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-28T19:55:46Z |
| Modified | 2026-10-28T19:55:46Z |
| Reviewed by GitHub | 2026-10-28T19:55:46Z |
| Published by NVD | 2026-10-28T18:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @highcharts/grid-lite | introduced 2.3.0, fixed 3.2.0 | \<= 3.1.0 |
| npm | @highcharts/grid-pro | introduced 2.3.0, fixed 3.2.0 | \<= 3.1.0 |

## Details

##### Impact
A custom icon supplied under `rendering.icons` as an icon definition object is built by creating an SVG path for each of its child entries and setting every key of that entry as an attribute of the path, without filtering the attribute names; only the string form of the option is passed through the markup allow-list. An attacker who controls the Grid configuration can therefore supply child entries whose keys name event handlers, and those handlers execute in the origin of the page hosting the Grid. Custom icons take precedence over the built-in ones, so the attacker can replace icons that render without any further configuration, such as the sort icon shown in every column header by default and the pagination controls where pagination is enabled, and does not need any reference to a custom icon name. Exploitation requires that untrusted data reach the Grid configuration and that a user hover over or activate an affected icon.

##### Workarounds
If your Grid configuration comes from a source you do not fully control, paste this snippet right after importing the Grid module:

```ts
(function () {
    const GridNS = typeof Grid !== 'undefined' ? Grid : undefined;
    const GridClass = GridNS && GridNS.Grid;

    if (!GridClass || !GridClass.prototype.loadUserOptions) {
        return; // Grid not loaded
    }

    const allowedPathAttributes = [
        'd',
        'fill',
        'opacity',
        'stroke',
        'stroke-width',
        'stroke-linecap',
        'stroke-linejoin',
        'transform'
    ];

    const originalLoadUserOptions = GridClass.prototype.loadUserOptions;

    function sanitizeIconValue(value) {
        if (!value || typeof value === 'string') {
            return value;
        }

        const children = value.children || [];
        const sanitizedChildren = [];

        for (let i = 0; i < children.length; i++) {
            const child = children[i] || {};
            const clean = {};

            for (let j = 0; j < allowedPathAttributes.length; j++) {
                const attr = allowedPathAttributes[j];
                if (child[attr] !== undefined && child[attr] !== null) {
                    clean[attr] = child[attr];
                }
            }

            sanitizedChildren.push(clean);
        }

        return {
            width: value.width,
            height: value.height,
            viewBox: value.viewBox,
            fill: value.fill,
            children: sanitizedChildren
        };
    }

    function sanitizeIconsMap(icons) {
        if (!icons) {
            return icons;
        }

        const out = {};
        for (const key in icons) {
            if (Object.prototype.hasOwnProperty.call(icons, key)) {
                out[key] = sanitizeIconValue(icons[key]);
            }
        }
        return out;
    }

    GridClass.prototype.loadUserOptions = function (newOptions) {
        if (
            newOptions &&
            newOptions.rendering &&
            newOptions.rendering.icons
        ) {
            newOptions.rendering.icons = sanitizeIconsMap(
                newOptions.rendering.icons
            );
        }

        return originalLoadUserOptions.apply(this, arguments);
    };
}());
```

##### Obtaining the patched version
The patched releases are available from all the usual distribution channels. With npm, upgrade the affected package to the patched version listed above, for example `npm install @highcharts/grid-lite@3.2.0`. If you load Highcharts Grid from a CDN, use a versioned URL, for example `https://cdn.jsdelivr.net/npm/@highcharts/grid-lite@3.2.0/grid-lite.js`. For more on each installation method, see the [installation guide](https://www.highcharts.com/docs/grid/installation).

## References

- WEB: <https://github.com/highcharts/highcharts/security/advisories/GHSA-6g3c-p4fg-xv47>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-118242>
- WEB: <https://github.com/highcharts/highcharts/commit/8fc970658fee6601625b42da29d27c3ef7c45e30>
- PACKAGE: <https://github.com/highcharts/highcharts>
