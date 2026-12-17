---
id: "ghsa-package-npm-wbce-d9-api"
title: "@wbce-d9/api"
aliases:
  - "npm/@wbce-d9/api"
  - "@wbce-d9/api (npm)"
  - "pkg:npm/@wbce-d9/api"
ghsaPackage:
  ecosystem: "npm"
  name: "@wbce-d9/api"
  advisories: 33
  moderate: 26
  high: 7
  latest: "2026-12-12"
---

# @wbce-d9/api

Security advisories reviewed by GitHub for the npm package @wbce-d9/api: 33 advisories (7 high, 26 moderate), most recently published 2026-12-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40wbce-d9%2Fapi>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mf59-3w52-vvfv](https://github.com/advisories/GHSA-mf59-3w52-vvfv) | MODERATE | d9: Mail Service template name is not confined to the templates directory (path traversal / out-of-root template render) | introduced 0, fixed 12.9.2 | 12.9.2 | 2026-12-12 |
| [GHSA-j4r8-p2w5-vqg7](https://github.com/advisories/GHSA-j4r8-p2w5-vqg7) | MODERATE | d9: Update/delete-by-query evaluates filters without read permissions (hidden-field/row oracle) | introduced 0, fixed 12.9.2 | 12.9.2 | 2026-12-11 |
| [GHSA-xgcf-vwwf-555c](https://github.com/advisories/GHSA-xgcf-vwwf-555c) | MODERATE | d9: Directus GraphQL Field Duplication Denial of Service | introduced 0, fixed 12.9.1 | 12.9.1 | 2026-12-11 |
| [GHSA-3422-566c-6jgv](../../2026/12/GHSA-3422-566c-6jgv.md) | HIGH | d9: Unauthenticated persistent Denial of Service via prototype pollution in the \`deep\` query parameter | introduced 0, fixed 12.9.1 | 12.9.1 | 2026-12-11 |
| [GHSA-vj8w-6ggc-jp53](../../2026/12/GHSA-vj8w-6ggc-jp53.md) | HIGH | d9: Directus is vulnerable to denial of service through unauthenticated Argon2 hash utility endpoints | introduced 0, fixed 12.9.1 | 12.9.1 | 2026-12-11 |
| [GHSA-x6rf-prwv-q8pp](../../2026/12/GHSA-x6rf-prwv-q8pp.md) | HIGH | d9: Denial of service via image-transform endpoint accepting unvalidated target dimensions | introduced 0, fixed 12.9.1 | 12.9.1 | 2026-12-11 |
| [GHSA-8fq9-3c25-x53p](https://github.com/advisories/GHSA-8fq9-3c25-x53p) | MODERATE | d9: Quadratic permission-rule growth in batch writes exhausts the database connection pool (denial of service) | introduced 0, fixed 12.9.2 | 12.9.2 | 2026-12-11 |
| [GHSA-8882-8vh7-g5jc](https://github.com/advisories/GHSA-8882-8vh7-g5jc) | MODERATE | d9: Public registration sends the verification email to the submitted address instead of the matched account | introduced 0, fixed 12.9.2 | 12.9.2 | 2026-12-11 |
| [GHSA-x9gr-mm2r-m58r](https://github.com/advisories/GHSA-x9gr-mm2r-m58r) | MODERATE | d9: Unauthenticated invite re-send ignores permissions and \`invite_url\` allow list, enabling takeover of pending accounts | introduced 0, fixed 12.9.2 | 12.9.2 | 2026-12-11 |
| [GHSA-3hmc-phch-vq53](../../2026/12/GHSA-3hmc-phch-vq53.md) | HIGH | d9: Directus Vulnerable to Unauthenticated Denial of Service via GraphQL Alias Amplification of Expensive Health Check Resolver | introduced 0, fixed 12.7.3 | 12.7.3 | 2026-12-09 |
| [GHSA-7w35-v7pm-5hfg](https://github.com/advisories/GHSA-7w35-v7pm-5hfg) | MODERATE | d9: Directus Has GraphQL Alias Amplification Denial of Service Due to Missing Query Cost/Complexity Limits | introduced 0, fixed 12.7.3 | 12.7.3 | 2026-12-09 |
| [GHSA-q27g-6v5j-m8v3](https://github.com/advisories/GHSA-q27g-6v5j-m8v3) | MODERATE | d9: Directus's S3 assets become unavailable after a burst of malformed transformations | introduced 0, fixed 12.7.3 | 12.7.3 | 2026-12-09 |
| [GHSA-hf4r-j8mx-g7pj](https://github.com/advisories/GHSA-hf4r-j8mx-g7pj) | MODERATE | d9: Directus's S3 assets become unavailable after a burst of HEAD requests | introduced 0, fixed 12.7.3 | 12.7.3 | 2026-12-09 |
| [GHSA-xmvp-c3mm-c5m6](https://github.com/advisories/GHSA-xmvp-c3mm-c5m6) | MODERATE | d9: Directus tokens are not redacted in Flow logs, exposing session credentials to all admin | introduced 0, fixed 12.7.3 | 12.7.3 | 2026-12-09 |
| [GHSA-r4h7-v3cc-86rw](https://github.com/advisories/GHSA-r4h7-v3cc-86rw) | MODERATE | d9: Directus is vulnerable to sensitive data exposure as user data is not being redacted when logged | introduced 0, fixed 12.7.0 | 12.7.0 | 2026-12-09 |
| [GHSA-9v9p-pxh4-qxj9](https://github.com/advisories/GHSA-9v9p-pxh4-qxj9) (CVE-2026-145479) | MODERATE | d9: Client-controlled \`id\` on file create becomes the storage-key prefix; prefix-based delete/replace can affect other objects | introduced 0, fixed 12.7.0 | 12.7.0 | 2026-12-09 |
| [GHSA-783c-g97w-mq7q](../../2026/12/GHSA-783c-g97w-mq7q.md) | HIGH | d9 webhook flow error responses can expose sensitive data | introduced 0, fixed 12.5.11 | 12.5.11 | 2026-12-08 |
| [GHSA-f35j-rhxv-rf2j](https://github.com/advisories/GHSA-f35j-rhxv-rf2j) | MODERATE | d9 exposes query-string access tokens in raw logs | introduced 0, fixed 12.7.0 | 12.7.0 | 2026-12-08 |
| [GHSA-qgpj-xrc4-vf62](https://github.com/advisories/GHSA-qgpj-xrc4-vf62) | MODERATE | d9 exposes GraphQL schema metadata when introspection is disabled | introduced 0, fixed 12.7.0 | 12.7.0 | 2026-12-08 |
| [GHSA-3j9g-mpfq-47pc](https://github.com/advisories/GHSA-3j9g-mpfq-47pc) | MODERATE | d9 exposes sensitive hash fields in item revision history | introduced 0, fixed 12.6.1 | 12.6.1 | 2026-12-08 |
| [GHSA-776f-wxg7-434f](https://github.com/advisories/GHSA-776f-wxg7-434f) | MODERATE | d9: Directus Vulnerable to User Enumeration via Password Reset Timing Attack | introduced 0, fixed 12.7.0 | 12.7.0 | 2026-12-08 |
| [GHSA-636h-q6wh-5978](https://github.com/advisories/GHSA-636h-q6wh-5978) | MODERATE | d9: Directus' insufficient permission checks can enable unauthenticated users to manually trigger Flows | introduced 0, fixed 12.6.1 | 12.6.1 | 2026-12-08 |
| [GHSA-3xcw-6mj4-4c25](../../2026/12/GHSA-3xcw-6mj4-4c25.md) | HIGH | d9: Directus' Authenticated Users Can Extract Concealed Fields via Aggregate Queries | introduced 0, fixed 12.6.1 | 12.6.1 | 2026-12-08 |
| [GHSA-wc4h-jrwv-c2rx](https://github.com/advisories/GHSA-wc4h-jrwv-c2rx) | MODERATE | d9: Directus' conceal fields are searchable if read permissions enabled | introduced 0, fixed 12.6.1 | 12.6.1 | 2026-12-08 |
| [GHSA-xvm9-4w4p-2x45](https://github.com/advisories/GHSA-xvm9-4w4p-2x45) | MODERATE | d9: Directus' exact version number is exposed by the OpenAPI Spec | introduced 0, fixed 12.6.1 | 12.6.1 | 2026-12-08 |
| [GHSA-8f7q-f7xm-6c38](https://github.com/advisories/GHSA-8f7q-f7xm-6c38) | MODERATE | d9: Directus Has Improper Permission Handling on Deleted Fields | introduced 0, fixed 12.6.1 | 12.6.1 | 2026-12-08 |
| [GHSA-pmhq-qp9h-4gr9](https://github.com/advisories/GHSA-pmhq-qp9h-4gr9) | MODERATE | d9: Directus incorrectly handles \`\_in\` filter | introduced 0, fixed 12.6.0 | 12.6.0 | 2026-12-08 |
| [GHSA-qmqf-6vxq-c7f4](https://github.com/advisories/GHSA-qmqf-6vxq-c7f4) | MODERATE | d9: Unauthenticated open redirect via unvalidated SAML \`RelayState\` in the ACS endpoint | introduced 0, fixed 12.6.0 | 12.6.0 | 2026-12-08 |
| [GHSA-xhgj-x4mj-6c93](https://github.com/advisories/GHSA-xhgj-x4mj-6c93) | MODERATE | d9 SSRF via file import: default deny list does not cover private/IPv6 ranges; redirects are unbounded and not re-validated per hop | introduced 0, fixed 12.6.0 | 12.6.0 | 2026-12-08 |
| [GHSA-f42p-ffpq-jh5c](https://github.com/advisories/GHSA-f42p-ffpq-jh5c) | MODERATE | d9: \`isRedirectAllowedOnLogin\` bypass caused when backslash-prefixed targets are treated as relative; port is ignored in the PUBLIC_URL check | introduced 0, fixed 12.5.11 | 12.5.11 | 2026-12-08 |
| [GHSA-qvr7-q37g-v896](../../2026/12/GHSA-qvr7-q37g-v896.md) | HIGH | d9: Directus Has a Missing Cross-Origin Opener Policy | introduced 0, fixed 12.5.11 | 12.5.11 | 2026-12-08 |
| [GHSA-qchf-7rv9-8wmm](https://github.com/advisories/GHSA-qchf-7rv9-8wmm) (CVE-2026-145478) | MODERATE | d9: OpenID login's arbitrary query parameters override \`redirect_uri\`, \`state\`, \`nonce\` and \`code_challenge\` | introduced 0, fixed 12.5.10 | 12.5.10 | 2026-12-08 |
| [GHSA-2mh4-2jfx-3h7r](https://github.com/advisories/GHSA-2mh4-2jfx-3h7r) | MODERATE | d9: Response cache key omits role and share scope; anonymous, share and public-role requests can share cached responses | introduced 0, fixed 12.5.9 | 12.5.9 | 2026-12-08 |
