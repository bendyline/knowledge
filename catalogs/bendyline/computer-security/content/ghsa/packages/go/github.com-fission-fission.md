---
id: "ghsa-package-go-github.com-fission-fission"
title: "github.com/fission/fission"
aliases:
  - "Go/github.com/fission/fission"
  - "github.com/fission/fission (Go)"
  - "pkg:golang/github.com/fission/fission"
  - "fission"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/fission/fission"
  advisories: 18
  low: 1
  high: 9
  moderate: 3
  critical: 5
  latest: "2026-07-28"
---

# github.com/fission/fission

Security advisories reviewed by GitHub for the Go package github.com/fission/fission: 18 advisories (5 critical, 9 high, 3 moderate, 1 low), most recently published 2026-07-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ffission%2Ffission>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-r5jh-q2mw-gcx4](https://github.com/advisories/GHSA-r5jh-q2mw-gcx4) (CVE-2026-50568) | LOW | Fission: SanitizeFilePath lexical HasPrefix bypass permits sibling-directory escape | introduced 0, fixed 1.25.0 | 1.25.0 | 2026-07-28 |
| [GHSA-q6vm-xqc9-v3ff](https://github.com/advisories/GHSA-q6vm-xqc9-v3ff) (CVE-2026-50567) | HIGH | Fission: Zip Slip in pkg/utils/zip.go\:Unarchive allows fetcher to write outside the destination directory | introduced 0, fixed 1.25.0 | 1.25.0 | 2026-07-28 |
| [GHSA-vchh-r53j-8mpw](https://github.com/advisories/GHSA-vchh-r53j-8mpw) (CVE-2026-50569) | MODERATE | Fission: HTTPTrigger admission omits RelativeURL / Prefix validation; kubectl apply bypasses CLI checks | introduced 0, fixed 1.25.0 | 1.25.0 | 2026-07-28 |
| [GHSA-qf5v-m7p4-95rp](https://github.com/advisories/GHSA-qf5v-m7p4-95rp) (CVE-2026-50570) | HIGH | Fission: Incomplete capability denylist in Environment/Function PodSpec validation allows tenant-added CAP_SYS_TIME and cross-tenant node wall-clock corruption | introduced 0, fixed 1.25.0 | 1.25.0 | 2026-07-28 |
| [GHSA-m63v-2g9w-2w6v](https://github.com/advisories/GHSA-m63v-2g9w-2w6v) (CVE-2026-50566) | CRITICAL | Fission: Environment Runtime.Container and Builder.Container SecurityContext bypass allows privileged pod creation | introduced 0, fixed 1.24.0 | 1.24.0 | 2026-06-30 |
| [GHSA-8wcj-mfrc-jx5q](https://github.com/advisories/GHSA-8wcj-mfrc-jx5q) (CVE-2026-50565) | MODERATE | Fission builder pods auto-mount the fission-builder ServiceAccount token in the user-supplied builder container | introduced 0, fixed 1.24.0 | 1.24.0 | 2026-06-30 |
| [GHSA-gx55-f84r-v3r7](https://github.com/advisories/GHSA-gx55-f84r-v3r7) (CVE-2026-50564) | CRITICAL | Fission Environment CRD podspec passthrough enables hostPID/hostNetwork/privileged pods, node escape | introduced 0, fixed 1.24.0 | 1.24.0 | 2026-06-30 |
| [GHSA-v455-mv2v-5g92](https://github.com/advisories/GHSA-v455-mv2v-5g92) (CVE-2026-50563) | CRITICAL | Fission Container Executor Function PodSpec Injection Leading to Node Escape | introduced 0, fixed 1.24.0 | 1.24.0 | 2026-06-30 |
| [GHSA-wmgg-3p4h-48x7](https://github.com/advisories/GHSA-wmgg-3p4h-48x7) (CVE-2026-50545) | CRITICAL | Fission Environment CRD PodSpec Injection Leading to Node Escape and Cluster Takeover | introduced 0, fixed 1.24.0 | 1.24.0 | 2026-06-30 |
| [GHSA-cvw6-gfvv-953q](https://github.com/advisories/GHSA-cvw6-gfvv-953q) (CVE-2026-49824) | HIGH | Fission: Cross-namespace Environment reference via unvalidated EnvironmentRef in Function admission webhook | introduced 0, fixed 1.24.0 | 1.24.0 | 2026-06-30 |
| [GHSA-3r8v-2xmj-5c39](https://github.com/advisories/GHSA-3r8v-2xmj-5c39) (CVE-2026-49823) | HIGH | Fission: Cross-namespace Package read via unvalidated PackageRef in Function admission webhook | introduced 0, fixed 1.24.0 | 1.24.0 | 2026-06-30 |
| [GHSA-gc3j-79f2-7vvw](https://github.com/advisories/GHSA-gc3j-79f2-7vvw) (CVE-2026-49822) | HIGH | Fission: Cross-namespace event leakage via KubernetesWatchTrigger allows persistent tenant surveillance | introduced 0, fixed 1.24.0 | 1.24.0 | 2026-06-30 |
| [GHSA-vjhc-cf4p-72q4](https://github.com/advisories/GHSA-vjhc-cf4p-72q4) (CVE-2026-49821) | HIGH | Fission: Cross-namespace Environment reference in Package allows build-time command execution and SA token exfiltration | introduced 0, fixed 1.24.0 | 1.24.0 | 2026-06-30 |
| [GHSA-7m8x-qg2j-4m3v](https://github.com/advisories/GHSA-7m8x-qg2j-4m3v) | HIGH | Fission: MessageQueueTrigger scaler manager materializes Secret values into Deployment envvars and accepts arbitrary user PodSpec | introduced 0, fixed 1.24.0 | 1.24.0 | 2026-06-30 |
| [GHSA-7pjr-qpvh-m339](https://github.com/advisories/GHSA-7pjr-qpvh-m339) (CVE-2026-46618) | MODERATE | Fission builder accepts arbitrary buildcmd strings from Environment.spec.builder.command, allowing the builder pod to invoke arbitrary executables | introduced 0, fixed 1.23.0 | 1.23.0 | 2026-05-21 |
| [GHSA-85g2-pmrx-r49q](https://github.com/advisories/GHSA-85g2-pmrx-r49q) (CVE-2026-46617) | HIGH | Fission runtime pods automount the fission-fetcher service-account token into the user function container, granting function code namespace-wide secret / configmap read | introduced 0, fixed 1.23.0 | 1.23.0 | 2026-05-21 |
| [GHSA-3g33-6vg6-27m8](https://github.com/advisories/GHSA-3g33-6vg6-27m8) (CVE-2026-46614) | CRITICAL | Fission router exposes /fission-function/\<ns\>/\<name\> on its public listener, allowing invocation of any function without an HTTPTrigger | introduced 0, fixed 1.23.0 | 1.23.0 | 2026-05-21 |
| [GHSA-chf8-4hv6-8pg6](https://github.com/advisories/GHSA-chf8-4hv6-8pg6) (CVE-2026-46612) | HIGH | Fission StorageSvc /v1/archive endpoint exposes unauthenticated CRUD over all function archives | introduced 0, fixed 1.23.0 | 1.23.0 | 2026-05-21 |
