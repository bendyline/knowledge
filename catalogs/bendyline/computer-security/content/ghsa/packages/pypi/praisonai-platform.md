---
id: "ghsa-package-pypi-praisonai-platform"
title: "praisonai-platform"
aliases:
  - "PyPI/praisonai-platform"
  - "praisonai-platform (PyPI)"
  - "pkg:pypi/praisonai-platform"
ghsaPackage:
  ecosystem: "PyPI"
  name: "praisonai-platform"
  advisories: 26
  high: 15
  moderate: 5
  critical: 6
  latest: "2026-10-08"
---

# praisonai-platform

Security advisories reviewed by GitHub for the PyPI package praisonai-platform: 26 advisories (6 critical, 15 high, 5 moderate), most recently published 2026-10-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=praisonai-platform>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c78w-2q4r-68r7](../../2026/10/GHSA-c78w-2q4r-68r7.md) (CVE-2026-61442) | HIGH | PraisonAI: Platform member PATCH routes allow owner resource rewrites and project lead reassignment delete bypass | introduced 0, fixed 0.1.9 | 0.1.9 | 2026-10-08 |
| [GHSA-xxgv-vgvj-qvxh](https://github.com/advisories/GHSA-xxgv-vgvj-qvxh) (CVE-2026-61440) | MODERATE | PraisonAI: Platform members can rewrite shared labels and owner issue labels without owner/admin authorization | introduced 0, fixed 0.1.9 | 0.1.9 | 2026-10-08 |
| [GHSA-mxmx-rh57-jx58](https://github.com/advisories/GHSA-mxmx-rh57-jx58) (CVE-2026-62179) | MODERATE | PraisonAI: Platform members can delete owner issue dependencies through member-owned related issues | introduced 0, fixed 0.1.9 | 0.1.9 | 2026-10-07 |
| [GHSA-vp55-5c2v-3597](https://github.com/advisories/GHSA-vp55-5c2v-3597) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI: Platform members can rewrite shared labels and owner issue labels without owner/admin authorization | introduced 0, last_affected 0.1.8 |  | 2026-07-15 |
| [GHSA-f996-h3c6-gcwg](https://github.com/advisories/GHSA-f996-h3c6-gcwg) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI: Platform member PATCH routes allow owner resource rewrites and project lead reassignment delete bypass | introduced 0, last_affected 0.1.8 |  | 2026-07-11 |
| [GHSA-2fjj-qqg8-fg7x](https://github.com/advisories/GHSA-2fjj-qqg8-fg7x) | MODERATE | praisonai-platform: Authorization Bypass Through User-Controlled Key | introduced 0, fixed 0.1.8 | 0.1.8 | 2026-06-18 |
| [GHSA-cwj8-7gp2-ggcw](https://github.com/advisories/GHSA-cwj8-7gp2-ggcw) (CVE-2026-57147) | CRITICAL | praisonai-platform: default JWT signing secret 'dev-secret-change-me' enables token forgery | introduced 0, fixed 0.1.6 | 0.1.6 | 2026-06-18 |
| [GHSA-f38v-77qj-h4jq](https://github.com/advisories/GHSA-f38v-77qj-h4jq) (CVE-2026-57148) | CRITICAL | praisonai-platform 0.1.4 still boots on the hardcoded JWT secret dev-secret-change-me (default-open production guard) | introduced 0, fixed 0.1.6 | 0.1.6 | 2026-06-18 |
| [GHSA-rh39-9c67-59mh](https://github.com/advisories/GHSA-rh39-9c67-59mh) (CVE-2026-57121) | HIGH | PraisonAI: Missing ownership check on DELETE endpoints allows members to delete others' content in Platform API | introduced 0.1.4, fixed 0.1.6; versions 0.1.4 | 0.1.6 | 2026-06-18 |
| [GHSA-7p8g-6c6g-h9w7](https://github.com/advisories/GHSA-7p8g-6c6g-h9w7) (CVE-2026-47419) | HIGH | praisonai-platform: Agent endpoints accept any agent_id without workspace ownership check, cross-workspace read/update/delete IDOR | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-06-05 |
| [GHSA-g8rr-7rj2-f627](https://github.com/advisories/GHSA-g8rr-7rj2-f627) (CVE-2026-47412) | HIGH | praisonai-platform: Any workspace member can delete the entire workspace via DELETE /workspaces/\{id\} | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-06-01 |
| [GHSA-xwq8-frcg-77q8](https://github.com/advisories/GHSA-xwq8-frcg-77q8) (CVE-2026-47415) | HIGH | praisonai-platform: Issue endpoints accept any issue_id without workspace ownership check, cross-workspace read/update/delete IDOR | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-06-01 |
| [GHSA-8g2p-pqm3-fcfh](https://github.com/advisories/GHSA-8g2p-pqm3-fcfh) (CVE-2026-47413) | CRITICAL | praisonai-platform: Any workspace member can add arbitrary user as owner via POST /workspaces/\{id\}/members | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-06-01 |
| [GHSA-rcmc-q9rj-4wmq](https://github.com/advisories/GHSA-rcmc-q9rj-4wmq) (CVE-2026-47411) | MODERATE | praisonai-platform: Any workspace member can rewrite workspace name, description, and settings via PATCH /workspaces/\{id\} | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-06-01 |
| [GHSA-cp4f-5m9r-5jc2](https://github.com/advisories/GHSA-cp4f-5m9r-5jc2) (CVE-2026-47417) | HIGH | praisonai-platform: Comment endpoints accept any issue_id without workspace ownership check, cross-workspace comment read and post IDOR | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-06-01 |
| [GHSA-943m-6wx2-rc2j](https://github.com/advisories/GHSA-943m-6wx2-rc2j) (CVE-2026-47418) | HIGH | praisonai-platform: Project endpoints accept any project_id without workspace ownership check, cross-workspace read/update/delete IDOR | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-06-01 |
| [GHSA-c2m8-4gcg-v22g](https://github.com/advisories/GHSA-c2m8-4gcg-v22g) (CVE-2026-47416) | CRITICAL | praisonai-platform: Any workspace member can promote themselves or others to owner via PATCH /workspaces/\{id\}/members/\{user_id\} | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-05-29 |
| [GHSA-w388-2392-px73](https://github.com/advisories/GHSA-w388-2392-px73) (CVE-2026-47409) | HIGH | praisonai-platform: Missing authorization on member removal enables full workspace takeover by any user regardless of role | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-05-29 |
| [GHSA-5jx9-w35f-vp65](https://github.com/advisories/GHSA-5jx9-w35f-vp65) (CVE-2026-47414) | HIGH | praisonai-platform: Label endpoints' unchecked label_id/issue_id enable cross-workspace label IDOR (edit, delete, link) | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-05-29 |
| [GHSA-4x6r-9v57-3gqw](https://github.com/advisories/GHSA-4x6r-9v57-3gqw) (CVE-2026-47406) | HIGH | praisonai-platform: IDOR in dependency endpoints allows cross-workspace issue linking, reading, and deletion due to missing ownership checks | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-05-29 |
| [GHSA-3qg8-5g3r-79v5](https://github.com/advisories/GHSA-3qg8-5g3r-79v5) (CVE-2026-47410) | CRITICAL | praisonai-platform: JWT signing key defaults to hardcoded "dev-secret-change-me", allowing token forgery for any user when PLATFORM_ENV is unset | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-05-29 |
| [GHSA-h37g-4h4p-9x97](https://github.com/advisories/GHSA-h37g-4h4p-9x97) (CVE-2026-47405) | HIGH | PraisonAI Platform: Missing role checks let any workspace member become owner and control workspace membership | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-05-29 |
| [GHSA-6h6v-6m7w-7vxx](https://github.com/advisories/GHSA-6h6v-6m7w-7vxx) (CVE-2026-47399) | HIGH | PraisonAI Platform workspace-scoped routes allow cross-workspace object access by global object ID | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-05-29 |
| [GHSA-h8q5-cp56-rr65](https://github.com/advisories/GHSA-h8q5-cp56-rr65) (CVE-2026-47407) | CRITICAL | PraisonAI Platform has a cross-workspace IDOR + member-role privilege escalation | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-05-29 |
| [GHSA-27p4-pjqv-whgj](https://github.com/advisories/GHSA-27p4-pjqv-whgj) (CVE-2026-47408) | MODERATE | praisonai-platform: list_issue_activity returns activity log for any issue regardless of workspace ownership | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-05-29 |
| [GHSA-gv23-xrm3-8c62](https://github.com/advisories/GHSA-gv23-xrm3-8c62) (CVE-2026-48169) | HIGH | PraisonAI has Cross-Workspace IDOR and Privilege Escalation via Platform API | introduced 0, fixed 0.1.4 | 0.1.4 | 2026-05-29 |
