---
id: "ghsa-package-npm-wbce-d9-directus9"
title: "@wbce-d9/directus9"
aliases:
  - "npm/@wbce-d9/directus9"
  - "@wbce-d9/directus9 (npm)"
  - "pkg:npm/@wbce-d9/directus9"
ghsaPackage:
  ecosystem: "npm"
  name: "@wbce-d9/directus9"
  advisories: 25
  moderate: 20
  high: 5
  latest: "2026-12-12"
---

# @wbce-d9/directus9

Security advisories reviewed by GitHub for the npm package @wbce-d9/directus9: 25 advisories (5 high, 20 moderate), most recently published 2026-12-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40wbce-d9%2Fdirectus9>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mf59-3w52-vvfv](https://github.com/advisories/GHSA-mf59-3w52-vvfv) | MODERATE | d9: Mail Service template name is not confined to the templates directory (path traversal / out-of-root template render) | introduced 0, fixed 12.0.30 | 12.0.30 | 2026-12-12 |
| [GHSA-j4r8-p2w5-vqg7](https://github.com/advisories/GHSA-j4r8-p2w5-vqg7) | MODERATE | d9: Update/delete-by-query evaluates filters without read permissions (hidden-field/row oracle) | introduced 0, fixed 12.0.30 | 12.0.30 | 2026-12-11 |
| [GHSA-xgcf-vwwf-555c](https://github.com/advisories/GHSA-xgcf-vwwf-555c) | MODERATE | d9: Directus GraphQL Field Duplication Denial of Service | introduced 0, fixed 12.0.29 | 12.0.29 | 2026-12-11 |
| [GHSA-3422-566c-6jgv](../../2026/12/GHSA-3422-566c-6jgv.md) | HIGH | d9: Unauthenticated persistent Denial of Service via prototype pollution in the \`deep\` query parameter | introduced 0, fixed 12.0.29 | 12.0.29 | 2026-12-11 |
| [GHSA-vj8w-6ggc-jp53](../../2026/12/GHSA-vj8w-6ggc-jp53.md) | HIGH | d9: Directus is vulnerable to denial of service through unauthenticated Argon2 hash utility endpoints | introduced 0, fixed 12.0.29 | 12.0.29 | 2026-12-11 |
| [GHSA-x6rf-prwv-q8pp](../../2026/12/GHSA-x6rf-prwv-q8pp.md) | HIGH | d9: Denial of service via image-transform endpoint accepting unvalidated target dimensions | introduced 0, fixed 12.0.29 | 12.0.29 | 2026-12-11 |
| [GHSA-8fq9-3c25-x53p](https://github.com/advisories/GHSA-8fq9-3c25-x53p) | MODERATE | d9: Quadratic permission-rule growth in batch writes exhausts the database connection pool (denial of service) | introduced 0, fixed 12.0.30 | 12.0.30 | 2026-12-11 |
| [GHSA-8882-8vh7-g5jc](https://github.com/advisories/GHSA-8882-8vh7-g5jc) | MODERATE | d9: Public registration sends the verification email to the submitted address instead of the matched account | introduced 0, fixed 12.0.30 | 12.0.30 | 2026-12-11 |
| [GHSA-x9gr-mm2r-m58r](https://github.com/advisories/GHSA-x9gr-mm2r-m58r) | MODERATE | d9: Unauthenticated invite re-send ignores permissions and \`invite_url\` allow list, enabling takeover of pending accounts | introduced 0, fixed 12.0.30 | 12.0.30 | 2026-12-11 |
| [GHSA-3hmc-phch-vq53](../../2026/12/GHSA-3hmc-phch-vq53.md) | HIGH | d9: Directus Vulnerable to Unauthenticated Denial of Service via GraphQL Alias Amplification of Expensive Health Check Resolver | introduced 0, fixed 12.0.25 | 12.0.25 | 2026-12-09 |
| [GHSA-7w35-v7pm-5hfg](https://github.com/advisories/GHSA-7w35-v7pm-5hfg) | MODERATE | d9: Directus Has GraphQL Alias Amplification Denial of Service Due to Missing Query Cost/Complexity Limits | introduced 0, fixed 12.0.25 | 12.0.25 | 2026-12-09 |
| [GHSA-q27g-6v5j-m8v3](https://github.com/advisories/GHSA-q27g-6v5j-m8v3) | MODERATE | d9: Directus's S3 assets become unavailable after a burst of malformed transformations | introduced 0, fixed 12.0.25 | 12.0.25 | 2026-12-09 |
| [GHSA-hf4r-j8mx-g7pj](https://github.com/advisories/GHSA-hf4r-j8mx-g7pj) | MODERATE | d9: Directus's S3 assets become unavailable after a burst of HEAD requests | introduced 0, fixed 12.0.25 | 12.0.25 | 2026-12-09 |
| [GHSA-xmvp-c3mm-c5m6](https://github.com/advisories/GHSA-xmvp-c3mm-c5m6) | MODERATE | d9: Directus tokens are not redacted in Flow logs, exposing session credentials to all admin | introduced 0, fixed 12.0.25 | 12.0.25 | 2026-12-09 |
| [GHSA-9v9p-pxh4-qxj9](https://github.com/advisories/GHSA-9v9p-pxh4-qxj9) (CVE-2026-145479) | MODERATE | d9: Client-controlled \`id\` on file create becomes the storage-key prefix; prefix-based delete/replace can affect other objects | introduced 0, fixed 12.0.22 | 12.0.22 | 2026-12-09 |
| [GHSA-f35j-rhxv-rf2j](https://github.com/advisories/GHSA-f35j-rhxv-rf2j) | MODERATE | d9 exposes query-string access tokens in raw logs | introduced 0, fixed 12.0.22 | 12.0.22 | 2026-12-08 |
| [GHSA-qgpj-xrc4-vf62](https://github.com/advisories/GHSA-qgpj-xrc4-vf62) | MODERATE | d9 exposes GraphQL schema metadata when introspection is disabled | introduced 0, fixed 12.0.22 | 12.0.22 | 2026-12-08 |
| [GHSA-3j9g-mpfq-47pc](https://github.com/advisories/GHSA-3j9g-mpfq-47pc) | MODERATE | d9 exposes sensitive hash fields in item revision history | introduced 0, fixed 12.0.21 | 12.0.21 | 2026-12-08 |
| [GHSA-776f-wxg7-434f](https://github.com/advisories/GHSA-776f-wxg7-434f) | MODERATE | d9: Directus Vulnerable to User Enumeration via Password Reset Timing Attack | introduced 0, fixed 12.0.22 | 12.0.22 | 2026-12-08 |
| [GHSA-636h-q6wh-5978](https://github.com/advisories/GHSA-636h-q6wh-5978) | MODERATE | d9: Directus' insufficient permission checks can enable unauthenticated users to manually trigger Flows | introduced 0, fixed 12.0.21 | 12.0.21 | 2026-12-08 |
| [GHSA-3xcw-6mj4-4c25](../../2026/12/GHSA-3xcw-6mj4-4c25.md) | HIGH | d9: Directus' Authenticated Users Can Extract Concealed Fields via Aggregate Queries | introduced 0, fixed 12.0.21 | 12.0.21 | 2026-12-08 |
| [GHSA-wc4h-jrwv-c2rx](https://github.com/advisories/GHSA-wc4h-jrwv-c2rx) | MODERATE | d9: Directus' conceal fields are searchable if read permissions enabled | introduced 0, fixed 12.0.21 | 12.0.21 | 2026-12-08 |
| [GHSA-xvm9-4w4p-2x45](https://github.com/advisories/GHSA-xvm9-4w4p-2x45) | MODERATE | d9: Directus' exact version number is exposed by the OpenAPI Spec | introduced 0, fixed 12.0.21 | 12.0.21 | 2026-12-08 |
| [GHSA-8f7q-f7xm-6c38](https://github.com/advisories/GHSA-8f7q-f7xm-6c38) | MODERATE | d9: Directus Has Improper Permission Handling on Deleted Fields | introduced 0, fixed 12.0.21 | 12.0.21 | 2026-12-08 |
| [GHSA-pmhq-qp9h-4gr9](https://github.com/advisories/GHSA-pmhq-qp9h-4gr9) | MODERATE | d9: Directus incorrectly handles \`\_in\` filter | introduced 0, fixed 12.0.20 | 12.0.20 | 2026-12-08 |
