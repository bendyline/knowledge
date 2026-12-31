---
id: "ghsa-package-pypi-datamodel-code-generator"
title: "datamodel-code-generator"
aliases:
  - "PyPI/datamodel-code-generator"
  - "datamodel-code-generator (PyPI)"
  - "pkg:pypi/datamodel-code-generator"
ghsaPackage:
  ecosystem: "PyPI"
  name: "datamodel-code-generator"
  advisories: 14
  high: 13
  low: 1
  latest: "2026-10-08"
---

# datamodel-code-generator

Security advisories reviewed by GitHub for the PyPI package datamodel-code-generator: 14 advisories (13 high, 1 low), most recently published 2026-10-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=datamodel-code-generator>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-77xj-x4rm-935c](../../2026/10/GHSA-77xj-x4rm-935c.md) (CVE-2026-107377) | HIGH | datamodel-code-generator: Protobuf weak-import path traversal allows files to be written outside the temporary directory | introduced 0.59.0, fixed 0.81.0 | 0.81.0 | 2026-10-08 |
| [GHSA-wjv6-jcfj-mf9r](https://github.com/advisories/GHSA-wjv6-jcfj-mf9r) (CVE-2026-54654) | HIGH | \`datamodel-code-generator\` vulnerable to code injection via unescaped carriage return in \`--extra-template-data\` \`comment\` field | introduced 0.14.1, fixed 0.60.2 | 0.60.2 | 2026-07-28 |
| [GHSA-8359-h9fx-j6v9](https://github.com/advisories/GHSA-8359-h9fx-j6v9) (CVE-2026-55389) | HIGH | datamodel-code-generator vulnerable to arbitrary local file read via JSON-Schema \`\$ref\` (\`file://\` and \`../\` traversal), bypassing \`--no-allow-remote-refs\` | introduced 0, fixed 0.62.0 | 0.62.0 | 2026-07-28 |
| [GHSA-386q-5hp3-95m9](https://github.com/advisories/GHSA-386q-5hp3-95m9) (CVE-2026-54653) | HIGH | \`datamodel-code-generator\` vulnerable to code injection in via attacker-controlled \`default_factory\` schema field | introduced 0.17.0, fixed 0.60.2 | 0.60.2 | 2026-07-28 |
| [GHSA-vx7x-vcc2-c44g](https://github.com/advisories/GHSA-vx7x-vcc2-c44g) (CVE-2026-55391) | HIGH | datamodel-code-generator vulnerable to SSRF protection bypass via DNS rebinding | introduced 0, fixed 0.63.0 | 0.63.0 | 2026-07-28 |
| [GHSA-8m8r-38jm-f355](https://github.com/advisories/GHSA-8m8r-38jm-f355) (CVE-2026-54656) | HIGH | \`datamodel-code-generator\` vulnerable to code execution on import via unescaped \`validators\` entries in --extra-template-data | introduced 0.52.1, fixed 0.60.2 | 0.60.2 | 2026-07-28 |
| [GHSA-954p-556p-r752](https://github.com/advisories/GHSA-954p-556p-r752) (CVE-2026-54690) | HIGH | datamodel-code-generator vulnerable to SSRF via JSON-Schema \`\$ref\` to HTTP URL (silent by default) | introduced 0.9.1, fixed 0.61.0 | 0.61.0 | 2026-07-28 |
| [GHSA-5578-w22f-pfx9](https://github.com/advisories/GHSA-5578-w22f-pfx9) (CVE-2026-55415) | HIGH | datamodel-code-generator vulnerable to code injection via \`x-python-import\` / \`customTypePath\` in generated import statements | introduced 0.11.6, fixed 0.64.0 | 0.64.0 | 2026-07-28 |
| [GHSA-j884-q54q-mmx3](https://github.com/advisories/GHSA-j884-q54q-mmx3) (CVE-2026-54621) | HIGH | \`datamodel-code-generator\` vulnerable to code injection via unescaped carriage return in GraphQL Union description | introduced 0.25.0, fixed 0.60.1 | 0.60.1 | 2026-07-28 |
| [GHSA-m34r-v34r-rf9q](https://github.com/advisories/GHSA-m34r-v34r-rf9q) (CVE-2026-54655) | HIGH | \`datamodel-code-generator\` vulnerable to code execution on import via \`x-python-type\` JSON-Schema extension in datamodel-code-generator | introduced 0.51.0, fixed 0.60.2 | 0.60.2 | 2026-07-28 |
| [GHSA-r5vv-ff45-prp2](https://github.com/advisories/GHSA-r5vv-ff45-prp2) (CVE-2026-55403) | LOW | datamodel-code-generator: Authorization / request headers leaked to cross-origin redirect target when fetching remote schemas | introduced 0, fixed 0.63.0 | 0.63.0 | 2026-07-28 |
| [GHSA-rfr2-mq9m-x2qx](https://github.com/advisories/GHSA-rfr2-mq9m-x2qx) (CVE-2026-54691) | HIGH | datamodel-code-generator vulnerable to SSRF via --url: no host/IP validation, follows redirects | introduced 0.9.1, fixed 0.61.0 | 0.61.0 | 2026-07-28 |
| [GHSA-442q-2j6p-642g](https://github.com/advisories/GHSA-442q-2j6p-642g) (CVE-2026-55390) | HIGH | datamodel-code-generator vulnerable to arbitrary local file read via XSD \`schemaLocation\` (\`xs\:include\`/\`xs\:import\`) path traversal, with no remote-ref gate | introduced 0.59.0, fixed 0.62.0 | 0.62.0 | 2026-07-28 |
| [GHSA-7x49-hhjc-29rg](https://github.com/advisories/GHSA-7x49-hhjc-29rg) (CVE-2026-63720) | HIGH | datamodel-code-generator contains a code injection vulnerability | introduced 0, fixed 0.70.0 | 0.70.0 | 2026-07-26 |
