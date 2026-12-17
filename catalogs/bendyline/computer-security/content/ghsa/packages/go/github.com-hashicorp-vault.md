---
id: "ghsa-package-go-github.com-hashicorp-vault"
title: "github.com/hashicorp/vault"
aliases:
  - "Go/github.com/hashicorp/vault"
  - "github.com/hashicorp/vault (Go)"
  - "pkg:golang/github.com/hashicorp/vault"
  - "vault"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/hashicorp/vault"
  advisories: 94
  high: 41
  moderate: 37
  critical: 9
  low: 7
  latest: "2026-04-17"
---

# github.com/hashicorp/vault

Security advisories reviewed by GitHub for the Go package github.com/hashicorp/vault: 94 advisories (9 critical, 41 high, 37 moderate, 7 low), most recently published 2026-04-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fhashicorp%2Fvault>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-88v5-9hxc-f85r](https://github.com/advisories/GHSA-88v5-9hxc-f85r) (CVE-2026-5807) | HIGH | HashiCorp Vault Vulnerable to Denial-of-Service via Unauthenticated Root Token Generation/Rekey Operations | introduced 0, last_affected 1.21.4 |  | 2026-04-17 |
| [GHSA-72gw-fmmr-c4r4](https://github.com/advisories/GHSA-72gw-fmmr-c4r4) (CVE-2026-4525) | HIGH | HashiCorp Vault May Expose Tokens to Auth Plugins Due to Incorrect Header Sanitization | introduced 0.11.2, last_affected 1.21.4 |  | 2026-04-17 |
| [GHSA-8r5m-3f66-qpr3](https://github.com/advisories/GHSA-8r5m-3f66-qpr3) (CVE-2026-5052) | MODERATE | HashiCorp Vault has Server-Side Request Forgery in ACME Challenge Validation via Attacker-Controlled DNS | introduced 1.14.0, last_affected 1.21.4 |  | 2026-04-17 |
| [GHSA-m2w4-8ggf-rj47](https://github.com/advisories/GHSA-m2w4-8ggf-rj47) (CVE-2026-3605) | HIGH | HashiCorp Vault has a KVv2 Metadata and Secret Deletion Policy Bypass that leads to Denial-of-Service | introduced 0.10.0, last_affected 1.21.4 |  | 2026-04-17 |
| [GHSA-vp5w-xcfc-73wf](https://github.com/advisories/GHSA-vp5w-xcfc-73wf) (CVE-2025-12044) | HIGH | Hashicorp Vault and Vault Enterprise vulnerable to a denial of service when processing JSON | introduced 1.20.3, fixed 1.21.0 | 1.21.0 | 2025-10-23 |
| [GHSA-9g4h-h484-3578](https://github.com/advisories/GHSA-9g4h-h484-3578) (CVE-2025-11621) | HIGH | HashiCorp Vault and Vault Enterprise's AWS Auth method may be susceptible to authentication bypass | introduced 0.6.0, fixed 1.21.0 | 1.21.0 | 2025-10-23 |
| [GHSA-8f82-53h8-2p34](https://github.com/advisories/GHSA-8f82-53h8-2p34) (CVE-2025-6203) | HIGH | HashiCorp Vault Community Edition Denial of Service Though Complex JSON Payloads | introduced 0, fixed 1.20.3 | 1.20.3 | 2025-08-28 |
| [GHSA-7rx2-769v-hrwf](https://github.com/advisories/GHSA-7rx2-769v-hrwf) (CVE-2025-6013) | MODERATE | HashiCorp Vault ldap auth method may not have correctly enforced MFA | introduced 0, fixed 1.20.2 | 1.20.2 | 2025-08-06 |
| [GHSA-6c5r-4wfc-3mcx](https://github.com/advisories/GHSA-6c5r-4wfc-3mcx) (CVE-2025-6037) | MODERATE | Hashicorp Vault has Incorrect Validation for Non-CA Certificates | introduced 0, fixed 1.20.1 | 1.20.1 | 2025-08-01 |
| [GHSA-6h4p-m86h-hhgh](https://github.com/advisories/GHSA-6h4p-m86h-hhgh) (CVE-2025-5999) | HIGH | Hashicorp Vault has Privilege Escalation Vulnerability | introduced 0.10.4, fixed 1.20.0 | 1.20.0 | 2025-08-01 |
| [GHSA-mr4h-qf9j-f665](https://github.com/advisories/GHSA-mr4h-qf9j-f665) (CVE-2025-6000) | CRITICAL | Hashicorp Vault has Code Execution Vulnerability via Plugin Configuration | introduced 0.8.0, fixed 1.20.1 | 1.20.1 | 2025-08-01 |
| [GHSA-mwgr-84fv-3jh9](https://github.com/advisories/GHSA-mwgr-84fv-3jh9) (CVE-2025-6011) | LOW | Hashicorp Vault has an Observable Discrepancy on Existing and Non-Existing Users | introduced 0, fixed 1.20.1 | 1.20.1 | 2025-08-01 |
| [GHSA-qgj7-fmq2-6cc4](https://github.com/advisories/GHSA-qgj7-fmq2-6cc4) (CVE-2025-6004) | MODERATE | Hashicorp Vault has Lockout Feature Authentication Bypass | introduced 1.13.0, fixed 1.20.1 | 1.20.1 | 2025-08-01 |
| [GHSA-qv3p-fmv3-9hww](https://github.com/advisories/GHSA-qv3p-fmv3-9hww) (CVE-2025-6014) | MODERATE | Hashicorp Vault's TOTP Secrets Engine Susceptible to Code Reuse | introduced 0, fixed 1.20.1 | 1.20.1 | 2025-08-01 |
| [GHSA-v6r4-35f9-9rpw](https://github.com/advisories/GHSA-v6r4-35f9-9rpw) (CVE-2025-6015) | MODERATE | Hashicorp Vault has Login MFA Rate Limit Bypass Vulnerability | introduced 1.10.0, fixed 1.20.1 | 1.20.1 | 2025-08-01 |
| [GHSA-fhc2-8qx8-6vj7](https://github.com/advisories/GHSA-fhc2-8qx8-6vj7) (CVE-2025-4656) | LOW | Vault Community Edition rekey and recovery key operations can cause denial of service | introduced 1.14.8, fixed 1.20.0 | 1.20.0 | 2025-06-26 |
| [GHSA-f9ch-h8j7-8jwg](https://github.com/advisories/GHSA-f9ch-h8j7-8jwg) (CVE-2025-3879) | MODERATE | Hashicorp Vault Community vulnerable to Incorrect Authorization | introduced 1.10.0, fixed 1.19.1 | 1.19.1 | 2025-05-02 |
| [GHSA-gcqf-f89c-68hv](https://github.com/advisories/GHSA-gcqf-f89c-68hv) (CVE-2025-4166) | MODERATE | Hashicorp Vault Community vulnerable to Generation of Error Message Containing Sensitive Information | introduced 0.3.0, fixed 1.19.3 | 1.19.3 | 2025-05-02 |
| [GHSA-g233-2p4r-3q7v](https://github.com/advisories/GHSA-g233-2p4r-3q7v) (CVE-2024-8185) | HIGH | Hashicorp Vault vulnerable to denial of service through memory exhaustion | introduced 1.2.0, fixed 1.18.1 | 1.18.1 | 2024-10-31 |
| [GHSA-rr8j-7w34-xp5j](https://github.com/advisories/GHSA-rr8j-7w34-xp5j) (CVE-2024-9180) | HIGH | Vault Community Edition privilege escalation vulnerability | introduced 0, fixed 1.18.0 | 1.18.0 | 2024-10-10 |
| [GHSA-jg74-mwgw-v6x3](https://github.com/advisories/GHSA-jg74-mwgw-v6x3) (CVE-2024-7594) | HIGH | Vault SSH Secrets Engine Configuration Did Not Restrict Valid Principals By Default | introduced 1.7.7, fixed 1.17.6 | 1.17.6 | 2024-09-26 |
| [GHSA-jjxf-26c9-77gm](https://github.com/advisories/GHSA-jjxf-26c9-77gm) (CVE-2024-8365) | MODERATE | Vault Leaks Client Token and Token Accessor in Audit Devices | introduced 1.17.3, fixed 1.17.5 | 1.17.5 | 2024-09-02 |
| [GHSA-2qmw-pvf7-4mw6](https://github.com/advisories/GHSA-2qmw-pvf7-4mw6) (CVE-2024-6468) | HIGH | Hashicorp Vault vulnerable to Improper Check or Handling of Exceptional Conditions | introduced 1.10.0, fixed 1.15.12 | 1.15.12 | 2024-07-11 |
| [GHSA-2qmw-pvf7-4mw6](https://github.com/advisories/GHSA-2qmw-pvf7-4mw6) (CVE-2024-6468) | HIGH | Hashicorp Vault vulnerable to Improper Check or Handling of Exceptional Conditions | introduced 1.16.0-rc1, fixed 1.16.3 | 1.16.3 | 2024-07-11 |
| [GHSA-2qmw-pvf7-4mw6](https://github.com/advisories/GHSA-2qmw-pvf7-4mw6) (CVE-2024-6468) | HIGH | Hashicorp Vault vulnerable to Improper Check or Handling of Exceptional Conditions | introduced 1.17.0-rc1, fixed 1.17.2 | 1.17.2 | 2024-07-11 |
| [GHSA-32cj-5wx4-gq8p](https://github.com/advisories/GHSA-32cj-5wx4-gq8p) (CVE-2024-5798) | LOW | HashiCorp Vault Incorrectly Validated JSON Web Tokens (JWT) Audience Claims | introduced 1.17.0-rc1, fixed 1.17.0; versions 1.17.0-rc1 | 1.17.0 | 2024-06-12 |
| [GHSA-32cj-5wx4-gq8p](https://github.com/advisories/GHSA-32cj-5wx4-gq8p) (CVE-2024-5798) | LOW | HashiCorp Vault Incorrectly Validated JSON Web Tokens (JWT) Audience Claims | introduced 1.16.0-rc1, fixed 1.16.3 | 1.16.3 | 2024-06-12 |
| [GHSA-32cj-5wx4-gq8p](https://github.com/advisories/GHSA-32cj-5wx4-gq8p) (CVE-2024-5798) | LOW | HashiCorp Vault Incorrectly Validated JSON Web Tokens (JWT) Audience Claims | introduced 0.11.0, fixed 1.15.9 | 1.15.9 | 2024-06-12 |
| [GHSA-j2rp-gmqv-frhv](https://github.com/advisories/GHSA-j2rp-gmqv-frhv) (CVE-2024-2660) | MODERATE | HashiCorpVault does not correctly validate OCSP responses | introduced 0, fixed 1.16.0 | 1.16.0 | 2024-04-04 |
| [GHSA-r3w7-mfpm-c2vw](https://github.com/advisories/GHSA-r3w7-mfpm-c2vw) (CVE-2024-2048) | HIGH | Incorrect TLS certificate auth method in Vault | introduced 1.15.0, fixed 1.15.5 | 1.15.5 | 2024-03-04 |
| [GHSA-r3w7-mfpm-c2vw](https://github.com/advisories/GHSA-r3w7-mfpm-c2vw) (CVE-2024-2048) | HIGH | Incorrect TLS certificate auth method in Vault | introduced 0, fixed 1.14.10 | 1.14.10 | 2024-03-04 |
| [GHSA-vgh3-mwxq-rcp8](https://github.com/advisories/GHSA-vgh3-mwxq-rcp8) (CVE-2024-0831) | MODERATE | Hashicorp Vault may expose sensitive log information | introduced 1.15.0, fixed 1.15.5 | 1.15.5 | 2024-02-01 |
| [GHSA-rq95-xf66-j689](https://github.com/advisories/GHSA-rq95-xf66-j689) (CVE-2021-3282) | HIGH | Improper Authentication in HashiCorp Vault | introduced 1.6.0, fixed 1.6.2 | 1.6.2 | 2024-01-31 |
| [GHSA-rpgp-9hmg-j25x](https://github.com/advisories/GHSA-rpgp-9hmg-j25x) (CVE-2020-35177) | MODERATE | Enumeration of users in HashiCorp Vault | introduced 1.5.0, fixed 1.5.6 | 1.5.6 | 2024-01-31 |
| [GHSA-rpgp-9hmg-j25x](https://github.com/advisories/GHSA-rpgp-9hmg-j25x) (CVE-2020-35177) | MODERATE | Enumeration of users in HashiCorp Vault | introduced 1.6.0, fixed 1.6.1 | 1.6.1 | 2024-01-31 |
| [GHSA-4mp7-2m29-gqxf](https://github.com/advisories/GHSA-4mp7-2m29-gqxf) (CVE-2020-16251) | HIGH | HashiCorp Vault Authentication bypass | introduced 0.8.3, fixed 1.2.5 | 1.2.5 | 2024-01-31 |
| [GHSA-4mp7-2m29-gqxf](https://github.com/advisories/GHSA-4mp7-2m29-gqxf) (CVE-2020-16251) | HIGH | HashiCorp Vault Authentication bypass | introduced 1.3.0, fixed 1.3.8 | 1.3.8 | 2024-01-31 |
| [GHSA-4mp7-2m29-gqxf](https://github.com/advisories/GHSA-4mp7-2m29-gqxf) (CVE-2020-16251) | HIGH | HashiCorp Vault Authentication bypass | introduced 1.4.0, fixed 1.4.4 | 1.4.4 | 2024-01-31 |
| [GHSA-4mp7-2m29-gqxf](https://github.com/advisories/GHSA-4mp7-2m29-gqxf) (CVE-2020-16251) | HIGH | HashiCorp Vault Authentication bypass | introduced 1.5.0, fixed 1.5.1 | 1.5.1 | 2024-01-31 |
| [GHSA-m979-w9wj-qfj9](https://github.com/advisories/GHSA-m979-w9wj-qfj9) (CVE-2020-10660) | MODERATE | HashiCorp Vault Improper Privilege Management | introduced 0.9.0, fixed 1.3.4 | 1.3.4 | 2024-01-30 |
| [GHSA-j6vv-vv26-rh7c](https://github.com/advisories/GHSA-j6vv-vv26-rh7c) (CVE-2020-10661) | CRITICAL | HashiCorp Vault Improper Privilege Management | introduced 0.11.0, fixed 1.3.4 | 1.3.4 | 2024-01-30 |
| [GHSA-6p62-6cg9-f5f5](https://github.com/advisories/GHSA-6p62-6cg9-f5f5) (CVE-2023-6337) | HIGH | Memory exhaustion in HashiCorp Vault | introduced 1.15.0, fixed 1.15.4 | 1.15.4 | 2023-12-09 |
| [GHSA-6p62-6cg9-f5f5](https://github.com/advisories/GHSA-6p62-6cg9-f5f5) (CVE-2023-6337) | HIGH | Memory exhaustion in HashiCorp Vault | introduced 1.14.0, fixed 1.14.8 | 1.14.8 | 2023-12-09 |
| [GHSA-6p62-6cg9-f5f5](https://github.com/advisories/GHSA-6p62-6cg9-f5f5) (CVE-2023-6337) | HIGH | Memory exhaustion in HashiCorp Vault | introduced 1.12.0, fixed 1.13.12 | 1.13.12 | 2023-12-09 |
| [GHSA-4qhc-v8r6-8vwm](https://github.com/advisories/GHSA-4qhc-v8r6-8vwm) (CVE-2023-5954) | HIGH | HashiCorp Vault Missing Release of Memory after Effective Lifetime vulnerability | introduced 0, fixed 1.13.10 | 1.13.10 | 2023-11-09 |
| [GHSA-4qhc-v8r6-8vwm](https://github.com/advisories/GHSA-4qhc-v8r6-8vwm) (CVE-2023-5954) | HIGH | HashiCorp Vault Missing Release of Memory after Effective Lifetime vulnerability | introduced 1.14.0, fixed 1.14.6 | 1.14.6 | 2023-11-09 |
| [GHSA-4qhc-v8r6-8vwm](https://github.com/advisories/GHSA-4qhc-v8r6-8vwm) (CVE-2023-5954) | HIGH | HashiCorp Vault Missing Release of Memory after Effective Lifetime vulnerability | introduced 1.15.0, fixed 1.15.2 | 1.15.2 | 2023-11-09 |
| [GHSA-86c6-3g63-5w64](https://github.com/advisories/GHSA-86c6-3g63-5w64) (CVE-2023-5077) | HIGH | Hashicorp Vault Incorrect Permission Assignment for Critical Resource vulnerability | introduced 0, fixed 1.13.0 | 1.13.0 | 2023-09-29 |
| [GHSA-v84f-6r39-cpfc](https://github.com/advisories/GHSA-v84f-6r39-cpfc) (CVE-2023-4680) | MODERATE | HashiCorp Vault Improper Input Validation vulnerability | introduced 1.6.0, fixed 1.12.11 | 1.12.11 | 2023-09-15 |
| [GHSA-v84f-6r39-cpfc](https://github.com/advisories/GHSA-v84f-6r39-cpfc) (CVE-2023-4680) | MODERATE | HashiCorp Vault Improper Input Validation vulnerability | introduced 1.13.0, fixed 1.13.7 | 1.13.7 | 2023-09-15 |
| [GHSA-v84f-6r39-cpfc](https://github.com/advisories/GHSA-v84f-6r39-cpfc) (CVE-2023-4680) | MODERATE | HashiCorp Vault Improper Input Validation vulnerability | introduced 1.14.0, fixed 1.14.3 | 1.14.3 | 2023-09-15 |
| [GHSA-9v3w-w2jh-4hff](https://github.com/advisories/GHSA-9v3w-w2jh-4hff) (CVE-2023-3462) | MODERATE | HashiCorp Vault and Vault Enterprise vulnerable to user enumeration | introduced 0, fixed 1.13.5 | 1.13.5 | 2023-08-01 |
| [GHSA-9v3w-w2jh-4hff](https://github.com/advisories/GHSA-9v3w-w2jh-4hff) (CVE-2023-3462) | MODERATE | HashiCorp Vault and Vault Enterprise vulnerable to user enumeration | introduced 1.14.0, fixed 1.14.1; versions 1.14.0 | 1.14.1 | 2023-08-01 |
| [GHSA-wmg5-g953-qqfw](https://github.com/advisories/GHSA-wmg5-g953-qqfw) (CVE-2023-24999) | HIGH | Hashicorp Vault Fails to Verify if Approle SecretID Belongs to Role During a Destroy Operation | introduced 0, fixed 1.10.11 | 1.10.11 | 2023-07-06 |
| [GHSA-wmg5-g953-qqfw](https://github.com/advisories/GHSA-wmg5-g953-qqfw) (CVE-2023-24999) | HIGH | Hashicorp Vault Fails to Verify if Approle SecretID Belongs to Role During a Destroy Operation | introduced 1.11.0, fixed 1.11.8 | 1.11.8 | 2023-07-06 |
| [GHSA-wmg5-g953-qqfw](https://github.com/advisories/GHSA-wmg5-g953-qqfw) (CVE-2023-24999) | HIGH | Hashicorp Vault Fails to Verify if Approle SecretID Belongs to Role During a Destroy Operation | introduced 1.12.0, fixed 1.12.4 | 1.12.4 | 2023-07-06 |
| [GHSA-9mh8-9j64-443f](https://github.com/advisories/GHSA-9mh8-9j64-443f) (CVE-2022-41316) | MODERATE | HashiCorp Vault's revocation list not respected | introduced 1.11.0, fixed 1.11.4 | 1.11.4 | 2023-07-06 |
| [GHSA-9mh8-9j64-443f](https://github.com/advisories/GHSA-9mh8-9j64-443f) (CVE-2022-41316) | MODERATE | HashiCorp Vault's revocation list not respected | introduced 1.10.0, fixed 1.10.7 | 1.10.7 | 2023-07-06 |
| [GHSA-9mh8-9j64-443f](https://github.com/advisories/GHSA-9mh8-9j64-443f) (CVE-2022-41316) | MODERATE | HashiCorp Vault's revocation list not respected | introduced 0, fixed 1.9.10 | 1.9.10 | 2023-07-06 |
| [GHSA-gq98-53rq-qr5h](https://github.com/advisories/GHSA-gq98-53rq-qr5h) (CVE-2023-2121) | MODERATE | Hashicorp Vault vulnerable to Cross-site Scripting | introduced 0, fixed 1.11.11 | 1.11.11 | 2023-06-09 |
| [GHSA-gq98-53rq-qr5h](https://github.com/advisories/GHSA-gq98-53rq-qr5h) (CVE-2023-2121) | MODERATE | Hashicorp Vault vulnerable to Cross-site Scripting | introduced 1.12.0, fixed 1.12.7 | 1.12.7 | 2023-06-09 |
| [GHSA-gq98-53rq-qr5h](https://github.com/advisories/GHSA-gq98-53rq-qr5h) (CVE-2023-2121) | MODERATE | Hashicorp Vault vulnerable to Cross-site Scripting | introduced 1.13.0, fixed 1.13.3 | 1.13.3 | 2023-06-09 |
| [GHSA-hwc3-3qh6-r4gg](https://github.com/advisories/GHSA-hwc3-3qh6-r4gg) (CVE-2023-0665) | MODERATE | HashiCorp Vault's PKI mount vulnerable to denial of service | introduced 0, fixed 1.11.9 | 1.11.9 | 2023-03-30 |
| [GHSA-hwc3-3qh6-r4gg](https://github.com/advisories/GHSA-hwc3-3qh6-r4gg) (CVE-2023-0665) | MODERATE | HashiCorp Vault's PKI mount vulnerable to denial of service | introduced 1.12.0, fixed 1.12.5 | 1.12.5 | 2023-03-30 |
| [GHSA-hwc3-3qh6-r4gg](https://github.com/advisories/GHSA-hwc3-3qh6-r4gg) (CVE-2023-0665) | MODERATE | HashiCorp Vault's PKI mount vulnerable to denial of service | introduced 1.13.0, fixed 1.13.1 | 1.13.1 | 2023-03-30 |
| [GHSA-v3hp-mcj5-pg39](https://github.com/advisories/GHSA-v3hp-mcj5-pg39) (CVE-2023-0620) | MODERATE | HashiCorp Vault’s Microsoft SQL Database Storage Backend Vulnerable to SQL Injection Via Configuration File | introduced 0.8.0, fixed 1.11.9 | 1.11.9 | 2023-03-30 |
| [GHSA-v3hp-mcj5-pg39](https://github.com/advisories/GHSA-v3hp-mcj5-pg39) (CVE-2023-0620) | MODERATE | HashiCorp Vault’s Microsoft SQL Database Storage Backend Vulnerable to SQL Injection Via Configuration File | introduced 1.12.0, fixed 1.12.5 | 1.12.5 | 2023-03-30 |
| [GHSA-v3hp-mcj5-pg39](https://github.com/advisories/GHSA-v3hp-mcj5-pg39) (CVE-2023-0620) | MODERATE | HashiCorp Vault’s Microsoft SQL Database Storage Backend Vulnerable to SQL Injection Via Configuration File | introduced 1.13.0, fixed 1.13.1 | 1.13.1 | 2023-03-30 |
| [GHSA-vq4h-9ghm-qmrr](https://github.com/advisories/GHSA-vq4h-9ghm-qmrr) (CVE-2023-25000) | MODERATE | HashiCorp Vault's implementation of Shamir's secret sharing vulnerable to cache-timing attacks | introduced 0, fixed 1.11.9 | 1.11.9 | 2023-03-30 |
| [GHSA-vq4h-9ghm-qmrr](https://github.com/advisories/GHSA-vq4h-9ghm-qmrr) (CVE-2023-25000) | MODERATE | HashiCorp Vault's implementation of Shamir's secret sharing vulnerable to cache-timing attacks | introduced 1.12.0, fixed 1.12.5 | 1.12.5 | 2023-03-30 |
| [GHSA-vq4h-9ghm-qmrr](https://github.com/advisories/GHSA-vq4h-9ghm-qmrr) (CVE-2023-25000) | MODERATE | HashiCorp Vault's implementation of Shamir's secret sharing vulnerable to cache-timing attacks | introduced 1.13.0, fixed 1.13.1 | 1.13.1 | 2023-03-30 |
| [GHSA-7cgv-v83v-rr87](https://github.com/advisories/GHSA-7cgv-v83v-rr87) (CVE-2022-40186) | CRITICAL | HashiCorp Vault vulnerable to incorrect metadata access | introduced 1.11.0, fixed 1.11.3 | 1.11.3 | 2022-09-23 |
| [GHSA-7cgv-v83v-rr87](https://github.com/advisories/GHSA-7cgv-v83v-rr87) (CVE-2022-40186) | CRITICAL | HashiCorp Vault vulnerable to incorrect metadata access | introduced 1.10.0, fixed 1.10.6 | 1.10.6 | 2022-09-23 |
| [GHSA-7cgv-v83v-rr87](https://github.com/advisories/GHSA-7cgv-v83v-rr87) (CVE-2022-40186) | CRITICAL | HashiCorp Vault vulnerable to incorrect metadata access | introduced 1.8.0, fixed 1.9.9 | 1.9.9 | 2022-09-23 |
| [GHSA-57gg-cj55-q5g2](https://github.com/advisories/GHSA-57gg-cj55-q5g2) (CVE-2020-25816) | CRITICAL | Token leases could outlive their TTL in HashiCorp Vault | introduced 1.0.0-beta1, fixed 1.5.4 | 1.5.4 | 2022-05-24 |
| [GHSA-c5wc-v287-82pc](https://github.com/advisories/GHSA-c5wc-v287-82pc) (CVE-2022-30689) | MODERATE | HashiCorp Vault improper configuration of multi factor authentication | introduced 1.10.0, fixed 1.10.3 | 1.10.3 | 2022-05-18 |
| [GHSA-pfmw-vj74-ph8g](https://github.com/advisories/GHSA-pfmw-vj74-ph8g) (CVE-2021-43998) | CRITICAL | HashiCorp Vault Incorrect Permission Assignment for Critical Resource | introduced 0.11.0, fixed 1.7.6 | 1.7.6 | 2021-12-02 |
| [GHSA-pfmw-vj74-ph8g](https://github.com/advisories/GHSA-pfmw-vj74-ph8g) (CVE-2021-43998) | CRITICAL | HashiCorp Vault Incorrect Permission Assignment for Critical Resource | introduced 1.8.0, fixed 1.8.5 | 1.8.5 | 2021-12-02 |
| [GHSA-362v-wg5p-64w2](https://github.com/advisories/GHSA-362v-wg5p-64w2) (CVE-2021-42135) | HIGH | Incorrect Privilege Assignment in HashiCorp Vault | introduced 1.8.0, last_affected 1.8.4 |  | 2021-10-12 |
| [GHSA-qv95-g3gm-x542](https://github.com/advisories/GHSA-qv95-g3gm-x542) (CVE-2021-41802) | LOW | Hashicorp Vault Privilege Escalation Vulnerability | introduced 0, fixed 1.7.5 | 1.7.5 | 2021-10-12 |
| [GHSA-qv95-g3gm-x542](https://github.com/advisories/GHSA-qv95-g3gm-x542) (CVE-2021-41802) | LOW | Hashicorp Vault Privilege Escalation Vulnerability | introduced 1.8.0, fixed 1.8.4 | 1.8.4 | 2021-10-12 |
| [GHSA-23fq-q7hc-993r](https://github.com/advisories/GHSA-23fq-q7hc-993r) (CVE-2021-38553) | CRITICAL | HashiCorp Vault underlying database had excessively broad filesystem permissions from v1.4.0 until v1.8.0 | introduced 1.4.0, fixed 1.8.0 | 1.8.0 | 2021-08-30 |
| [GHSA-6239-28c2-9mrm](https://github.com/advisories/GHSA-6239-28c2-9mrm) (CVE-2021-38554) | MODERATE | Improper Removal of Sensitive Information Before Storage or Transfer in HashiCorp Vault | introduced 0, fixed 1.6.6 | 1.6.6 | 2021-08-30 |
| [GHSA-6239-28c2-9mrm](https://github.com/advisories/GHSA-6239-28c2-9mrm) (CVE-2021-38554) | MODERATE | Improper Removal of Sensitive Information Before Storage or Transfer in HashiCorp Vault | introduced 1.7.0, fixed 1.7.4 | 1.7.4 | 2021-08-30 |
| [GHSA-fp52-qw33-mfmw](https://github.com/advisories/GHSA-fp52-qw33-mfmw) (CVE-2020-16250) | HIGH | Authentication Bypass by Spoofing and Insufficient Verification of Data Authenticity in Hashicorp Vault | introduced 0.8.1, fixed 1.2.5 | 1.2.5 | 2021-08-02 |
| [GHSA-fp52-qw33-mfmw](https://github.com/advisories/GHSA-fp52-qw33-mfmw) (CVE-2020-16250) | HIGH | Authentication Bypass by Spoofing and Insufficient Verification of Data Authenticity in Hashicorp Vault | introduced 1.3.0, fixed 1.3.8 | 1.3.8 | 2021-08-02 |
| [GHSA-fp52-qw33-mfmw](https://github.com/advisories/GHSA-fp52-qw33-mfmw) (CVE-2020-16250) | HIGH | Authentication Bypass by Spoofing and Insufficient Verification of Data Authenticity in Hashicorp Vault | introduced 1.4.0, fixed 1.4.4 | 1.4.4 | 2021-08-02 |
| [GHSA-fp52-qw33-mfmw](https://github.com/advisories/GHSA-fp52-qw33-mfmw) (CVE-2020-16250) | HIGH | Authentication Bypass by Spoofing and Insufficient Verification of Data Authenticity in Hashicorp Vault | introduced 1.5.0, fixed 1.5.1 | 1.5.1 | 2021-08-02 |
| [GHSA-9vh5-r4qw-v3vv](https://github.com/advisories/GHSA-9vh5-r4qw-v3vv) (CVE-2020-7220) | HIGH | Improper Resource Shutdown or Release in HashiCorp Vault | introduced 0.11.0, fixed 1.3.2 | 1.3.2 | 2021-07-28 |
| [GHSA-38j9-7pp9-2hjw](https://github.com/advisories/GHSA-38j9-7pp9-2hjw) (CVE-2021-32923) | HIGH | Invalid session token expiration | introduced 1.7.0, fixed 1.7.2 | 1.7.2 | 2021-06-08 |
| [GHSA-38j9-7pp9-2hjw](https://github.com/advisories/GHSA-38j9-7pp9-2hjw) (CVE-2021-32923) | HIGH | Invalid session token expiration | introduced 1.6.0, fixed 1.6.5 | 1.6.5 | 2021-06-08 |
| [GHSA-38j9-7pp9-2hjw](https://github.com/advisories/GHSA-38j9-7pp9-2hjw) (CVE-2021-32923) | HIGH | Invalid session token expiration | introduced 0.10.0, fixed 1.5.9 | 1.5.9 | 2021-06-08 |
| [GHSA-25xj-89g5-fm6h](https://github.com/advisories/GHSA-25xj-89g5-fm6h) (CVE-2020-13223) | HIGH | Information Disclosure in HashiCorp Vault | introduced 1.3.0, fixed 1.3.6 | 1.3.6 | 2021-05-18 |
| [GHSA-25xj-89g5-fm6h](https://github.com/advisories/GHSA-25xj-89g5-fm6h) (CVE-2020-13223) | HIGH | Information Disclosure in HashiCorp Vault | introduced 1.4.0, fixed 1.4.2 | 1.4.2 | 2021-05-18 |
