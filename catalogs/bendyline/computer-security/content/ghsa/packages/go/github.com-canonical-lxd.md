---
id: "ghsa-package-go-github.com-canonical-lxd"
title: "github.com/canonical/lxd"
aliases:
  - "Go/github.com/canonical/lxd"
  - "github.com/canonical/lxd (Go)"
  - "pkg:golang/github.com/canonical/lxd"
  - "lxd"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/canonical/lxd"
  advisories: 39
  critical: 9
  high: 14
  moderate: 12
  low: 4
  latest: "2026-11-06"
---

# github.com/canonical/lxd

Security advisories reviewed by GitHub for the Go package github.com/canonical/lxd: 39 advisories (9 critical, 14 high, 12 moderate, 4 low), most recently published 2026-11-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcanonical%2Flxd>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-47w9-6r3f-938g](../../2026/11/GHSA-47w9-6r3f-938g.md) | CRITICAL | LXD has restricted project bypass leading to arbitrary command execution | introduced 0, fixed 0.0.0-20260630083100-c5184be310b1 | 0.0.0-20260630083100-c5184be310b1 | 2026-11-06 |
| [GHSA-7mr3-28h5-m5vx](../../2026/11/GHSA-7mr3-28h5-m5vx.md) | HIGH | LXD has project restriction bypass for custom volume copy across projects | introduced 0, fixed 0.0.0-20260630083100-c5184be310b1 | 0.0.0-20260630083100-c5184be310b1 | 2026-11-06 |
| [GHSA-qx75-2p3r-pwm5](../../2026/11/GHSA-qx75-2p3r-pwm5.md) | HIGH | LXD has project restriction bypass in instance copy across projects | introduced 0, fixed 0.0.0-20260630083100-c5184be310b1 | 0.0.0-20260630083100-c5184be310b1 | 2026-11-06 |
| [GHSA-j93m-3j9p-m5m8](https://github.com/advisories/GHSA-j93m-3j9p-m5m8) (CVE-2026-9639) | MODERATE | LXD has CreateCustomVolumeFromBackup nil-pointer dereference on volumes\[0\].snapshots\[\*\].expires_at | introduced 0, fixed 0.0.0-20260622081844-85f897013ccd | 0.0.0-20260622081844-85f897013ccd | 2026-11-06 |
| [GHSA-pjff-c2wc-f6jm](../../2026/11/GHSA-pjff-c2wc-f6jm.md) | CRITICAL | LXD has arbitrary file write on client due to trusted image hash | introduced 0, fixed 0.0.0-20260630083100-c5184be310b1 | 0.0.0-20260630083100-c5184be310b1 | 2026-11-06 |
| [GHSA-fmc8-p6q7-75cc](../../2026/11/GHSA-fmc8-p6q7-75cc.md) | CRITICAL | LXD has argument injection in backup compression algorithm leading to AFW and ACE | introduced 0, fixed 0.0.0-20260630083100-c5184be310b1 | 0.0.0-20260630083100-c5184be310b1 | 2026-11-06 |
| [GHSA-vghh-5rfx-xhq8](../../2026/11/GHSA-vghh-5rfx-xhq8.md) | CRITICAL | LXD has arbitrary file read+write on host via rootfs/ symlink in malicious image | introduced 0, fixed 0.0.0-20260630083100-c5184be310b1 | 0.0.0-20260630083100-c5184be310b1 | 2026-11-06 |
| [GHSA-jpf8-86f3-wp38](../../2026/11/GHSA-jpf8-86f3-wp38.md) | CRITICAL | LXD has arbitrary file read+write on host via templates/ symlink in malicious image | introduced 0, fixed 0.0.0-20260203144152-d1c8ba15d160 | 0.0.0-20260203144152-d1c8ba15d160 | 2026-11-06 |
| [GHSA-9j25-mm2h-2f76](../../2026/11/GHSA-9j25-mm2h-2f76.md) | CRITICAL | LXD has arbitrary file write on host via \`exec-output\` symlink in crafted image | introduced 0, fixed 0.0.0-20260626085134-124f90100640 | 0.0.0-20260626085134-124f90100640 | 2026-11-06 |
| [GHSA-3gq2-x4qg-p4g6](https://github.com/advisories/GHSA-3gq2-x4qg-p4g6) (CVE-2026-28385) | MODERATE | LXD: SSRF via image import from URL allows internal network probing by authenticated users | introduced 0, fixed 0.0.0-20261005133302-c4a919f3f4e2 | 0.0.0-20261005133302-c4a919f3f4e2 | 2026-11-06 |
| [GHSA-hhf9-qw4v-72xp](../../2026/11/GHSA-hhf9-qw4v-72xp.md) (CVE-2026-12411) | HIGH | lxd allows Cross-guest volume hijack via DevLXD device patch | introduced 0.0.0-20250721152936-fe86ceb2c3fa, fixed 0.0.0-20260626085133-7cb96ac80a6d | 0.0.0-20260626085133-7cb96ac80a6d | 2026-11-05 |
| [GHSA-fm2x-c5qw-4h6f](https://github.com/advisories/GHSA-fm2x-c5qw-4h6f) (CVE-2026-34177) | CRITICAL | LXD: VM lowlevel restriction bypass via raw.apparmor and raw.qemu.conf | introduced 0.0.0-20210305023314-538ac3df036e, last_affected 0.0.0-20260226085519-736f34afb267 |  | 2026-04-10 |
| [GHSA-q96j-3fmm-7fv4](https://github.com/advisories/GHSA-q96j-3fmm-7fv4) (CVE-2026-34178) | CRITICAL | LXD: Importing a crafted backup leads to project restriction bypass | introduced 0.0.0-20210305023314-538ac3df036e, last_affected 0.0.0-20260226085519-736f34afb267 |  | 2026-04-10 |
| [GHSA-c3h3-89qf-jqm5](https://github.com/advisories/GHSA-c3h3-89qf-jqm5) (CVE-2026-34179) | CRITICAL | LXD: Update of type field in restricted TLS certificate allows privilege escalation to cluster admin | introduced 0.0.0-20210305023314-538ac3df036e, last_affected 0.0.0-20260226085519-736f34afb267 |  | 2026-04-10 |
| [GHSA-crmg-9m86-636r](https://github.com/advisories/GHSA-crmg-9m86-636r) (CVE-2026-3351) | MODERATE | lxd's non-recursive certificate listing bypasses per-object authorization and leaks all fingerprints | introduced 0, fixed 0.0.0-20260224152359-d936c90d47cf | 0.0.0-20260224152359-d936c90d47cf | 2026-03-04 |
| [GHSA-3g2j-vm47-x4mj](https://github.com/advisories/GHSA-3g2j-vm47-x4mj) | HIGH | LXD vulnerable to a local privilege escalation through custom storage volumes | introduced 0, fixed 0.0.0-20251110144034-698854d0164f | 0.0.0-20251110144034-698854d0164f | 2025-11-13 |
| [GHSA-p8hw-rfjg-689h](https://github.com/advisories/GHSA-p8hw-rfjg-689h) (CVE-2025-54286) | HIGH | Canonical LXD CSRF Vulnerability When Using Client Certificate Authentication with the LXD-UI | introduced 5.0, fixed 5.0.5 | 5.0.5 | 2025-10-02 |
| [GHSA-p8hw-rfjg-689h](https://github.com/advisories/GHSA-p8hw-rfjg-689h) (CVE-2025-54286) | HIGH | Canonical LXD CSRF Vulnerability When Using Client Certificate Authentication with the LXD-UI | introduced 5.1, fixed 5.21.4 | 5.21.4 | 2025-10-02 |
| [GHSA-p8hw-rfjg-689h](https://github.com/advisories/GHSA-p8hw-rfjg-689h) (CVE-2025-54286) | HIGH | Canonical LXD CSRF Vulnerability When Using Client Certificate Authentication with the LXD-UI | introduced 6.0, fixed 6.5 | 6.5 | 2025-10-02 |
| [GHSA-p8hw-rfjg-689h](https://github.com/advisories/GHSA-p8hw-rfjg-689h) (CVE-2025-54286) | HIGH | Canonical LXD CSRF Vulnerability When Using Client Certificate Authentication with the LXD-UI | introduced 0.0.0-20220401034332-1e1349e3cbf3, fixed 0.0.0-20250827065555-0494f5d47e41 | 0.0.0-20250827065555-0494f5d47e41 | 2025-10-02 |
| [GHSA-7232-97c6-j525](https://github.com/advisories/GHSA-7232-97c6-j525) (CVE-2025-54288) | MODERATE | Canonical LXD Source Container Identification Vulnerability via cmdline Spoofing in devLXD Server | introduced 4.0, fixed 5.21.4 | 5.21.4 | 2025-10-02 |
| [GHSA-7232-97c6-j525](https://github.com/advisories/GHSA-7232-97c6-j525) (CVE-2025-54288) | MODERATE | Canonical LXD Source Container Identification Vulnerability via cmdline Spoofing in devLXD Server | introduced 6.0, fixed 6.5 | 6.5 | 2025-10-02 |
| [GHSA-7232-97c6-j525](https://github.com/advisories/GHSA-7232-97c6-j525) (CVE-2025-54288) | MODERATE | Canonical LXD Source Container Identification Vulnerability via cmdline Spoofing in devLXD Server | introduced 0.0.0-20200331193331-03aab09f5b5c, fixed 0.0.0-20250827065555-0494f5d47e41 | 0.0.0-20250827065555-0494f5d47e41 | 2025-10-02 |
| [GHSA-3g72-chj4-2228](https://github.com/advisories/GHSA-3g72-chj4-2228) (CVE-2025-54289) | HIGH | Canonical LXD Vulnerable to Privilege Escalation via WebSocket Connection Hijacking in Operations API | introduced 4.0, fixed 5.21.4 | 5.21.4 | 2025-10-02 |
| [GHSA-3g72-chj4-2228](https://github.com/advisories/GHSA-3g72-chj4-2228) (CVE-2025-54289) | HIGH | Canonical LXD Vulnerable to Privilege Escalation via WebSocket Connection Hijacking in Operations API | introduced 6.0, fixed 6.5 | 6.5 | 2025-10-02 |
| [GHSA-3g72-chj4-2228](https://github.com/advisories/GHSA-3g72-chj4-2228) (CVE-2025-54289) | HIGH | Canonical LXD Vulnerable to Privilege Escalation via WebSocket Connection Hijacking in Operations API | introduced 0.0.0-20200331193331-03aab09f5b5c, fixed 0.0.0-20250827065555-0494f5d47e41 | 0.0.0-20250827065555-0494f5d47e41 | 2025-10-02 |
| [GHSA-p3x5-mvmp-5f35](https://github.com/advisories/GHSA-p3x5-mvmp-5f35) (CVE-2025-54290) | MODERATE | Canonical LXD Project Existence Determination Through Error Handling in Image Export Function | introduced 4.0, fixed 5.21.4 | 5.21.4 | 2025-10-02 |
| [GHSA-p3x5-mvmp-5f35](https://github.com/advisories/GHSA-p3x5-mvmp-5f35) (CVE-2025-54290) | MODERATE | Canonical LXD Project Existence Determination Through Error Handling in Image Export Function | introduced 6.0, fixed 6.5 | 6.5 | 2025-10-02 |
| [GHSA-p3x5-mvmp-5f35](https://github.com/advisories/GHSA-p3x5-mvmp-5f35) (CVE-2025-54290) | MODERATE | Canonical LXD Project Existence Determination Through Error Handling in Image Export Function | introduced 0.0.0-20200331193331-03aab09f5b5c, fixed 0.0.0-20250827065555-0494f5d47e41 | 0.0.0-20250827065555-0494f5d47e41 | 2025-10-02 |
| [GHSA-472f-vmf2-pr3h](https://github.com/advisories/GHSA-472f-vmf2-pr3h) (CVE-2025-54293) | HIGH | Canonical LXD Path Traversal Vulnerability in Instance Log File Retrieval Function | introduced 4.0, fixed 5.21.4 | 5.21.4 | 2025-10-02 |
| [GHSA-472f-vmf2-pr3h](https://github.com/advisories/GHSA-472f-vmf2-pr3h) (CVE-2025-54293) | HIGH | Canonical LXD Path Traversal Vulnerability in Instance Log File Retrieval Function | introduced 6.0, fixed 6.5 | 6.5 | 2025-10-02 |
| [GHSA-472f-vmf2-pr3h](https://github.com/advisories/GHSA-472f-vmf2-pr3h) (CVE-2025-54293) | HIGH | Canonical LXD Path Traversal Vulnerability in Instance Log File Retrieval Function | introduced 0.0.0-20200331193331-03aab09f5b5c, fixed 0.0.0-20250224180022-ec09b24179f3 | 0.0.0-20250224180022-ec09b24179f3 | 2025-10-02 |
| [GHSA-xch9-h8qw-85c7](https://github.com/advisories/GHSA-xch9-h8qw-85c7) (CVE-2025-54291) | MODERATE | Canonical LXD Project Existence Determination Through Error Handling in Image Get Function | introduced 4.0, fixed 5.21.4 | 5.21.4 | 2025-10-02 |
| [GHSA-xch9-h8qw-85c7](https://github.com/advisories/GHSA-xch9-h8qw-85c7) (CVE-2025-54291) | MODERATE | Canonical LXD Project Existence Determination Through Error Handling in Image Get Function | introduced 6.0, fixed 6.5 | 6.5 | 2025-10-02 |
| [GHSA-xch9-h8qw-85c7](https://github.com/advisories/GHSA-xch9-h8qw-85c7) (CVE-2025-54291) | MODERATE | Canonical LXD Project Existence Determination Through Error Handling in Image Get Function | introduced 0.0.0-20200331193331-03aab09f5b5c, fixed 0.0.0-20250827065555-0494f5d47e41 | 0.0.0-20250827065555-0494f5d47e41 | 2025-10-02 |
| [GHSA-4c49-9fpc-hc3v](https://github.com/advisories/GHSA-4c49-9fpc-hc3v) (CVE-2024-6156) | LOW | lxd CA certificate sign check bypass | introduced 0, fixed 0.0.0-20240708073652-5a492a3f0036 | 0.0.0-20240708073652-5a492a3f0036 | 2024-12-09 |
| [GHSA-jpmc-7p9c-4rxf](https://github.com/advisories/GHSA-jpmc-7p9c-4rxf) (CVE-2024-6219) | LOW | lxd has a restricted TLS certificate privilege escalation when in PKI mode | introduced 0, fixed 0.0.0-20240403103450-0e7f2b5bf4d2 | 0.0.0-20240403103450-0e7f2b5bf4d2 | 2024-12-09 |
| [GHSA-x9qq-236j-gj97](https://github.com/advisories/GHSA-x9qq-236j-gj97) | LOW | Canonical LXD documentation improvement to make clear restricted.devices.disk=allow without restricted.devices.disk.paths also allows shift=true | introduced 5.19.0, fixed 5.20.0; versions 5.19.0 | 5.20.0 | 2023-12-05 |
| [GHSA-x9qq-236j-gj97](https://github.com/advisories/GHSA-x9qq-236j-gj97) | LOW | Canonical LXD documentation improvement to make clear restricted.devices.disk=allow without restricted.devices.disk.paths also allows shift=true | introduced 0.0.0-20230920084527-cbe39c5d3f14, fixed 0.0.0-20240118092008-ce1bd0dd37bb | 0.0.0-20240118092008-ce1bd0dd37bb | 2023-12-05 |
