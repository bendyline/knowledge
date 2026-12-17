---
id: "ghsa-r5wg-q8fc-p6w2"
title: "GHSA-r5wg-q8fc-p6w2: Highcharts Grid parses pagination language options as HTML"
aliases:
  - "GHSA-r5wg-q8fc-p6w2"
  - "CVE-2026-118254"
order: 79738971
ghsa:
  id: "GHSA-r5wg-q8fc-p6w2"
  severity: "HIGH"
  published: "2026-10-28T19:57:34Z"
  modified: "2026-10-28T19:57:34Z"
  ecosystems:
    - "npm"
  packages:
    - "@highcharts/grid-lite"
    - "@highcharts/grid-pro"
  cwes:
    - "CWE-79"
---

# GHSA-r5wg-q8fc-p6w2: Highcharts Grid parses pagination language options as HTML

| Field | Value |
| --- | --- |
| Advisory | GHSA-r5wg-q8fc-p6w2 |
| Aliases | CVE-2026-118254 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:N/SC:L/SI:L/SA:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-28T19:57:34Z |
| Modified | 2026-10-28T19:57:34Z |
| Reviewed by GitHub | 2026-10-28T19:57:34Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @highcharts/grid-lite | introduced 2.0.0, fixed 3.2.0 | \<= 3.1.0 |
| npm | @highcharts/grid-pro | introduced 2.0.0, fixed 3.2.0 | \<= 3.1.0 |

## Details

##### Impact
The pagination language strings are written into the DOM as markup rather than as text. An attacker who controls those language options can supply elements carrying event handlers, and those handlers execute in the origin of the page hosting the Grid when the pagination controls render. Exploitation requires that untrusted data reach the Grid language configuration and that pagination be enabled on the Grid.

##### Workarounds
Run this once after loading the Grid, before creating any grid:
```javascript
{
    const Pagination = Grid.Pagination;

    const escapeLang = (pagination) => {
        const lang = pagination.lang;
        if (!lang) {
            return;
        }

        for (const key of ['pageInfo', 'pageSizeLabel']) {
            if (typeof lang[key] === 'string') {
                lang[key] = lang[key].replace(/</g, '&lt;');
            }
        }
    };

    for (const name of ['updatePageInfo', 'renderPageSizeSelector']) {
        const original = Pagination.prototype[name];

        Pagination.prototype[name] = function (...args) {
            escapeLang(this);
            return original.apply(this, args);
        };
    }
}
```

##### Obtaining the patched version
The patched releases are available from all the usual distribution channels. With npm, upgrade the affected package to the patched version listed above, for example `npm install @highcharts/grid-lite@3.2.0`. If you load Highcharts Grid from a CDN, use a versioned URL, for example `https://cdn.jsdelivr.net/npm/@highcharts/grid-lite@3.2.0/grid-lite.js`. For more on each installation method, see the [installation guide](https://www.highcharts.com/docs/grid/installation).

## References

- WEB: <https://github.com/highcharts/highcharts/security/advisories/GHSA-r5wg-q8fc-p6w2>
- WEB: <https://github.com/highcharts/highcharts/commit/1e8ded84d52191883965641b863cf0c73eb759aa>
- PACKAGE: <https://github.com/highcharts/highcharts>
- WEB: <https://github.com/highcharts/highcharts/releases/tag/grid-v3.2.0>
