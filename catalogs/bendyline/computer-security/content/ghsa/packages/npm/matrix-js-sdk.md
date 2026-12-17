---
id: "ghsa-package-npm-matrix-js-sdk"
title: "matrix-js-sdk"
aliases:
  - "npm/matrix-js-sdk"
  - "matrix-js-sdk (npm)"
  - "pkg:npm/matrix-js-sdk"
ghsaPackage:
  ecosystem: "npm"
  name: "matrix-js-sdk"
  advisories: 12
  moderate: 6
  high: 6
  latest: "2025-09-16"
---

# matrix-js-sdk

Security advisories reviewed by GitHub for the npm package matrix-js-sdk: 12 advisories (6 high, 6 moderate), most recently published 2025-09-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=matrix-js-sdk>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mp7c-m3rh-r56v](https://github.com/advisories/GHSA-mp7c-m3rh-r56v) (CVE-2025-59160) | MODERATE | matrix-js-sdk has insufficient validation when considering a room to be upgraded by another | introduced 0, fixed 38.2.0 | 38.2.0 | 2025-09-16 |
| [GHSA-xvg8-m4x3-w6xr](https://github.com/advisories/GHSA-xvg8-m4x3-w6xr) (CVE-2024-50336) | MODERATE | matrix-js-sdk has insufficient MXC URI validation which allows client-side path traversal | introduced 0, fixed 34.11.1 | 34.11.1 | 2024-11-12 |
| [GHSA-4jf8-g8wp-cx7c](https://github.com/advisories/GHSA-4jf8-g8wp-cx7c) (CVE-2024-47080) | HIGH | Matrix JavaScript SDK's key history sharing could share keys to malicious devices | introduced 9.11.0, fixed 34.8.0 | 34.8.0 | 2024-10-15 |
| [GHSA-vhr5-g3pm-49fm](https://github.com/advisories/GHSA-vhr5-g3pm-49fm) (CVE-2024-42369) | MODERATE | matrix-js-sdk will freeze when a user sets a room with itself as a its predecessor | introduced 0, fixed 34.3.1 | 34.3.1 | 2024-08-20 |
| [GHSA-6g67-q39g-r79q](https://github.com/advisories/GHSA-6g67-q39g-r79q) (CVE-2023-29529) | MODERATE | matrix-js-sdk vulnerable to invisible eavesdropping in group calls | introduced 0, fixed 24.1.0 | 24.1.0 | 2023-04-14 |
| [GHSA-mwq8-fjpf-c2gr](https://github.com/advisories/GHSA-mwq8-fjpf-c2gr) (CVE-2023-28427) | HIGH | Prototype pollution in matrix-js-sdk (part 2) | introduced 0, fixed 24.0.0 | 24.0.0 | 2023-03-30 |
| [GHSA-rfv9-x7hh-xc32](https://github.com/advisories/GHSA-rfv9-x7hh-xc32) (CVE-2022-36059) | HIGH | matrix-js-sdk Prototype Pollution vulnerability | introduced 0, fixed 19.4.0 | 19.4.0 | 2023-03-28 |
| [GHSA-5w8r-8pgj-5jmf](https://github.com/advisories/GHSA-5w8r-8pgj-5jmf) (CVE-2022-39250) | HIGH | matrix-js-sdk subject to user impersonation due to key/device identifier confusion in SAS verification | introduced 0, fixed 19.7.0 | 19.7.0 | 2022-09-30 |
| [GHSA-r48r-j8fx-mq2c](https://github.com/advisories/GHSA-r48r-j8fx-mq2c) (CVE-2022-39251) | HIGH | matrix-js-sdk subject to user spoofing via Olm/Megolm protocol confusion | introduced 0, fixed 19.7.0 | 19.7.0 | 2022-09-30 |
| [GHSA-6263-x97c-c4gg](https://github.com/advisories/GHSA-6263-x97c-c4gg) (CVE-2022-39249) | HIGH | matrix-js-sdk subject to impersonated messages due to permissive key forwarding | introduced 0, fixed 19.7.0 | 19.7.0 | 2022-09-30 |
| [GHSA-hvv8-5v86-r45x](https://github.com/advisories/GHSA-hvv8-5v86-r45x) (CVE-2022-39236) | MODERATE | Improper beacon events in matrix-js-sdk can result in availability issues | introduced 17.1.0-rc.1, fixed 19.7.0 | 19.7.0 | 2022-09-29 |
| [GHSA-23cm-x6j7-6hq3](https://github.com/advisories/GHSA-23cm-x6j7-6hq3) (CVE-2021-40823) | MODERATE | matrix-js-sdk can be tricked into disclosing E2EE room keys to a participating homeserver | introduced 0, fixed 12.4.1 | 12.4.1 | 2021-09-14 |
