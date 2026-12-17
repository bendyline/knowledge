---
id: "ghsa-package-npm-fast-jwt"
title: "fast-jwt"
aliases:
  - "npm/fast-jwt"
  - "fast-jwt (npm)"
  - "pkg:npm/fast-jwt"
ghsaPackage:
  ecosystem: "npm"
  name: "fast-jwt"
  advisories: 14
  moderate: 6
  high: 4
  critical: 4
  latest: "2026-10-08"
---

# fast-jwt

Security advisories reviewed by GitHub for the npm package fast-jwt: 14 advisories (4 critical, 4 high, 6 moderate), most recently published 2026-10-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=fast-jwt>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-x937-hj6v-793p](https://github.com/advisories/GHSA-x937-hj6v-793p) (CVE-2026-107719) | MODERATE | fast-jwt: Verifier cache accepts expired JWTs without iat. | introduced 0, fixed 6.3.4 | 6.3.4 | 2026-10-08 |
| [GHSA-8wpc-h4q6-8fxv](../../2026/10/GHSA-8wpc-h4q6-8fxv.md) (CVE-2026-107720) | HIGH | fast-jwt: createVerifier accepts unsigned JWTs when key is '' or null and algorithms is explicitly set | introduced 0, fixed 6.3.1 | 6.3.1 | 2026-10-08 |
| [GHSA-ww5h-9m49-7xx4](../../2026/10/GHSA-ww5h-9m49-7xx4.md) (CVE-2026-107722) | CRITICAL | fast-jwt: Incomplete patch of CVE-2026-34950: Non-whitespace key-prefix re-enables RSA→HS256 algorithm confusion | introduced 6.2.0, fixed 6.3.0 | 6.3.0 | 2026-10-08 |
| [GHSA-687g-22h4-j4w4](https://github.com/advisories/GHSA-687g-22h4-j4w4) (CVE-2026-107721) | MODERATE | fast-jwt clockTolerance: Infinity silently bypasses both exp and nbf validation (and persists in the verifier cache) | introduced 0, fixed 6.3.0 | 6.3.0 | 2026-10-08 |
| [GHSA-5hjw-83fp-phq9](../../2026/10/GHSA-5hjw-83fp-phq9.md) (CVE-2026-107723) | HIGH | fast-jwt : Silent claim-validator bypass when JWT payload is a JSON array | introduced 0, fixed 6.3.0 | 6.3.0 | 2026-10-08 |
| [GHSA-g3jj-5cmm-3hxx](../../2026/10/GHSA-g3jj-5cmm-3hxx.md) (CVE-2026-107724) | HIGH | fast-jwt treats raw public JWK JSON as an HMAC secret, enabling HS256 token forgery | introduced 6.2.4, fixed 6.3.0; versions 6.2.4 | 6.3.0 | 2026-10-08 |
| [GHSA-gmvf-9v4p-v8jc](https://github.com/advisories/GHSA-gmvf-9v4p-v8jc) (CVE-2026-44351) | CRITICAL | fast-jwt: JWT auth bypass due to empty HMAC secret accepted by async key resolver | introduced 0, fixed 6.2.4 | 6.2.4 | 2026-05-06 |
| [GHSA-cjw9-ghj4-fwxf](https://github.com/advisories/GHSA-cjw9-ghj4-fwxf) (CVE-2026-35041) | MODERATE | fast-jwt has a ReDoS when using RegExp in allowed\* leading to CPU exhaustion during token verification | introduced 5.0.0, fixed 6.2.1 | 6.2.1 | 2026-04-09 |
| [GHSA-3j8v-cgw4-2g6q](https://github.com/advisories/GHSA-3j8v-cgw4-2g6q) (CVE-2026-35040) | MODERATE | fast-jwt: Stateful RegExp (/g or /y) causes non-deterministic allowed-claim validation (logical DoS) | introduced 0, fixed 6.2.1 | 6.2.1 | 2026-04-09 |
| [GHSA-hm7r-c7qw-ghp6](https://github.com/advisories/GHSA-hm7r-c7qw-ghp6) (CVE-2026-35042) | HIGH | fast-jwt accepts unknown \`crit\` header extensions (RFC 7515 violation) | introduced 0, last_affected 6.1.0 |  | 2026-04-03 |
| [GHSA-rp9m-7r4c-75qg](https://github.com/advisories/GHSA-rp9m-7r4c-75qg) (CVE-2026-35039) | CRITICAL | fast-jwt: Cache Confusion via cacheKeyBuilder Collisions Can Return Claims From a Different Token (Identity/Authorization Mixup) | introduced 0.0.1, fixed 6.2.0 | 6.2.0 | 2026-04-03 |
| [GHSA-mvf2-f6gm-w987](https://github.com/advisories/GHSA-mvf2-f6gm-w987) (CVE-2026-34950) | CRITICAL | fast-jwt: Incomplete fix for CVE-2023-48223: JWT Algorithm Confusion via Whitespace-Prefixed RSA Public Key | introduced 0, fixed 6.2.0 | 6.2.0 | 2026-04-02 |
| [GHSA-gm45-q3v2-6cf8](https://github.com/advisories/GHSA-gm45-q3v2-6cf8) (CVE-2025-30144) | MODERATE | Fast-JWT Improperly Validates iss Claims | introduced 0, fixed 5.0.6 | 5.0.6 | 2025-03-19 |
| [GHSA-c2ff-88x2-x9pg](https://github.com/advisories/GHSA-c2ff-88x2-x9pg) (CVE-2023-48223) | MODERATE | JWT Algorithm Confusion | introduced 0, fixed 3.3.2 | 3.3.2 | 2023-11-20 |
