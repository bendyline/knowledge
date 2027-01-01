---
id: "ghsa-package-go-github.com-openbao-openbao"
title: "github.com/openbao/openbao"
aliases:
  - "Go/github.com/openbao/openbao"
  - "github.com/openbao/openbao (Go)"
  - "pkg:golang/github.com/openbao/openbao"
  - "openbao"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/openbao/openbao"
  advisories: 51
  critical: 7
  moderate: 21
  high: 11
  low: 12
  latest: "2026-12-07"
---

# github.com/openbao/openbao

Security advisories reviewed by GitHub for the Go package github.com/openbao/openbao: 51 advisories (7 critical, 11 high, 21 moderate, 12 low), most recently published 2026-12-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fopenbao%2Fopenbao>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rh46-vc3j-w2w3](../../2026/12/GHSA-rh46-vc3j-w2w3.md) (CVE-2026-104088) | CRITICAL | OpenBao - Internal Operation Dispatching Leads to Token Creation | introduced 0, last_affected 1.1.5 |  | 2026-12-07 |
| [GHSA-xp3c-3jw3-4vcr](https://github.com/advisories/GHSA-xp3c-3jw3-4vcr) (CVE-2026-63131) | MODERATE | OpenBao Skips Stricter Deny Policy for LIST operations | introduced 0, fixed 0.0.0-20260713133043-f58d848c139e | 0.0.0-20260713133043-f58d848c139e | 2026-09-22 |
| [GHSA-xp3c-3jw3-4vcr](https://github.com/advisories/GHSA-xp3c-3jw3-4vcr) (CVE-2026-63131) | MODERATE | OpenBao Skips Stricter Deny Policy for LIST operations | introduced 0.1.0, last_affected 1.1.5 |  | 2026-09-22 |
| [GHSA-34fc-gh42-pj53](https://github.com/advisories/GHSA-34fc-gh42-pj53) (CVE-2026-63132) | CRITICAL | OpenBao's Recovery Mode Vulnerable To Token Leakage via Timing Attack | introduced 0, fixed 0.0.0-20260713141742-763625a20721 | 0.0.0-20260713141742-763625a20721 | 2026-09-22 |
| [GHSA-34fc-gh42-pj53](https://github.com/advisories/GHSA-34fc-gh42-pj53) (CVE-2026-63132) | CRITICAL | OpenBao's Recovery Mode Vulnerable To Token Leakage via Timing Attack | introduced 0.1.0, last_affected 1.1.5 |  | 2026-09-22 |
| [GHSA-59w7-v8rr-pr4p](https://github.com/advisories/GHSA-59w7-v8rr-pr4p) (CVE-2026-71543) | HIGH | OpenBao's Templated Policies Allow Privilege Escalation via Wildcard Characters | introduced 0, fixed 0.0.0-20260710001938-2d4ebafec5c5 | 0.0.0-20260710001938-2d4ebafec5c5 | 2026-09-22 |
| [GHSA-59w7-v8rr-pr4p](https://github.com/advisories/GHSA-59w7-v8rr-pr4p) (CVE-2026-71543) | HIGH | OpenBao's Templated Policies Allow Privilege Escalation via Wildcard Characters | introduced 0.1.0, last_affected 1.1.5 |  | 2026-09-22 |
| [GHSA-444v-8vxr-p36h](https://github.com/advisories/GHSA-444v-8vxr-p36h) (CVE-2026-77285) | LOW | OpenBao Agent Writes Secrets to Stdout | introduced 0, fixed 0.0.0-20260714163218-90272575e5f5 | 0.0.0-20260714163218-90272575e5f5 | 2026-09-22 |
| [GHSA-444v-8vxr-p36h](https://github.com/advisories/GHSA-444v-8vxr-p36h) (CVE-2026-77285) | LOW | OpenBao Agent Writes Secrets to Stdout | introduced 0.1.0, last_affected 1.1.5 |  | 2026-09-22 |
| [GHSA-8w8f-r2xv-4q4j](https://github.com/advisories/GHSA-8w8f-r2xv-4q4j) (CVE-2026-55776) | MODERATE | OpenBao: Transit secrets engine crashes on key creation with \`derived: true\` for asymmetric key types | introduced 0.1.0, last_affected 2.5.4 |  | 2026-06-19 |
| [GHSA-8w8f-r2xv-4q4j](https://github.com/advisories/GHSA-8w8f-r2xv-4q4j) (CVE-2026-55776) | MODERATE | OpenBao: Transit secrets engine crashes on key creation with \`derived: true\` for asymmetric key types | introduced 0, fixed 0.0.0-20260617104123-db57c62602b2 | 0.0.0-20260617104123-db57c62602b2 | 2026-06-19 |
| [GHSA-mwr2-wmgp-crj6](https://github.com/advisories/GHSA-mwr2-wmgp-crj6) (CVE-2026-55775) | LOW | OpenBao's System Backend allows Unauthorized Management of the containing Namespace | introduced 0, fixed 0.0.0-20260617103935-d3c1cc64b1ae | 0.0.0-20260617103935-d3c1cc64b1ae | 2026-06-19 |
| [GHSA-mwr2-wmgp-crj6](https://github.com/advisories/GHSA-mwr2-wmgp-crj6) (CVE-2026-55775) | LOW | OpenBao's System Backend allows Unauthorized Management of the containing Namespace | introduced 0.1.0, last_affected 2.5.4 |  | 2026-06-19 |
| [GHSA-c36x-h252-g9x2](https://github.com/advisories/GHSA-c36x-h252-g9x2) (CVE-2026-55774) | LOW | OpenBao: Cross-namespace lease revocation/renewal via canonical sys/leases/\{revoke,renew\} — incomplete fix of CVE-2026-45808 | introduced 0.1.0, last_affected 2.5.4 |  | 2026-06-19 |
| [GHSA-c36x-h252-g9x2](https://github.com/advisories/GHSA-c36x-h252-g9x2) (CVE-2026-55774) | LOW | OpenBao: Cross-namespace lease revocation/renewal via canonical sys/leases/\{revoke,renew\} — incomplete fix of CVE-2026-45808 | introduced 0, fixed 0.0.0-20260617103932-b20b999dd404 | 0.0.0-20260617103932-b20b999dd404 | 2026-06-19 |
| [GHSA-6mwx-4547-5vc9](https://github.com/advisories/GHSA-6mwx-4547-5vc9) (CVE-2026-55770) | MODERATE | OpenBao: LDAPi ldaputil (wrong escape func) | introduced 0.1.0, last_affected 2.5.4 |  | 2026-06-19 |
| [GHSA-6mwx-4547-5vc9](https://github.com/advisories/GHSA-6mwx-4547-5vc9) (CVE-2026-55770) | MODERATE | OpenBao: LDAPi ldaputil (wrong escape func) | introduced 0, fixed 0.0.0-20260617104213-10b7825c714c | 0.0.0-20260617104213-10b7825c714c | 2026-06-19 |
| [GHSA-7j6w-vvw2-5f9c](https://github.com/advisories/GHSA-7j6w-vvw2-5f9c) (CVE-2026-46405) | MODERATE | OpenBao's Kerberos Auth Method Accumulates Unaccessible Tokens | introduced 0, fixed 2.5.4 | 2.5.4 | 2026-05-28 |
| [GHSA-q8cj-789h-vg24](https://github.com/advisories/GHSA-q8cj-789h-vg24) (CVE-2026-46358) | MODERATE | OpenBao's Inline Auth Incorrectly Redacted Headers | introduced 0, fixed 2.5.4 | 2.5.4 | 2026-05-28 |
| [GHSA-v8v8-cm84-m686](https://github.com/advisories/GHSA-v8v8-cm84-m686) (CVE-2026-45808) | HIGH | OpenBao's cross-namespace lease revocation via legacy sys/revoke path bypasses ACL | introduced 0, fixed 2.5.4 | 2.5.4 | 2026-05-28 |
| [GHSA-vv66-6rp4-wr4f](https://github.com/advisories/GHSA-vv66-6rp4-wr4f) (CVE-2026-42186) | LOW | OpenBao's Namespace Deletion May Not Delete Data Properly | introduced 0, fixed 0.0.0-20260420173541-6d2e0506e2b4 | 0.0.0-20260420173541-6d2e0506e2b4 | 2026-05-05 |
| [GHSA-p49j-v9wc-wg57](https://github.com/advisories/GHSA-p49j-v9wc-wg57) (CVE-2026-40264) | LOW | OpenBao's Token Store Allows Cross-Namespace Renewal, Revocation | introduced 0, fixed 0.0.0-20260420162526-f58111d2ca54 | 0.0.0-20260420162526-f58111d2ca54 | 2026-04-21 |
| [GHSA-6vgr-cp5c-ffx3](https://github.com/advisories/GHSA-6vgr-cp5c-ffx3) (CVE-2026-39946) | MODERATE | OpenBao's SQL Injection in PostgreSQL database secrets engine | introduced 0, fixed 0.0.0-20260420155735-b596b0882620 | 0.0.0-20260420155735-b596b0882620 | 2026-04-21 |
| [GHSA-r65v-xgwc-g56j](https://github.com/advisories/GHSA-r65v-xgwc-g56j) (CVE-2026-39396) | LOW | OpenBao: Decompression Bomb via Unbounded Copy in OCI Plugin Extraction (DoS) | introduced 0, fixed 0.0.0-20260420180337-2b2a901aa9f7 | 0.0.0-20260420180337-2b2a901aa9f7 | 2026-04-21 |
| [GHSA-7ccv-rp6m-rffr](https://github.com/advisories/GHSA-7ccv-rp6m-rffr) (CVE-2026-39388) | LOW | OpenBao's Certificate Authentication Allows Token Renewal With Different Certificate | introduced 0, fixed 0.0.0-20260420160924-abe84e1af4c3 | 0.0.0-20260420160924-abe84e1af4c3 | 2026-04-21 |
| [GHSA-cpj3-3r2f-xj59](https://github.com/advisories/GHSA-cpj3-3r2f-xj59) (CVE-2026-33758) | CRITICAL | OpenBao has Reflected XSS in its OIDC authentication error message | introduced 0, fixed 0.0.0-20260325133417-6e2b2dd84f0e | 0.0.0-20260325133417-6e2b2dd84f0e | 2026-03-26 |
| [GHSA-7q7g-x6vg-xpc3](https://github.com/advisories/GHSA-7q7g-x6vg-xpc3) (CVE-2026-33757) | CRITICAL | OpenBao lacks user confirmation for OIDC direct callback mode | introduced 0, fixed 0.0.0-20260325142553-e32103951925 | 0.0.0-20260325142553-e32103951925 | 2026-03-26 |
| [GHSA-7ff4-jw48-3436](https://github.com/advisories/GHSA-7ff4-jw48-3436) (CVE-2025-64761) | HIGH | OpenBao is Vulnerable to Privileged Operator Identity Group Root Escalation | introduced 0, fixed 2.4.4 | 2.4.4 | 2025-11-24 |
| [GHSA-rc54-2g2c-g36g](https://github.com/advisories/GHSA-rc54-2g2c-g36g) (CVE-2025-62705) | MODERATE | OpenBao and Vault Leak \[\]byte Fields in Audit Logs | introduced 0, fixed 0.0.0-20251022165510-cc2c476bac66 | 0.0.0-20251022165510-cc2c476bac66 | 2025-10-22 |
| [GHSA-ghfh-fmx4-26h8](https://github.com/advisories/GHSA-ghfh-fmx4-26h8) (CVE-2025-62513) | MODERATE | OpenBao leaks HTTPRawBody in Audit Logs | introduced 0.0.0-20241114205727-b1235e585db7, fixed 0.0.0-20251022165510-cc2c476bac66 | 0.0.0-20251022165510-cc2c476bac66 | 2025-10-22 |
| [GHSA-g46h-2rq9-gw5m](https://github.com/advisories/GHSA-g46h-2rq9-gw5m) (CVE-2025-59043) | HIGH | OpenBao has potential Denial of Service vulnerability when processing malicious unauthenticated JSON requests | introduced 0, fixed 2.4.1 | 2.4.1 | 2025-10-17 |
| [GHSA-2q8q-8fgw-9p6p](https://github.com/advisories/GHSA-2q8q-8fgw-9p6p) (CVE-2025-55001) | MODERATE | OpenBao LDAP MFA Enforcement Bypass When Using Username As Alias | introduced 0.1.0, fixed 2.3.2 | 2.3.2 | 2025-08-08 |
| [GHSA-2q8q-8fgw-9p6p](https://github.com/advisories/GHSA-2q8q-8fgw-9p6p) (CVE-2025-55001) | MODERATE | OpenBao LDAP MFA Enforcement Bypass When Using Username As Alias | introduced 0, fixed 0.0.0-20250807212521-c52795c1ef74 | 0.0.0-20250807212521-c52795c1ef74 | 2025-08-08 |
| [GHSA-rxp7-9q75-vj3p](https://github.com/advisories/GHSA-rxp7-9q75-vj3p) (CVE-2025-55003) | MODERATE | OpenBao Login MFA Bypass of Rate Limiting and TOTP Token Reuse | introduced 0.1.0, fixed 2.3.2 | 2.3.2 | 2025-08-08 |
| [GHSA-rxp7-9q75-vj3p](https://github.com/advisories/GHSA-rxp7-9q75-vj3p) (CVE-2025-55003) | MODERATE | OpenBao Login MFA Bypass of Rate Limiting and TOTP Token Reuse | introduced 0, fixed 0.0.0-20250807113757-8340a6918f6c | 0.0.0-20250807113757-8340a6918f6c | 2025-08-08 |
| [GHSA-f7c3-mhj2-9pvg](https://github.com/advisories/GHSA-f7c3-mhj2-9pvg) (CVE-2025-55000) | MODERATE | OpenBao TOTP Secrets Engine Code Reuse | introduced 0.1.0, fixed 2.3.2 | 2.3.2 | 2025-08-08 |
| [GHSA-f7c3-mhj2-9pvg](https://github.com/advisories/GHSA-f7c3-mhj2-9pvg) (CVE-2025-55000) | MODERATE | OpenBao TOTP Secrets Engine Code Reuse | introduced 0, fixed 0.0.0-20250806193153-183891f8d535 | 0.0.0-20250806193153-183891f8d535 | 2025-08-08 |
| [GHSA-hh28-h22f-8357](https://github.com/advisories/GHSA-hh28-h22f-8357) (CVE-2025-54999) | LOW | OpenBao has a Timing Side-Channel in the Userpass Auth Method | introduced 0.1.0, fixed 2.3.2 | 2.3.2 | 2025-08-08 |
| [GHSA-hh28-h22f-8357](https://github.com/advisories/GHSA-hh28-h22f-8357) (CVE-2025-54999) | LOW | OpenBao has a Timing Side-Channel in the Userpass Auth Method | introduced 0, fixed 0.0.0-20250806193356-4d9b5d3d6486 | 0.0.0-20250806193356-4d9b5d3d6486 | 2025-08-08 |
| [GHSA-j3xv-7fxp-gfhx](https://github.com/advisories/GHSA-j3xv-7fxp-gfhx) (CVE-2025-54998) | MODERATE | OpenBao Userpass and LDAP User Lockout Bypass | introduced 0.1.0, fixed 2.3.2 | 2.3.2 | 2025-08-08 |
| [GHSA-j3xv-7fxp-gfhx](https://github.com/advisories/GHSA-j3xv-7fxp-gfhx) (CVE-2025-54998) | MODERATE | OpenBao Userpass and LDAP User Lockout Bypass | introduced 0, fixed 0.0.0-20250807212521-c52795c1ef74 | 0.0.0-20250807212521-c52795c1ef74 | 2025-08-08 |
| [GHSA-xp75-r577-cvhp](https://github.com/advisories/GHSA-xp75-r577-cvhp) (CVE-2025-54997) | CRITICAL | Privileged OpenBao Operator May Execute Code on the Underlying Host | introduced 0.1.0, fixed 2.3.2 | 2.3.2 | 2025-08-08 |
| [GHSA-xp75-r577-cvhp](https://github.com/advisories/GHSA-xp75-r577-cvhp) (CVE-2025-54997) | CRITICAL | Privileged OpenBao Operator May Execute Code on the Underlying Host | introduced 0, fixed 0.0.0-20250806194004-a14053c9679d | 0.0.0-20250806194004-a14053c9679d | 2025-08-08 |
| [GHSA-vf84-mxrq-crqc](https://github.com/advisories/GHSA-vf84-mxrq-crqc) (CVE-2025-54996) | HIGH | OpenBao Root Namespace Operator May Elevate Token Privileges | introduced 0.1.0, fixed 2.3.2 | 2.3.2 | 2025-08-08 |
| [GHSA-vf84-mxrq-crqc](https://github.com/advisories/GHSA-vf84-mxrq-crqc) (CVE-2025-54996) | HIGH | OpenBao Root Namespace Operator May Elevate Token Privileges | introduced 0, fixed 0.0.0-20250806193240-9b0b5d4f345f | 0.0.0-20250806193240-9b0b5d4f345f | 2025-08-08 |
| [GHSA-prpj-rchp-9j5h](https://github.com/advisories/GHSA-prpj-rchp-9j5h) (CVE-2025-52894) | MODERATE | OpenBao allows cancellation of root rekey and recovery rekey operations without authentication | introduced 0.1.0 |  | 2025-06-26 |
| [GHSA-prpj-rchp-9j5h](https://github.com/advisories/GHSA-prpj-rchp-9j5h) (CVE-2025-52894) | MODERATE | OpenBao allows cancellation of root rekey and recovery rekey operations without authentication | introduced 0, fixed 0.0.0-20250625150133-fe75468822a2 | 0.0.0-20250625150133-fe75468822a2 | 2025-06-26 |
| [GHSA-g233-2p4r-3q7v](https://github.com/advisories/GHSA-g233-2p4r-3q7v) (CVE-2024-8185) | HIGH | Hashicorp Vault vulnerable to denial of service through memory exhaustion | introduced 0, fixed 2.0.3 | 2.0.3 | 2024-10-31 |
| [GHSA-rr8j-7w34-xp5j](https://github.com/advisories/GHSA-rr8j-7w34-xp5j) (CVE-2024-9180) | HIGH | Vault Community Edition privilege escalation vulnerability | introduced 0, fixed 2.0.3 | 2.0.3 | 2024-10-10 |
| [GHSA-jg74-mwgw-v6x3](https://github.com/advisories/GHSA-jg74-mwgw-v6x3) (CVE-2024-7594) | HIGH | Vault SSH Secrets Engine Configuration Did Not Restrict Valid Principals By Default | introduced 0.1.0 |  | 2024-09-26 |
| [GHSA-jg74-mwgw-v6x3](https://github.com/advisories/GHSA-jg74-mwgw-v6x3) (CVE-2024-7594) | HIGH | Vault SSH Secrets Engine Configuration Did Not Restrict Valid Principals By Default | introduced 0, fixed 0.0.0-20241003222810-d5b4e9224698 | 0.0.0-20241003222810-d5b4e9224698 | 2024-09-26 |
