---
id: "ghsa-package-pypi-lemur"
title: "lemur"
aliases:
  - "PyPI/lemur"
  - "lemur (PyPI)"
  - "pkg:pypi/lemur"
ghsaPackage:
  ecosystem: "PyPI"
  name: "lemur"
  advisories: 19
  high: 10
  moderate: 8
  critical: 1
  latest: "2026-08-18"
---

# lemur

Security advisories reviewed by GitHub for the PyPI package lemur: 19 advisories (1 critical, 10 high, 8 moderate), most recently published 2026-08-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=lemur>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-pxmc-2ffp-8j67](https://github.com/advisories/GHSA-pxmc-2ffp-8j67) (CVE-2026-71417) | HIGH | Lemur: Any user can revoke arbitrary certificates at the CA by uploading a duplicate record and revoking it | introduced 0, fixed 1.9.3 | 1.9.3 | 2026-08-18 |
| [GHSA-4h97-p9wq-chqj](https://github.com/advisories/GHSA-4h97-p9wq-chqj) (CVE-2026-71322) | MODERATE | Lemur: Missing authorization check on POST /certificates/\<id\>/export for plugins with requires_key = False | introduced 0, fixed 1.9.3 | 1.9.3 | 2026-08-18 |
| [GHSA-g7p5-89mh-248h](https://github.com/advisories/GHSA-g7p5-89mh-248h) (CVE-2026-71317) | MODERATE | Lemur: Sub-CA creation never checks \`AuthorityPermission\` on the parent authority | introduced 0, fixed 1.9.3 | 1.9.3 | 2026-08-18 |
| [GHSA-cfh6-pv5c-38jv](https://github.com/advisories/GHSA-cfh6-pv5c-38jv) (CVE-2026-71308) | HIGH | Lemur: Unchecked \`replaces\[\]\` lets any user silence notifications and hijack auto-rotation for arbitrary certificates | introduced 0.5.0, fixed 1.9.3 | 1.9.3 | 2026-08-18 |
| [GHSA-6c8m-q6g9-vrw3](https://github.com/advisories/GHSA-6c8m-q6g9-vrw3) (CVE-2026-71307) | HIGH | Lemur: Authenticated low-privilege users can read plaintext destination credentials (SFTP password / private-key passphrase) via the destinations API | introduced 0, fixed 1.9.3 | 1.9.3 | 2026-08-18 |
| [GHSA-v5rc-cpwc-cfpr](https://github.com/advisories/GHSA-v5rc-cpwc-cfpr) (CVE-2026-71303) | HIGH | Lemur: Incomplete fix for GHSA-v2wp-frmc-5q3v -- ACME authority update endpoint allows non-admin to replace \`acme_url\` with internal IP, bypassing allowlist | introduced 0, fixed 1.9.3 | 1.9.3 | 2026-08-18 |
| [GHSA-f3qq-49m6-rw8f](https://github.com/advisories/GHSA-f3qq-49m6-rw8f) (CVE-2026-70667) | MODERATE | Lemur: SSRF protection in certificate revocation checking bypassable via HTTP redirects and DNS rebinding (incomplete fix for GHSA-54vg-pfh7-jq95) | introduced 0, fixed 1.9.3 | 1.9.3 | 2026-08-18 |
| [GHSA-xpmj-wjcp-6pww](https://github.com/advisories/GHSA-xpmj-wjcp-6pww) (CVE-2026-70666) | HIGH | Lemur: Server-Side Request Forgery via the ACME client following server-controlled URLs | introduced 0, fixed 1.9.3 | 1.9.3 | 2026-08-18 |
| [GHSA-v2wp-frmc-5q3v](https://github.com/advisories/GHSA-v2wp-frmc-5q3v) (CVE-2026-55166) | CRITICAL | Lemur: ACME SSRF + creator-equality IDOR lead to AWS IAM/PKI compromise | introduced 0, fixed 1.9.2 | 1.9.2 | 2026-06-25 |
| [GHSA-r9gp-7f88-9r54](https://github.com/advisories/GHSA-r9gp-7f88-9r54) (CVE-2026-55165) | MODERATE | Lemur: JWT verifier honors attacker-supplied alg, enabling ATO | introduced 0, fixed 1.9.2 | 1.9.2 | 2026-06-25 |
| [GHSA-q437-g7fv-2jvv](https://github.com/advisories/GHSA-q437-g7fv-2jvv) (CVE-2026-55164) | MODERATE | Lemur user-update path stores plaintext passwords | introduced 0, fixed 1.9.2 | 1.9.2 | 2026-06-25 |
| [GHSA-x3vf-mgxj-7785](https://github.com/advisories/GHSA-x3vf-mgxj-7785) (CVE-2026-55163) | MODERATE | Lemur Privilege Escalation: Non-admin role members can rewrite role membership via PUT /api/1/roles/\<id\> | introduced 0, fixed 1.9.2 | 1.9.2 | 2026-06-25 |
| [GHSA-54vg-pfh7-jq95](https://github.com/advisories/GHSA-54vg-pfh7-jq95) (CVE-2026-55162) | MODERATE | Lemur: Crafted CRL/OCSP URLs in uploaded certificates lead to post-authentication SSRF | introduced 0, fixed 1.9.2 | 1.9.2 | 2026-06-25 |
| [GHSA-qcqw-jwxc-2hqg](https://github.com/advisories/GHSA-qcqw-jwxc-2hqg) (CVE-2026-48508) | HIGH | Lemur has an authorization bypass in StrictRolePermission / AuthorityCreatorPermission | introduced 0, fixed 1.9.1 | 1.9.1 | 2026-06-25 |
| [GHSA-3r34-vq8m-39gh](https://github.com/advisories/GHSA-3r34-vq8m-39gh) (CVE-2026-44304) | HIGH | Lemur: LDAP Filter Injection enables post-authentication privilege escalation | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-05-06 |
| [GHSA-vr7c-r5gj-j3w5](https://github.com/advisories/GHSA-vr7c-r5gj-j3w5) (CVE-2026-44305) | MODERATE | Lemur: LDAP Authentication Globally Disables TLS Certificate Verification When LDAP_USE_TLS Is Enabled | introduced 0, fixed 1.9.0 | 1.9.0 | 2026-05-06 |
| [GHSA-r4xg-4wrv-w72h](https://github.com/advisories/GHSA-r4xg-4wrv-w72h) (withdrawn) | HIGH | Duplicate Advisory: Lemur subject to insecure random generation | introduced 0, fixed 1.3.2 | 1.3.2 | 2023-04-19 |
| [GHSA-5fqv-mpj8-h7gm](https://github.com/advisories/GHSA-5fqv-mpj8-h7gm) (CVE-2023-30797) | HIGH | Lemur subject to insecure random generation | introduced 0, fixed 1.3.2 | 1.3.2 | 2023-03-01 |
| [GHSA-chg9-3c3p-ch23](https://github.com/advisories/GHSA-chg9-3c3p-ch23) (CVE-2015-7764) | HIGH | Lemur uses static IV per key | introduced 0, fixed 0.1.5 | 0.1.5 | 2022-05-13 |
