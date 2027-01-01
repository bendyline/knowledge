---
id: "ghsa-package-npm-nodemailer"
title: "nodemailer"
aliases:
  - "npm/nodemailer"
  - "nodemailer (npm)"
  - "pkg:npm/nodemailer"
ghsaPackage:
  ecosystem: "npm"
  name: "nodemailer"
  advisories: 33
  moderate: 20
  high: 11
  low: 1
  critical: 1
  latest: "2026-10-27"
---

# nodemailer

Security advisories reviewed by GitHub for the npm package nodemailer: 33 advisories (1 critical, 11 high, 20 moderate, 1 low), most recently published 2026-10-27. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=nodemailer>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-4ffr-jq9g-5ffx](https://github.com/advisories/GHSA-4ffr-jq9g-5ffx) | MODERATE | Nodemailer: Quadratic backtracking in SMTP AUTH mechanism detection regexes allows pre-auth remote denial of service | introduced 3.0.0, fixed 10.0.13 | 10.0.13 | 2026-10-27 |
| [GHSA-g73g-hqqh-jr95](https://github.com/advisories/GHSA-g73g-hqqh-jr95) | MODERATE | Nodemailer: RFC 5322 comment inside an angle-bracket address is never stripped | introduced 3.0.0, fixed 10.0.13 | 10.0.13 | 2026-10-27 |
| [GHSA-4g23-2xm8-66gc](https://github.com/advisories/GHSA-4g23-2xm8-66gc) | MODERATE | Nodemailer: Quadratic (O(n^2)) SMTP client reply parsing lets a malicious server or MITM cause a pre-auth remote denial of service | introduced 3.0.0, fixed 10.0.10 | 10.0.10 | 2026-10-27 |
| [GHSA-8c8m-p3m8-cjg8](https://github.com/advisories/GHSA-8c8m-p3m8-cjg8) | MODERATE | Nodemailer: A nested comment ends early in addressparser, releasing the rest of the comment as a recipient | introduced 3.0.0, fixed 10.1.4 | 10.1.4 | 2026-10-23 |
| [GHSA-m943-m63m-w62w](https://github.com/advisories/GHSA-m943-m63m-w62w) | MODERATE | Nodemailer: A ";" inside a quoted string or comment ends an address group early in addressparser, turning display text into a recipient | introduced 3.0.0, fixed 10.1.4 | 10.1.4 | 2026-10-23 |
| [GHSA-85x2-q946-cp5h](https://github.com/advisories/GHSA-85x2-q946-cp5h) | MODERATE | Nodemailer: A "\>" inside a quoted local part ends an angle-addr early in addressparser, delivering to a domain the header does not name | introduced 3.0.0, fixed 10.1.4 | 10.1.4 | 2026-10-23 |
| [GHSA-39m8-27wv-hr27](https://github.com/advisories/GHSA-39m8-27wv-hr27) (CVE-2026-110871) | MODERATE | Nodemailer: Quadratic (O(n^2)) DKIM header unfolding lets a large folded header cause remote denial of service during signing | introduced 3.0.0, fixed 10.0.10 | 10.0.10 | 2026-10-22 |
| [GHSA-wxxx-r42m-9rp8](../../2026/10/GHSA-wxxx-r42m-9rp8.md) (withdrawn) | HIGH | Duplicate Advisory: Nodemailer: Quadratic (O(n^2)) DKIM header unfolding lets a large folded header cause remote denial of service during signing | introduced 3.0.0, last_affected 10.0.9 |  | 2026-10-15 |
| [GHSA-prgh-xp8r-p3m5](https://github.com/advisories/GHSA-prgh-xp8r-p3m5) (CVE-2026-90776) | HIGH | Nodemailer addressparser: O(n^2) on comment-joined addresses enables a remote DoS (reachable via mailparser) | introduced 9.1.0, fixed 10.0.5 | 10.0.5 | 2026-09-30 |
| [GHSA-g57g-f23g-4646](https://github.com/advisories/GHSA-g57g-f23g-4646) | MODERATE | Nodemailer: Quoted local-part can produce malformed envelope recipient through RFC 5322 comment parsing | introduced 9.1.0, fixed 10.0.9 | 10.0.9 | 2026-09-29 |
| [GHSA-v53p-9fqp-m79j](https://github.com/advisories/GHSA-v53p-9fqp-m79j) | HIGH | Nodemailer: Quadratic backtracking in the addressparser free-text fallback allows remote denial of service | introduced 0, fixed 10.0.6 | 10.0.6 | 2026-09-29 |
| [GHSA-8vvx-rff5-p5rq](https://github.com/advisories/GHSA-8vvx-rff5-p5rq) | MODERATE | Nodemailer: Nested structured recipient arrays bypass the parser depth limit and cause stack exhaustion DoS | introduced 0, fixed 10.0.2 | 10.0.2 | 2026-09-29 |
| [GHSA-6vj9-mwq6-2f5v](https://github.com/advisories/GHSA-6vj9-mwq6-2f5v) | MODERATE | Nodemailer: Process-global DNS cache reuses TLS \`servername\` across transports, enabling cross-tenant SMTP credential disclosure | introduced 5.0.0, fixed 10.0.2 | 10.0.2 | 2026-09-28 |
| [GHSA-vm5r-23w9-m8hx](https://github.com/advisories/GHSA-vm5r-23w9-m8hx) (withdrawn) | HIGH | Duplicate Advisory: Nodemailer addressparser: O(n^2) on comment-joined addresses enables a remote DoS (reachable via mailparser) | introduced 9.1.0, last_affected 10.0.4 |  | 2026-09-13 |
| [GHSA-wmmp-3585-3rmp](https://github.com/advisories/GHSA-wmmp-3585-3rmp) | MODERATE | Nodemailer: IDN/Punycode domain allow-list bypass leads to email delivery to an attacker-controlled domain | introduced 0, fixed 9.1.0 | 9.1.0 | 2026-09-08 |
| [GHSA-2x7j-588g-ccc2](https://github.com/advisories/GHSA-2x7j-588g-ccc2) | HIGH | Nodemailer: Quadratic (O(n²)) time complexity in addressparser allows remote denial of service via a crafted address list | introduced 0, fixed 9.1.0 | 9.1.0 | 2026-09-08 |
| [GHSA-cc9r-2j5m-2m83](https://github.com/advisories/GHSA-cc9r-2j5m-2m83) | MODERATE | Nodemailer: Recipient-domain validation bypass via RFC 5322 comment mis-parsing leads to email delivery to an attacker-controlled domain | introduced 6.9.16, fixed 9.1.0 | 9.1.0 | 2026-09-08 |
| [GHSA-8m3c-c648-2xjj](https://github.com/advisories/GHSA-8m3c-c648-2xjj) | MODERATE | Nodemailer: resolveContent() on a MailMessage bypasses disableFileAccess/disableUrlAccess when called with the legacy signature | introduced 0, fixed 9.1.1 | 9.1.1 | 2026-09-08 |
| [GHSA-frj6-5rhh-vwfw](https://github.com/advisories/GHSA-frj6-5rhh-vwfw) (withdrawn) | HIGH | Duplicate Advisory: Nodemailer: Improper TLS Certificate Validation in OAuth2 Token Fetch Enables Credential Interception | introduced 0, last_affected 8.0.7 |  | 2026-08-31 |
| [GHSA-h3hj-cmcx-xc66](https://github.com/advisories/GHSA-h3hj-cmcx-xc66) (withdrawn) | HIGH | Duplicate Advisory: Nodemailer: Message-level raw option bypasses disableFileAccess/disableUrlAccess, enabling arbitrary file read and full-response SSRF in the delivered message | introduced 0, last_affected 9.0.0 |  | 2026-08-31 |
| [GHSA-p6gq-j5cr-w38f](https://github.com/advisories/GHSA-p6gq-j5cr-w38f) (CVE-2026-82659) | HIGH | Nodemailer: Message-level raw option bypasses disableFileAccess/disableUrlAccess, enabling arbitrary file read and full-response SSRF in the delivered message | introduced 0, fixed 9.0.1 | 9.0.1 | 2026-06-18 |
| [GHSA-268h-hp4c-crq3](https://github.com/advisories/GHSA-268h-hp4c-crq3) | MODERATE | Nodemailer: CRLF injection in Nodemailer List-\* header comments allows arbitrary message header injection | introduced 0, fixed 8.0.9 | 8.0.9 | 2026-06-15 |
| [GHSA-wqvq-jvpq-h66f](https://github.com/advisories/GHSA-wqvq-jvpq-h66f) | MODERATE | Nodemailer jsonTransport bypasses disableFileAccess and disableUrlAccess during message normalization | introduced 0, fixed 8.0.9 | 8.0.9 | 2026-06-15 |
| [GHSA-r7g4-qg5f-qqm2](https://github.com/advisories/GHSA-r7g4-qg5f-qqm2) (CVE-2026-82662) | HIGH | Nodemailer: Improper TLS Certificate Validation in OAuth2 Token Fetch Enables Credential Interception | introduced 0, fixed 8.0.8 | 8.0.8 | 2026-06-15 |
| [GHSA-vvjj-xcjg-gr5g](https://github.com/advisories/GHSA-vvjj-xcjg-gr5g) | MODERATE | Nodemailer Vulnerable to SMTP Command Injection via CRLF in Transport name Option (EHLO/HELO) | introduced 0, fixed 8.0.5 | 8.0.5 | 2026-04-08 |
| [GHSA-c7w3-x93f-qmm8](https://github.com/advisories/GHSA-c7w3-x93f-qmm8) | LOW | Nodemailer has SMTP command injection due to unsanitized \`envelope.size\` parameter | introduced 0, fixed 8.0.4 | 8.0.4 | 2026-03-26 |
| [GHSA-46j5-6fg5-4gv3](https://github.com/advisories/GHSA-46j5-6fg5-4gv3) (withdrawn) | MODERATE | Duplicate Advisory: Nodemailer is vulnerable to DoS through Uncontrolled Recursion | introduced 0, fixed 7.0.11 | 7.0.11 | 2025-12-18 |
| [GHSA-rcmh-qjqh-p98v](https://github.com/advisories/GHSA-rcmh-qjqh-p98v) (CVE-2025-14874) | HIGH | Nodemailer’s addressparser is vulnerable to DoS caused by recursive calls | introduced 3.0.0, fixed 7.0.11 | 7.0.11 | 2025-12-01 |
| [GHSA-jj37-3377-m6vv](https://github.com/advisories/GHSA-jj37-3377-m6vv) (withdrawn) | HIGH | Duplicate Advisory: Nodemailer: Email to an unintended domain can occur due to Interpretation Conflict | introduced 0, fixed 7.0.7 | 7.0.7 | 2025-11-14 |
| [GHSA-mm7p-fcc7-pg87](https://github.com/advisories/GHSA-mm7p-fcc7-pg87) (CVE-2025-13033) | MODERATE | Nodemailer: Email to an unintended domain can occur due to Interpretation Conflict | introduced 0, fixed 7.0.7 | 7.0.7 | 2025-10-07 |
| [GHSA-9h6g-pr28-7cqp](https://github.com/advisories/GHSA-9h6g-pr28-7cqp) | MODERATE | nodemailer ReDoS when trying to send a specially crafted email | introduced 0, fixed 6.9.9 | 6.9.9 | 2024-01-31 |
| [GHSA-hwqf-gcqm-7353](https://github.com/advisories/GHSA-hwqf-gcqm-7353) (CVE-2021-23400) | MODERATE | Header injection in nodemailer | introduced 0, fixed 6.6.1 | 6.6.1 | 2021-12-10 |
| [GHSA-48ww-j4fc-435p](https://github.com/advisories/GHSA-48ww-j4fc-435p) (CVE-2020-7769) | CRITICAL | Command injection in nodemailer | introduced 0, fixed 6.4.16 | 6.4.16 | 2021-05-10 |
