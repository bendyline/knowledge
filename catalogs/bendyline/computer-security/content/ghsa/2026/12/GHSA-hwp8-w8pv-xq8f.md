---
id: "ghsa-hwp8-w8pv-xq8f"
title: "GHSA-hwp8-w8pv-xq8f: go-openapi swag: Uncontrolled resource consumption via YAML anchor/alias expansion in YAMLToJSON (\"billion laughs\") (DoS)"
aliases:
  - "GHSA-hwp8-w8pv-xq8f"
  - "CVE-2026-85280"
order: 79738788
ghsa:
  id: "GHSA-hwp8-w8pv-xq8f"
  severity: "HIGH"
  published: "2026-12-11T22:14:20Z"
  modified: "2026-12-11T22:14:20Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/go-openapi/swag/yamlutils"
  cwes:
    - "CWE-400"
    - "CWE-776"
---

# GHSA-hwp8-w8pv-xq8f: go-openapi swag: Uncontrolled resource consumption via YAML anchor/alias expansion in YAMLToJSON ("billion laughs") (DoS)

| Field | Value |
| --- | --- |
| Advisory | GHSA-hwp8-w8pv-xq8f |
| Aliases | CVE-2026-85280 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-776](https://cwe.mitre.org/data/definitions/776.html) |
| Published | 2026-12-11T22:14:20Z |
| Modified | 2026-12-11T22:14:20Z |
| Reviewed by GitHub | 2026-12-11T22:14:20Z |
| Published by NVD | 2026-12-10T23:17:33Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/go-openapi/swag/yamlutils | introduced 0, fixed 0.27.1 | \<= 0.27.0 |

## Details

##### Summary
  `yamlutils.YAMLToJSON` resolves YAML anchor/alias references by re-walking and re-expanding
  the aliased node tree on every reference (`yamlNode`, case `yaml.AliasNode`), rather than
  memoizing already-resolved aliases. A YAML document with a short chain of anchors, each
  does not benefit from the stdlib decoder's built-in max-nesting-depth guard (in place since
  Go 1.15). The same payload that crashes swag is rejected cleanly by `encoding/json.Unmarshal`.



##### Impact
  Denial of Service: an unauthenticated remote attacker who can get a YAML document parsed by
YAMLToJSON `(directly, or via any go-openapi/go-swagger consumer that
  validates or imports specs) can crash the serving process with a single request. Because the
  crash is a runtime `fatal error`, it is not recoverable within the process and takes down all
  in-flight requests being served by that process, not just the attacker's own request.

## References

- WEB: <https://github.com/go-openapi/swag/security/advisories/GHSA-hwp8-w8pv-xq8f>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-85280>
- WEB: <https://github.com/go-openapi/swag/pull/220>
- WEB: <https://github.com/go-openapi/swag/commit/bba3dcff9adadd0fcfc5a4c424828865baa95ba5>
- PACKAGE: <https://github.com/go-openapi/swag>
- WEB: <https://github.com/go-openapi/swag/releases/tag/v0.27.1>
