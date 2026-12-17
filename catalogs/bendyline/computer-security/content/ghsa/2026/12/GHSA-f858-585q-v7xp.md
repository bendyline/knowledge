---
id: "ghsa-f858-585q-v7xp"
title: "GHSA-f858-585q-v7xp: FlexViz: Cross-site scripting through a map style in a shared or imported dashboard spec"
aliases:
  - "GHSA-f858-585q-v7xp"
order: 79738798
ghsa:
  id: "GHSA-f858-585q-v7xp"
  severity: "HIGH"
  published: "2026-12-01T17:41:14Z"
  modified: "2026-12-01T17:41:14Z"
  ecosystems:
    - "PyPI"
  packages:
    - "flexviz"
  cwes:
    - "CWE-1395"
    - "CWE-79"
---

# GHSA-f858-585q-v7xp: FlexViz: Cross-site scripting through a map style in a shared or imported dashboard spec

| Field | Value |
| --- | --- |
| Advisory | GHSA-f858-585q-v7xp |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:L/A:N` |
| Weaknesses | [CWE-1395](https://cwe.mitre.org/data/definitions/1395.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-12-01T17:41:14Z |
| Modified | 2026-12-01T17:41:14Z |
| Reviewed by GitHub | 2026-12-01T17:41:14Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | flexviz | introduced 0.1.0b1, fixed 0.1.0b5 | \<= 0.1.0b4 |

## Details

##### Impact

FlexViz 0.1.0b1 to 0.1.0b4 load plotly.js 3.0.0, which bundles maplibre-gl 4.7.1. This maplibre-gl version has CVE-2026-85061: its attribution sanitizer can let an HTML event handler through.

FlexViz passes the layout of each figure in a spec to Plotly unchanged. A crafted spec with a map figure can set an inline map style whose source attribution holds HTML. When a person opens such a spec, for example through a `/view` share URL or the Import button, script runs in their browser on the origin of the FlexViz server. No click is necessary.

The FlexViz server has no authentication. So the script can query the data sources registered on that server and send the results elsewhere. The attacker only needs the victim to open a link to a FlexViz server that the victim can reach, also on localhost or a trusted network.

##### Patches

FlexViz 0.1.0b5 loads plotly.js 4.1.1, which bundles maplibre-gl 6.9.0 with the fix. Upgrade to 0.1.0b5 or later.

##### Workarounds

```py
pip install flexviz==0.1.0b5
```

A more recent version can be used as well.

## References

- WEB: <https://github.com/flex-analytics/flexviz/security/advisories/GHSA-f858-585q-v7xp>
- WEB: <https://github.com/maplibre/maplibre-gl-js/security/advisories/GHSA-jrc7-96c5-q579>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-85061>
- WEB: <https://github.com/flex-analytics/flexviz/pull/105>
- WEB: <https://github.com/flex-analytics/flexviz/commit/7476be755794e30ab0b40bebf3c84d8c37ab835d>
- PACKAGE: <https://github.com/flex-analytics/flexviz>
- WEB: <https://github.com/flex-analytics/flexviz/releases/tag/v0.1.0b5>

## Additional data

- **aliases**: (none)
