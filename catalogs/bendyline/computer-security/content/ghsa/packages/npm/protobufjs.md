---
id: "ghsa-package-npm-protobufjs"
title: "protobufjs"
aliases:
  - "npm/protobufjs"
  - "protobufjs (npm)"
  - "pkg:npm/protobufjs"
ghsaPackage:
  ecosystem: "npm"
  name: "protobufjs"
  advisories: 40
  moderate: 21
  low: 2
  high: 12
  critical: 5
  latest: "2026-12-09"
---

# protobufjs

Security advisories reviewed by GitHub for the npm package protobufjs: 40 advisories (5 critical, 12 high, 21 moderate, 2 low), most recently published 2026-12-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=protobufjs>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-vr58-973w-rrxh](https://github.com/advisories/GHSA-vr58-973w-rrxh) (CVE-2026-137194) | MODERATE | protobufjs: Unbounded recursion in Any.fromObject conversion | introduced 8.0.0, fixed 8.8.0 | 8.8.0 | 2026-12-09 |
| [GHSA-vr58-973w-rrxh](https://github.com/advisories/GHSA-vr58-973w-rrxh) (CVE-2026-137194) | MODERATE | protobufjs: Unbounded recursion in Any.fromObject conversion | introduced 0, fixed 7.6.6 | 7.6.6 | 2026-12-09 |
| [GHSA-85hq-9rm8-3w8q](https://github.com/advisories/GHSA-85hq-9rm8-3w8q) (CVE-2026-137193) | LOW | protobufjs: Malformed protobuf input can be decoded across field and message boundaries | introduced 8.0.0, fixed 8.8.0 | 8.8.0 | 2026-12-09 |
| [GHSA-85hq-9rm8-3w8q](https://github.com/advisories/GHSA-85hq-9rm8-3w8q) (CVE-2026-137193) | LOW | protobufjs: Malformed protobuf input can be decoded across field and message boundaries | introduced 0, fixed 7.6.6 | 7.6.6 | 2026-12-09 |
| [GHSA-v773-3wx6-qc35](https://github.com/advisories/GHSA-v773-3wx6-qc35) (CVE-2026-137192) | MODERATE | protobufjs: Denial of service from oversized integer literals in ProtoJSON and Text Format | introduced 8.2.0, fixed 8.8.0 | 8.8.0 | 2026-12-09 |
| [GHSA-jfj6-75fj-8934](https://github.com/advisories/GHSA-jfj6-75fj-8934) (CVE-2026-59876) | MODERATE | protobufjs: Text Format string map parsing can mutate returned map object prototype | introduced 8.2.0, fixed 8.6.5 | 8.6.5 | 2026-07-20 |
| [GHSA-j3f2-48v5-ccww](https://github.com/advisories/GHSA-j3f2-48v5-ccww) (CVE-2026-59877) | MODERATE | protobufjs: Denial of Service via infinite loop in .proto option parsing | introduced 7.5.0, fixed 7.6.5 | 7.6.5 | 2026-07-20 |
| [GHSA-j3f2-48v5-ccww](https://github.com/advisories/GHSA-j3f2-48v5-ccww) (CVE-2026-59877) | MODERATE | protobufjs: Denial of Service via infinite loop in .proto option parsing | introduced 8.0.0, fixed 8.6.6 | 8.6.6 | 2026-07-20 |
| [GHSA-94rc-8x27-4472](https://github.com/advisories/GHSA-94rc-8x27-4472) (CVE-2026-54270) | MODERATE | protobufjs: Memory amplification from preserved unknown fields in binary decode | introduced 8.2.0, fixed 8.5.0 | 8.5.0 | 2026-06-15 |
| [GHSA-wcpc-wj8m-hjx6](https://github.com/advisories/GHSA-wcpc-wj8m-hjx6) (CVE-2026-48712) | HIGH | protobufjs: Denial of service through unbounded Any expansion during JSON conversion | introduced 0, fixed 7.6.1 | 7.6.1 | 2026-06-15 |
| [GHSA-wcpc-wj8m-hjx6](https://github.com/advisories/GHSA-wcpc-wj8m-hjx6) (CVE-2026-48712) | HIGH | protobufjs: Denial of service through unbounded Any expansion during JSON conversion | introduced 8.0.0, fixed 8.4.1 | 8.4.1 | 2026-06-15 |
| [GHSA-f38q-mgvj-vph7](https://github.com/advisories/GHSA-f38q-mgvj-vph7) (CVE-2026-54269) | MODERATE | protobufjs : Schema-derived names can shadow runtime-significant properties | introduced 0, fixed 7.6.3 | 7.6.3 | 2026-06-15 |
| [GHSA-f38q-mgvj-vph7](https://github.com/advisories/GHSA-f38q-mgvj-vph7) (CVE-2026-54269) | MODERATE | protobufjs : Schema-derived names can shadow runtime-significant properties | introduced 8.0.0, fixed 8.6.0 | 8.6.0 | 2026-06-15 |
| [GHSA-jggg-4jg4-v7c6](https://github.com/advisories/GHSA-jggg-4jg4-v7c6) (CVE-2026-45740) | MODERATE | protobufjs: Denial of Service via unbounded recursive JSON descriptor expansion | introduced 0, fixed 7.5.8 | 7.5.8 | 2026-05-19 |
| [GHSA-jggg-4jg4-v7c6](https://github.com/advisories/GHSA-jggg-4jg4-v7c6) (CVE-2026-45740) | MODERATE | protobufjs: Denial of Service via unbounded recursive JSON descriptor expansion | introduced 8.0.0, fixed 8.2.0 | 8.2.0 | 2026-05-19 |
| [GHSA-2pr8-phx7-x9h3](https://github.com/advisories/GHSA-2pr8-phx7-x9h3) (CVE-2026-44294) | MODERATE | protobuf.js: Denial of service from crafted field names in generated code | introduced 0, fixed 7.5.6 | 7.5.6 | 2026-05-12 |
| [GHSA-2pr8-phx7-x9h3](https://github.com/advisories/GHSA-2pr8-phx7-x9h3) (CVE-2026-44294) | MODERATE | protobuf.js: Denial of service from crafted field names in generated code | introduced 8.0.0, fixed 8.0.2 | 8.0.2 | 2026-05-12 |
| [GHSA-66ff-xgx4-vchm](https://github.com/advisories/GHSA-66ff-xgx4-vchm) (CVE-2026-44293) | HIGH | protobuf.js: Code injection through bytes field defaults in generated toObject code | introduced 0, fixed 7.5.6 | 7.5.6 | 2026-05-12 |
| [GHSA-66ff-xgx4-vchm](https://github.com/advisories/GHSA-66ff-xgx4-vchm) (CVE-2026-44293) | HIGH | protobuf.js: Code injection through bytes field defaults in generated toObject code | introduced 8.0.0, fixed 8.0.2 | 8.0.2 | 2026-05-12 |
| [GHSA-fx83-v9x8-x52w](https://github.com/advisories/GHSA-fx83-v9x8-x52w) (CVE-2026-44292) | MODERATE | protobuf.js: Prototype injection in generated message constructors | introduced 0, fixed 7.5.6 | 7.5.6 | 2026-05-12 |
| [GHSA-fx83-v9x8-x52w](https://github.com/advisories/GHSA-fx83-v9x8-x52w) (CVE-2026-44292) | MODERATE | protobuf.js: Prototype injection in generated message constructors | introduced 8.0.0, fixed 8.0.2 | 8.0.2 | 2026-05-12 |
| [GHSA-75px-5xx7-5xc7](https://github.com/advisories/GHSA-75px-5xx7-5xc7) (CVE-2026-44291) | HIGH | protobuf.js: Code generation gadget after prototype pollution | introduced 0, fixed 7.5.6 | 7.5.6 | 2026-05-12 |
| [GHSA-75px-5xx7-5xc7](https://github.com/advisories/GHSA-75px-5xx7-5xc7) (CVE-2026-44291) | HIGH | protobuf.js: Code generation gadget after prototype pollution | introduced 8.0.0, fixed 8.0.2 | 8.0.2 | 2026-05-12 |
| [GHSA-jvwf-75h9-cwgg](https://github.com/advisories/GHSA-jvwf-75h9-cwgg) (CVE-2026-44290) | HIGH | protobuf.js: Process-wide denial of service through unsafe option paths | introduced 0, fixed 7.5.6 | 7.5.6 | 2026-05-12 |
| [GHSA-jvwf-75h9-cwgg](https://github.com/advisories/GHSA-jvwf-75h9-cwgg) (CVE-2026-44290) | HIGH | protobuf.js: Process-wide denial of service through unsafe option paths | introduced 8.0.0, fixed 8.0.2 | 8.0.2 | 2026-05-12 |
| [GHSA-685m-2w69-288q](https://github.com/advisories/GHSA-685m-2w69-288q) (CVE-2026-44289) | HIGH | protobuf.js: Denial of service through unbounded protobuf recursion | introduced 0, fixed 7.5.6 | 7.5.6 | 2026-05-12 |
| [GHSA-685m-2w69-288q](https://github.com/advisories/GHSA-685m-2w69-288q) (CVE-2026-44289) | HIGH | protobuf.js: Denial of service through unbounded protobuf recursion | introduced 8.0.0, fixed 8.0.2 | 8.0.2 | 2026-05-12 |
| [GHSA-q6x5-8v7m-xcrf](https://github.com/advisories/GHSA-q6x5-8v7m-xcrf) (CVE-2026-44288) | MODERATE | protobufjs has overlong UTF-8 decoding | introduced 0, fixed 7.5.6 | 7.5.6 | 2026-05-12 |
| [GHSA-q6x5-8v7m-xcrf](https://github.com/advisories/GHSA-q6x5-8v7m-xcrf) (CVE-2026-44288) | MODERATE | protobufjs has overlong UTF-8 decoding | introduced 8.0.0, fixed 8.0.2 | 8.0.2 | 2026-05-12 |
| [GHSA-xq3m-2v4x-88gg](https://github.com/advisories/GHSA-xq3m-2v4x-88gg) (CVE-2026-41242) | CRITICAL | protobufjs has an arbitrary code execution issue | introduced 8.0.0, fixed 8.0.1 | 8.0.1 | 2026-04-16 |
| [GHSA-xq3m-2v4x-88gg](https://github.com/advisories/GHSA-xq3m-2v4x-88gg) (CVE-2026-41242) | CRITICAL | protobufjs has an arbitrary code execution issue | introduced 7.0.0, fixed 7.5.5 | 7.5.5 | 2026-04-16 |
| [GHSA-xq3m-2v4x-88gg](https://github.com/advisories/GHSA-xq3m-2v4x-88gg) (CVE-2026-41242) | CRITICAL | protobufjs has an arbitrary code execution issue | introduced 0, fixed 6.11.6 | 6.11.6 | 2026-04-16 |
| [GHSA-h755-8qp9-cq85](https://github.com/advisories/GHSA-h755-8qp9-cq85) (CVE-2023-36665) | CRITICAL | protobufjs Prototype Pollution vulnerability | introduced 7.0.0, fixed 7.2.5 | 7.2.5 | 2023-07-05 |
| [GHSA-h755-8qp9-cq85](https://github.com/advisories/GHSA-h755-8qp9-cq85) (CVE-2023-36665) | CRITICAL | protobufjs Prototype Pollution vulnerability | introduced 6.10.0, fixed 6.11.4 | 6.11.4 | 2023-07-05 |
| [GHSA-g954-5hwp-pp24](https://github.com/advisories/GHSA-g954-5hwp-pp24) (CVE-2022-25878) | HIGH | Prototype Pollution in protobufjs | introduced 6.11.0, fixed 6.11.3 | 6.11.3 | 2022-05-28 |
| [GHSA-g954-5hwp-pp24](https://github.com/advisories/GHSA-g954-5hwp-pp24) (CVE-2022-25878) | HIGH | Prototype Pollution in protobufjs | introduced 6.10.0, fixed 6.10.3 | 6.10.3 | 2022-05-28 |
| [GHSA-4gpv-cvmq-6526](https://github.com/advisories/GHSA-4gpv-cvmq-6526) (withdrawn) | MODERATE | Denial of Service in protobufjs | introduced 6.0.0, fixed 6.8.6 | 6.8.6 | 2020-08-19 |
| [GHSA-4gpv-cvmq-6526](https://github.com/advisories/GHSA-4gpv-cvmq-6526) (withdrawn) | MODERATE | Denial of Service in protobufjs | introduced 0, fixed 5.0.3 | 5.0.3 | 2020-08-19 |
| [GHSA-762f-c2wg-m8c8](https://github.com/advisories/GHSA-762f-c2wg-m8c8) (CVE-2018-3738) | MODERATE | Denial of Service in protobufjs | introduced 6.0.0, fixed 6.8.6 | 6.8.6 | 2018-10-09 |
| [GHSA-762f-c2wg-m8c8](https://github.com/advisories/GHSA-762f-c2wg-m8c8) (CVE-2018-3738) | MODERATE | Denial of Service in protobufjs | introduced 0, fixed 5.0.3 | 5.0.3 | 2018-10-09 |
