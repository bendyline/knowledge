---
id: "ghsa-package-pypi-matrix-synapse"
title: "matrix-synapse"
aliases:
  - "PyPI/matrix-synapse"
  - "matrix-synapse (PyPI)"
  - "pkg:pypi/matrix-synapse"
ghsaPackage:
  ecosystem: "PyPI"
  name: "matrix-synapse"
  advisories: 47
  moderate: 22
  high: 22
  low: 3
  latest: "2026-05-14"
---

# matrix-synapse

Security advisories reviewed by GitHub for the PyPI package matrix-synapse: 47 advisories (22 high, 22 moderate, 3 low), most recently published 2026-05-14. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=matrix-synapse>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6qf2-7x63-mm6v](https://github.com/advisories/GHSA-6qf2-7x63-mm6v) (CVE-2026-45076) | MODERATE | Synapse pagination Denial of Service | introduced 0, fixed 1.152.1 | 1.152.1 | 2026-05-14 |
| [GHSA-8q93-326v-3m7g](https://github.com/advisories/GHSA-8q93-326v-3m7g) (CVE-2026-45078) | HIGH | Synapse CPU starvation (Denial of Service) | introduced 0, fixed 1.152.1 | 1.152.1 | 2026-05-14 |
| [GHSA-fh66-fcv5-jjfr](https://github.com/advisories/GHSA-fh66-fcv5-jjfr) (CVE-2025-61672) | MODERATE | Synapse's invalid device keys degrade federation functionality | introduced 0, fixed 1.138.3 | 1.138.3 | 2025-10-08 |
| [GHSA-fh66-fcv5-jjfr](https://github.com/advisories/GHSA-fh66-fcv5-jjfr) (CVE-2025-61672) | MODERATE | Synapse's invalid device keys degrade federation functionality | introduced 1.139.0rc2, fixed 1.139.1 | 1.139.1 | 2025-10-08 |
| [GHSA-v56r-hwv5-mxg6](https://github.com/advisories/GHSA-v56r-hwv5-mxg6) (CVE-2025-30355) | HIGH | Synapse vulnerable to federation denial of service via malformed events | introduced 0, fixed 1.127.1 | 1.127.1 | 2025-03-27 |
| [GHSA-56w4-5538-8v8h](https://github.com/advisories/GHSA-56w4-5538-8v8h) (CVE-2024-53867) | MODERATE | Synapse Matrix has a partial room state leak via Sliding Sync | introduced 1.113.0rc1, fixed 1.120.1 | 1.120.1 | 2024-12-03 |
| [GHSA-vp6v-whfm-rv3g](https://github.com/advisories/GHSA-vp6v-whfm-rv3g) (CVE-2024-53863) | HIGH | Synapse can be forced to thumbnail unexpected file formats, invoking external, potentially untrustworthy decoders | introduced 0, fixed 1.120.1 | 1.120.1 | 2024-12-03 |
| [GHSA-f3r3-h2mq-hx2h](https://github.com/advisories/GHSA-f3r3-h2mq-hx2h) (CVE-2024-52815) | HIGH | Synapse allows a a malformed invite to break the invitee's \`/sync\` | introduced 0, fixed 1.120.1 | 1.120.1 | 2024-12-03 |
| [GHSA-rfq8-j7rh-8hf2](https://github.com/advisories/GHSA-rfq8-j7rh-8hf2) (CVE-2024-52805) | HIGH | Synapse allows unsupported content types to lead to memory exhaustion | introduced 0, fixed 1.120.1 | 1.120.1 | 2024-12-03 |
| [GHSA-gjgr-7834-rhxr](https://github.com/advisories/GHSA-gjgr-7834-rhxr) (CVE-2024-37303) | MODERATE | Synapse's unauthenticated writes to the media repository allow planting of problematic content | introduced 0, fixed 1.106 | 1.106 | 2024-12-03 |
| [GHSA-4mhg-xv73-xq2x](https://github.com/advisories/GHSA-4mhg-xv73-xq2x) (CVE-2024-37302) | HIGH | Synapse denial of service through media disk space consumption | introduced 0, fixed 1.106 | 1.106 | 2024-12-03 |
| [GHSA-3h7q-rfh9-xm4v](https://github.com/advisories/GHSA-3h7q-rfh9-xm4v) (CVE-2024-31208) | MODERATE | Synapse V2 state resolution weakness allows Denial of Service (DoS) | introduced 0, fixed 1.105.1 | 1.105.1 | 2024-04-23 |
| [GHSA-mp92-3jfm-3575](https://github.com/advisories/GHSA-mp92-3jfm-3575) (CVE-2023-43796) | MODERATE | Synapse vulnerable to leak of remote user device information | introduced 0, fixed 1.95.1 | 1.95.1 | 2023-10-31 |
| [GHSA-5chr-wjw5-3gq4](https://github.com/advisories/GHSA-5chr-wjw5-3gq4) (CVE-2023-45129) | MODERATE | matrix-synapse vulnerable to denial of service due to malicious server ACL events | introduced 0, fixed 1.94.0 | 1.94.0 | 2023-10-10 |
| [GHSA-7565-cq32-vx2x](https://github.com/advisories/GHSA-7565-cq32-vx2x) (CVE-2023-42453) | MODERATE | matrix-synapse vulnerable to improper validation of receipts allows forged read receipts | introduced 0.34.0, fixed 1.93.0 | 1.93.0 | 2023-09-26 |
| [GHSA-4f74-84v3-j9q5](https://github.com/advisories/GHSA-4f74-84v3-j9q5) (CVE-2023-41335) | LOW | matrix-synapse vulnerable to temporary storage of plaintext passwords during password changes | introduced 1.66.0, fixed 1.93.0 | 1.93.0 | 2023-09-26 |
| [GHSA-98px-6486-j7qc](https://github.com/advisories/GHSA-98px-6486-j7qc) (CVE-2023-32683) | MODERATE | Synapse has URL deny list bypass via oEmbed and image URLs when generating previews | introduced 0, fixed 1.85.0 | 1.85.0 | 2023-06-06 |
| [GHSA-26c5-ppr8-f33p](https://github.com/advisories/GHSA-26c5-ppr8-f33p) (CVE-2023-32682) | MODERATE | Synapse has improper checks for deactivated users during login | introduced 0, fixed 1.85.0 | 1.85.0 | 2023-06-06 |
| [GHSA-f3wc-3vxv-xmvr](https://github.com/advisories/GHSA-f3wc-3vxv-xmvr) (CVE-2023-32323) | MODERATE | Synapse Outgoing federation to specific hosts can be disabled by sending malicious invites | introduced 0, fixed 1.74.0 | 1.74.0 | 2023-05-24 |
| [GHSA-p9qp-c452-f9r7](https://github.com/advisories/GHSA-p9qp-c452-f9r7) (CVE-2022-39374) | HIGH | Synapse Denial of service due to incorrect application of event authorization rules during state resolution | introduced 1.62.0, fixed 1.68.0rc1 | 1.68.0rc1 | 2023-05-24 |
| [GHSA-45cj-f97f-ggwv](https://github.com/advisories/GHSA-45cj-f97f-ggwv) (CVE-2022-39335) | HIGH | Synapse does not apply enough checks to servers requesting auth events of events in a room | introduced 0, fixed 1.69.0 | 1.69.0 | 2023-05-24 |
| [GHSA-jhjh-776m-4765](https://github.com/advisories/GHSA-jhjh-776m-4765) (CVE-2022-31152) | HIGH | Denial of service due to incorrect application of event authorization rules | introduced 0, fixed 1.62.0rc1 | 1.62.0rc1 | 2022-08-31 |
| [GHSA-22p3-qrh9-cx32](https://github.com/advisories/GHSA-22p3-qrh9-cx32) (CVE-2022-31052) | HIGH | URL previews of unusual or maliciously-crafted pages can crash Synapse media repositories or Synapse monoliths | introduced 0, fixed 1.61.1 | 1.61.1 | 2022-06-29 |
| [GHSA-cppw-2mf8-qpm5](https://github.com/advisories/GHSA-cppw-2mf8-qpm5) (CVE-2019-18835) | HIGH | Improper Verification of Cryptographic Signature in matrix-synapse | introduced 0, fixed 1.5.0 | 1.5.0 | 2022-05-24 |
| [GHSA-gwf7-vfjf-wf6x](https://github.com/advisories/GHSA-gwf7-vfjf-wf6x) (CVE-2019-11842) | HIGH | matrix-sydent and matrix-synapse Use Cryptographically Weak PRNG | introduced 0, fixed 0.99.3.1 | 0.99.3.1 | 2022-05-24 |
| [GHSA-vmcc-4p4x-x7wg](https://github.com/advisories/GHSA-vmcc-4p4x-x7wg) (CVE-2018-10657) | HIGH | Matrix Synapse DoS | introduced 0, fixed 0.28.1 | 0.28.1 | 2022-05-14 |
| [GHSA-fmvh-rvq5-hhjx](https://github.com/advisories/GHSA-fmvh-rvq5-hhjx) (CVE-2018-16515) | HIGH | Matrix Synapse Improper Signature Validation | introduced 0.33.3, fixed 0.33.3.1 | 0.33.3.1 | 2022-05-13 |
| [GHSA-fmvh-rvq5-hhjx](https://github.com/advisories/GHSA-fmvh-rvq5-hhjx) (CVE-2018-16515) | HIGH | Matrix Synapse Improper Signature Validation | introduced 0, fixed 0.33.2.1 | 0.33.2.1 | 2022-05-13 |
| [GHSA-ch5v-fhg8-7gv9](https://github.com/advisories/GHSA-ch5v-fhg8-7gv9) (CVE-2018-12423) | HIGH | Matrix Synapse Authorization Error | introduced 0, fixed 0.31.2 | 0.31.2 | 2022-05-13 |
| [GHSA-v8wm-g9f2-xjv4](https://github.com/advisories/GHSA-v8wm-g9f2-xjv4) (CVE-2018-12291) | HIGH | Matrix Synapse Security Filtering Flaw | introduced 0, fixed 0.31.1 | 0.31.1 | 2022-05-13 |
| [GHSA-jrqm-v8cv-53ww](https://github.com/advisories/GHSA-jrqm-v8cv-53ww) (CVE-2019-5885) | HIGH | Matrix Synapse Predictable Secret Key | introduced 0, fixed 0.34.0.1 | 0.34.0.1 | 2022-05-13 |
| [GHSA-4822-jvwx-w47h](https://github.com/advisories/GHSA-4822-jvwx-w47h) (CVE-2022-41952) | MODERATE | Uncontrolled Resource Consumption in Matrix Synapse | introduced 0, fixed 1.53.0 | 1.53.0 | 2022-04-01 |
| [GHSA-3hfw-x7gx-437c](https://github.com/advisories/GHSA-3hfw-x7gx-437c) (CVE-2021-41281) | HIGH | Path traversal in Matrix Synapse | introduced 0, fixed 1.47.1 | 1.47.1 | 2021-11-23 |
| [GHSA-jj53-8fmw-f2w2](https://github.com/advisories/GHSA-jj53-8fmw-f2w2) (CVE-2021-39163) | LOW | Adding a private/unlisted room to a community exposes room metadata in an unauthorised manner. | introduced 0, fixed 1.41.1 | 1.41.1 | 2021-09-01 |
| [GHSA-3x4c-pq33-4w3q](https://github.com/advisories/GHSA-3x4c-pq33-4w3q) (CVE-2021-39164) | LOW | Improper authorisation of members discloses room membership to non-members | introduced 0, fixed 1.41.1 | 1.41.1 | 2021-09-01 |
| [GHSA-7h5v-85w9-pq6c](https://github.com/advisories/GHSA-7h5v-85w9-pq6c) | MODERATE | Denial of service (via resource exhaustion) due to improper input validation in third-party identifier endpoint | introduced 0, fixed 1.33.0 | 1.33.0 | 2021-05-19 |
| [GHSA-x345-32rc-8h85](https://github.com/advisories/GHSA-x345-32rc-8h85) (CVE-2021-29471) | MODERATE | Denial of service attack via push rule patterns in matrix-synapse | introduced 0, fixed 1.33.2 | 1.33.2 | 2021-05-13 |
| [GHSA-5wrh-4jwv-5w78](https://github.com/advisories/GHSA-5wrh-4jwv-5w78) (CVE-2021-21392) | HIGH | Open redirect via transitional IPv6 addresses on dual-stack networks | introduced 0, fixed 1.28.0rc1 | 1.28.0rc1 | 2021-04-13 |
| [GHSA-w9fg-xffh-p362](https://github.com/advisories/GHSA-w9fg-xffh-p362) (CVE-2021-21394) | MODERATE | Denial of service (via resource exhaustion) due to improper input validation on third-party identifier endpoints | introduced 0, fixed 1.28.0 | 1.28.0 | 2021-04-13 |
| [GHSA-jrh7-mhhx-6h88](https://github.com/advisories/GHSA-jrh7-mhhx-6h88) (CVE-2021-21393) | MODERATE | Denial of service (via resource exhaustion) due to improper input validation on groups/communities endpoints | introduced 0, fixed 1.28.0 | 1.28.0 | 2021-04-13 |
| [GHSA-c5f8-35qr-q4fm](https://github.com/advisories/GHSA-c5f8-35qr-q4fm) (CVE-2021-21333) | MODERATE | HTML injection in email and account expiry notifications | introduced 0, fixed 1.27.0 | 1.27.0 | 2021-03-26 |
| [GHSA-246w-56m2-5899](https://github.com/advisories/GHSA-246w-56m2-5899) (CVE-2021-21332) | MODERATE | Cross-site scripting (XSS) vulnerability in the password reset endpoint | introduced 0, fixed 1.27.0 | 1.27.0 | 2021-03-26 |
| [GHSA-2hwx-mjrm-v3g8](https://github.com/advisories/GHSA-2hwx-mjrm-v3g8) (CVE-2021-21274) | MODERATE | Denial of service attack via .well-known lookups | introduced 0.99.0, fixed 1.25.0 | 1.25.0 | 2021-03-01 |
| [GHSA-v936-j8gp-9q3p](https://github.com/advisories/GHSA-v936-j8gp-9q3p) (CVE-2021-21273) | MODERATE | Open redirects on some federation and push requests | introduced 0, fixed 1.25.0 | 1.25.0 | 2021-02-26 |
| [GHSA-hxmp-pqch-c8mm](https://github.com/advisories/GHSA-hxmp-pqch-c8mm) (CVE-2020-26257) | HIGH | Denial of service attack via incorrect parameters in Matrix Synapse | introduced 0, fixed 1.23.1 | 1.23.1 | 2020-12-09 |
| [GHSA-4mp3-385r-v63f](https://github.com/advisories/GHSA-4mp3-385r-v63f) (CVE-2020-26890) | HIGH | Denial of service attack due to invalid JSON | introduced 0, fixed 1.20.0 | 1.20.0 | 2020-11-24 |
| [GHSA-3x8c-fmpc-5rmq](https://github.com/advisories/GHSA-3x8c-fmpc-5rmq) (CVE-2020-26891) | MODERATE | Cross-site scripting (XSS) vulnerability in the fallback authentication endpoint | introduced 0, fixed 1.21.0 | 1.21.0 | 2020-10-16 |
