---
id: "ghsa-package-go-k8s.io-kubernetes"
title: "k8s.io/kubernetes"
aliases:
  - "Go/k8s.io/kubernetes"
  - "k8s.io/kubernetes (Go)"
  - "pkg:golang/k8s.io/kubernetes"
  - "kubernetes"
ghsaPackage:
  ecosystem: "Go"
  name: "k8s.io/kubernetes"
  advisories: 116
  moderate: 68
  low: 12
  high: 35
  critical: 1
  latest: "2025-12-15"
---

# k8s.io/kubernetes

Security advisories reviewed by GitHub for the Go package k8s.io/kubernetes: 116 advisories (1 critical, 35 high, 68 moderate, 12 low), most recently published 2025-12-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=k8s.io%2Fkubernetes>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-r6j8-c6r2-37rr](https://github.com/advisories/GHSA-r6j8-c6r2-37rr) (CVE-2025-13281) | MODERATE | kube-controller-manager is vulnerable to half-blind Server Side Request Forgery through in-tree Portworx StorageClass | introduced 0, fixed 1.32.10 | 1.32.10 | 2025-12-15 |
| [GHSA-r6j8-c6r2-37rr](https://github.com/advisories/GHSA-r6j8-c6r2-37rr) (CVE-2025-13281) | MODERATE | kube-controller-manager is vulnerable to half-blind Server Side Request Forgery through in-tree Portworx StorageClass | introduced 1.33.0-alpha.0, fixed 1.33.6 | 1.33.6 | 2025-12-15 |
| [GHSA-r6j8-c6r2-37rr](https://github.com/advisories/GHSA-r6j8-c6r2-37rr) (CVE-2025-13281) | MODERATE | kube-controller-manager is vulnerable to half-blind Server Side Request Forgery through in-tree Portworx StorageClass | introduced 1.34.0-alpha.0, fixed 1.34.2 | 1.34.2 | 2025-12-15 |
| [GHSA-4x4m-3c2p-qppc](https://github.com/advisories/GHSA-4x4m-3c2p-qppc) (CVE-2025-5187) | MODERATE | Kubernetes Nodes can delete themselves by adding an OwnerReference | introduced 0, fixed 1.31.12 | 1.31.12 | 2025-08-27 |
| [GHSA-4x4m-3c2p-qppc](https://github.com/advisories/GHSA-4x4m-3c2p-qppc) (CVE-2025-5187) | MODERATE | Kubernetes Nodes can delete themselves by adding an OwnerReference | introduced 1.32.0-alpha.0, fixed 1.32.8 | 1.32.8 | 2025-08-27 |
| [GHSA-4x4m-3c2p-qppc](https://github.com/advisories/GHSA-4x4m-3c2p-qppc) (CVE-2025-5187) | MODERATE | Kubernetes Nodes can delete themselves by adding an OwnerReference | introduced 1.33.0-alpha.0, fixed 1.33.4 | 1.33.4 | 2025-08-27 |
| [GHSA-hj2p-8wj8-pfq4](https://github.com/advisories/GHSA-hj2p-8wj8-pfq4) (CVE-2025-4563) | LOW | kubernetes allows nodes to bypass dynamic resource allocation authorization checks | introduced 1.32.0, fixed 1.32.6 | 1.32.6 | 2025-06-23 |
| [GHSA-hj2p-8wj8-pfq4](https://github.com/advisories/GHSA-hj2p-8wj8-pfq4) (CVE-2025-4563) | LOW | kubernetes allows nodes to bypass dynamic resource allocation authorization checks | introduced 1.33.0, fixed 1.33.2 | 1.33.2 | 2025-06-23 |
| [GHSA-3wgm-2gw2-vh5m](https://github.com/advisories/GHSA-3wgm-2gw2-vh5m) (CVE-2025-1767) | MODERATE | Kubernetes GitRepo Volume Inadvertent Local Repository Access | introduced 0, last_affected 1.32.3 |  | 2025-03-13 |
| [GHSA-vv39-3w5q-974q](https://github.com/advisories/GHSA-vv39-3w5q-974q) (CVE-2024-9042) | MODERATE | Kubernetes allows Command Injection affecting Windows nodes via nodes/\*/logs/query API | introduced 0, fixed 1.29.13 | 1.29.13 | 2025-03-13 |
| [GHSA-vv39-3w5q-974q](https://github.com/advisories/GHSA-vv39-3w5q-974q) (CVE-2024-9042) | MODERATE | Kubernetes allows Command Injection affecting Windows nodes via nodes/\*/logs/query API | introduced 1.30.0-alpha.0, fixed 1.30.9 | 1.30.9 | 2025-03-13 |
| [GHSA-vv39-3w5q-974q](https://github.com/advisories/GHSA-vv39-3w5q-974q) (CVE-2024-9042) | MODERATE | Kubernetes allows Command Injection affecting Windows nodes via nodes/\*/logs/query API | introduced 1.31.0-alpha.0, fixed 1.31.5 | 1.31.5 | 2025-03-13 |
| [GHSA-vv39-3w5q-974q](https://github.com/advisories/GHSA-vv39-3w5q-974q) (CVE-2024-9042) | MODERATE | Kubernetes allows Command Injection affecting Windows nodes via nodes/\*/logs/query API | introduced 1.32.0-alpha.0, fixed 1.32.1 | 1.32.1 | 2025-03-13 |
| [GHSA-jgfp-53c3-624w](https://github.com/advisories/GHSA-jgfp-53c3-624w) (CVE-2025-0426) | MODERATE | Node Denial of Service via kubelet Checkpoint API | introduced 1.32.0, fixed 1.32.2 | 1.32.2 | 2025-02-13 |
| [GHSA-jgfp-53c3-624w](https://github.com/advisories/GHSA-jgfp-53c3-624w) (CVE-2025-0426) | MODERATE | Node Denial of Service via kubelet Checkpoint API | introduced 1.31.0, fixed 1.31.6 | 1.31.6 | 2025-02-13 |
| [GHSA-jgfp-53c3-624w](https://github.com/advisories/GHSA-jgfp-53c3-624w) (CVE-2025-0426) | MODERATE | Node Denial of Service via kubelet Checkpoint API | introduced 1.30.0, fixed 1.30.10 | 1.30.10 | 2025-02-13 |
| [GHSA-jgfp-53c3-624w](https://github.com/advisories/GHSA-jgfp-53c3-624w) (CVE-2025-0426) | MODERATE | Node Denial of Service via kubelet Checkpoint API | introduced 0, fixed 1.29.14 | 1.29.14 | 2025-02-13 |
| [GHSA-27wf-5967-98gx](https://github.com/advisories/GHSA-27wf-5967-98gx) (CVE-2024-10220) | HIGH | Kubernetes kubelet arbitrary command execution | introduced 0, fixed 1.28.12 | 1.28.12 | 2024-11-22 |
| [GHSA-27wf-5967-98gx](https://github.com/advisories/GHSA-27wf-5967-98gx) (CVE-2024-10220) | HIGH | Kubernetes kubelet arbitrary command execution | introduced 1.29.0, fixed 1.29.7 | 1.29.7 | 2024-11-22 |
| [GHSA-27wf-5967-98gx](https://github.com/advisories/GHSA-27wf-5967-98gx) (CVE-2024-10220) | HIGH | Kubernetes kubelet arbitrary command execution | introduced 1.30.0, fixed 1.30.3 | 1.30.3 | 2024-11-22 |
| [GHSA-h7wq-jj8r-qm7p](https://github.com/advisories/GHSA-h7wq-jj8r-qm7p) (CVE-2024-0793) | HIGH | Kubernetes Nil pointer dereference in KCM after v1 HPA patch request | introduced 0, fixed 1.27.0-alpha.1 | 1.27.0-alpha.1 | 2024-11-17 |
| [GHSA-82m2-cv7p-4m75](https://github.com/advisories/GHSA-82m2-cv7p-4m75) (CVE-2024-5321) | HIGH | Kubernetes sets incorrect permissions on Windows containers logs | introduced 0, fixed 1.27.16 | 1.27.16 | 2024-07-18 |
| [GHSA-82m2-cv7p-4m75](https://github.com/advisories/GHSA-82m2-cv7p-4m75) (CVE-2024-5321) | HIGH | Kubernetes sets incorrect permissions on Windows containers logs | introduced 1.28.0, fixed 1.28.12 | 1.28.12 | 2024-07-18 |
| [GHSA-82m2-cv7p-4m75](https://github.com/advisories/GHSA-82m2-cv7p-4m75) (CVE-2024-5321) | HIGH | Kubernetes sets incorrect permissions on Windows containers logs | introduced 1.29.0, fixed 1.29.7 | 1.29.7 | 2024-07-18 |
| [GHSA-82m2-cv7p-4m75](https://github.com/advisories/GHSA-82m2-cv7p-4m75) (CVE-2024-5321) | HIGH | Kubernetes sets incorrect permissions on Windows containers logs | introduced 1.30.0, fixed 1.30.3 | 1.30.3 | 2024-07-18 |
| [GHSA-33c5-9fx5-fvjm](https://github.com/advisories/GHSA-33c5-9fx5-fvjm) (CVE-2020-8559) | MODERATE | Privilege Escalation in Kubernetes | introduced 0, fixed 1.16.13 | 1.16.13 | 2024-04-24 |
| [GHSA-33c5-9fx5-fvjm](https://github.com/advisories/GHSA-33c5-9fx5-fvjm) (CVE-2020-8559) | MODERATE | Privilege Escalation in Kubernetes | introduced 1.17.0, fixed 1.17.9 | 1.17.9 | 2024-04-24 |
| [GHSA-33c5-9fx5-fvjm](https://github.com/advisories/GHSA-33c5-9fx5-fvjm) (CVE-2020-8559) | MODERATE | Privilege Escalation in Kubernetes | introduced 1.18.0, fixed 1.18.7 | 1.18.7 | 2024-04-24 |
| [GHSA-pxhw-596r-rwq5](https://github.com/advisories/GHSA-pxhw-596r-rwq5) (CVE-2024-3177) | LOW | Kubernetes allows bypassing mountable secrets policy imposed by the ServiceAccount admission plugin | introduced 0, fixed 1.27.13 | 1.27.13 | 2024-04-23 |
| [GHSA-pxhw-596r-rwq5](https://github.com/advisories/GHSA-pxhw-596r-rwq5) (CVE-2024-3177) | LOW | Kubernetes allows bypassing mountable secrets policy imposed by the ServiceAccount admission plugin | introduced 1.29.0, fixed 1.29.4 | 1.29.4 | 2024-04-23 |
| [GHSA-pxhw-596r-rwq5](https://github.com/advisories/GHSA-pxhw-596r-rwq5) (CVE-2024-3177) | LOW | Kubernetes allows bypassing mountable secrets policy imposed by the ServiceAccount admission plugin | introduced 1.28.0, fixed 1.28.9 | 1.28.9 | 2024-04-23 |
| [GHSA-hq6q-c2x6-hmch](https://github.com/advisories/GHSA-hq6q-c2x6-hmch) (CVE-2023-5528) | HIGH | Kubernetes Improper Input Validation vulnerability | introduced 1.28.0, fixed 1.28.4 | 1.28.4 | 2023-11-14 |
| [GHSA-hq6q-c2x6-hmch](https://github.com/advisories/GHSA-hq6q-c2x6-hmch) (CVE-2023-5528) | HIGH | Kubernetes Improper Input Validation vulnerability | introduced 1.27.0, fixed 1.27.8 | 1.27.8 | 2023-11-14 |
| [GHSA-hq6q-c2x6-hmch](https://github.com/advisories/GHSA-hq6q-c2x6-hmch) (CVE-2023-5528) | HIGH | Kubernetes Improper Input Validation vulnerability | introduced 1.26.0, fixed 1.26.11 | 1.26.11 | 2023-11-14 |
| [GHSA-hq6q-c2x6-hmch](https://github.com/advisories/GHSA-hq6q-c2x6-hmch) (CVE-2023-5528) | HIGH | Kubernetes Improper Input Validation vulnerability | introduced 0, fixed 1.25.16 | 1.25.16 | 2023-11-14 |
| [GHSA-7fxm-f474-hf8w](https://github.com/advisories/GHSA-7fxm-f474-hf8w) (CVE-2023-3676) | HIGH | Kubernetes privilege escalation vulnerability | introduced 1.28.0, fixed 1.28.1; versions 1.28.0 | 1.28.1 | 2023-10-31 |
| [GHSA-7fxm-f474-hf8w](https://github.com/advisories/GHSA-7fxm-f474-hf8w) (CVE-2023-3676) | HIGH | Kubernetes privilege escalation vulnerability | introduced 1.27.0, fixed 1.27.5 | 1.27.5 | 2023-10-31 |
| [GHSA-7fxm-f474-hf8w](https://github.com/advisories/GHSA-7fxm-f474-hf8w) (CVE-2023-3676) | HIGH | Kubernetes privilege escalation vulnerability | introduced 1.26.0, fixed 1.26.8 | 1.26.8 | 2023-10-31 |
| [GHSA-7fxm-f474-hf8w](https://github.com/advisories/GHSA-7fxm-f474-hf8w) (CVE-2023-3676) | HIGH | Kubernetes privilege escalation vulnerability | introduced 1.25.0, fixed 1.25.13 | 1.25.13 | 2023-10-31 |
| [GHSA-7fxm-f474-hf8w](https://github.com/advisories/GHSA-7fxm-f474-hf8w) (CVE-2023-3676) | HIGH | Kubernetes privilege escalation vulnerability | introduced 0, fixed 1.24.17 | 1.24.17 | 2023-10-31 |
| [GHSA-q78c-gwqw-jcmc](https://github.com/advisories/GHSA-q78c-gwqw-jcmc) (CVE-2023-3955) | HIGH | Kubernetes privilege escalation vulnerability | introduced 1.28.0, fixed 1.28.1; versions 1.28.0 | 1.28.1 | 2023-10-31 |
| [GHSA-q78c-gwqw-jcmc](https://github.com/advisories/GHSA-q78c-gwqw-jcmc) (CVE-2023-3955) | HIGH | Kubernetes privilege escalation vulnerability | introduced 1.27.0, fixed 1.27.5 | 1.27.5 | 2023-10-31 |
| [GHSA-q78c-gwqw-jcmc](https://github.com/advisories/GHSA-q78c-gwqw-jcmc) (CVE-2023-3955) | HIGH | Kubernetes privilege escalation vulnerability | introduced 1.26.0, fixed 1.26.8 | 1.26.8 | 2023-10-31 |
| [GHSA-q78c-gwqw-jcmc](https://github.com/advisories/GHSA-q78c-gwqw-jcmc) (CVE-2023-3955) | HIGH | Kubernetes privilege escalation vulnerability | introduced 1.25.0, fixed 1.25.13 | 1.25.13 | 2023-10-31 |
| [GHSA-q78c-gwqw-jcmc](https://github.com/advisories/GHSA-q78c-gwqw-jcmc) (CVE-2023-3955) | HIGH | Kubernetes privilege escalation vulnerability | introduced 0, fixed 1.24.17 | 1.24.17 | 2023-10-31 |
| [GHSA-35c7-w35f-xwgh](https://github.com/advisories/GHSA-35c7-w35f-xwgh) (CVE-2021-25736) | MODERATE | Kube-proxy may unintentionally forward traffic | introduced 0, fixed 1.21.0 | 1.21.0 | 2023-10-30 |
| [GHSA-cgcv-5272-97pr](https://github.com/advisories/GHSA-cgcv-5272-97pr) (CVE-2023-2728) | MODERATE | Kubernetes mountable secrets policy bypass | introduced 1.27.0, fixed 1.27.3 | 1.27.3 | 2023-07-03 |
| [GHSA-cgcv-5272-97pr](https://github.com/advisories/GHSA-cgcv-5272-97pr) (CVE-2023-2728) | MODERATE | Kubernetes mountable secrets policy bypass | introduced 1.26.0, fixed 1.26.6 | 1.26.6 | 2023-07-03 |
| [GHSA-cgcv-5272-97pr](https://github.com/advisories/GHSA-cgcv-5272-97pr) (CVE-2023-2728) | MODERATE | Kubernetes mountable secrets policy bypass | introduced 1.25.0, fixed 1.25.11 | 1.25.11 | 2023-07-03 |
| [GHSA-cgcv-5272-97pr](https://github.com/advisories/GHSA-cgcv-5272-97pr) (CVE-2023-2728) | MODERATE | Kubernetes mountable secrets policy bypass | introduced 0, fixed 1.24.15 | 1.24.15 | 2023-07-03 |
| [GHSA-qc2g-gmh6-95p4](https://github.com/advisories/GHSA-qc2g-gmh6-95p4) (CVE-2023-2727) | MODERATE | kube-apiserver vulnerable to policy bypass | introduced 1.27.0, fixed 1.27.3 | 1.27.3 | 2023-07-03 |
| [GHSA-qc2g-gmh6-95p4](https://github.com/advisories/GHSA-qc2g-gmh6-95p4) (CVE-2023-2727) | MODERATE | kube-apiserver vulnerable to policy bypass | introduced 1.26.0, fixed 1.26.6 | 1.26.6 | 2023-07-03 |
| [GHSA-qc2g-gmh6-95p4](https://github.com/advisories/GHSA-qc2g-gmh6-95p4) (CVE-2023-2727) | MODERATE | kube-apiserver vulnerable to policy bypass | introduced 1.25.0, fixed 1.25.11 | 1.25.11 | 2023-07-03 |
| [GHSA-qc2g-gmh6-95p4](https://github.com/advisories/GHSA-qc2g-gmh6-95p4) (CVE-2023-2727) | MODERATE | kube-apiserver vulnerable to policy bypass | introduced 0, fixed 1.24.15 | 1.24.15 | 2023-07-03 |
| [GHSA-xc8m-28vv-4pjc](https://github.com/advisories/GHSA-xc8m-28vv-4pjc) (CVE-2023-2431) | MODERATE | Kubelet vulnerable to bypass of seccomp profile enforcement | introduced 0, fixed 1.24.14 | 1.24.14 | 2023-06-16 |
| [GHSA-xc8m-28vv-4pjc](https://github.com/advisories/GHSA-xc8m-28vv-4pjc) (CVE-2023-2431) | MODERATE | Kubelet vulnerable to bypass of seccomp profile enforcement | introduced 1.25.0, fixed 1.25.10 | 1.25.10 | 2023-06-16 |
| [GHSA-xc8m-28vv-4pjc](https://github.com/advisories/GHSA-xc8m-28vv-4pjc) (CVE-2023-2431) | MODERATE | Kubelet vulnerable to bypass of seccomp profile enforcement | introduced 1.26.0, fixed 1.26.5 | 1.26.5 | 2023-06-16 |
| [GHSA-xc8m-28vv-4pjc](https://github.com/advisories/GHSA-xc8m-28vv-4pjc) (CVE-2023-2431) | MODERATE | Kubelet vulnerable to bypass of seccomp profile enforcement | introduced 1.27.0, fixed 1.27.2 | 1.27.2 | 2023-06-16 |
| [GHSA-8cfg-vx93-jvxw](https://github.com/advisories/GHSA-8cfg-vx93-jvxw) (CVE-2020-8565) | MODERATE | Kubernetes client-go vulnerable to Sensitive Information Leak via Log File | introduced 0, fixed 1.20.0-alpha.2 | 1.20.0-alpha.2 | 2023-02-06 |
| [GHSA-8mjg-8c8g-6h85](https://github.com/advisories/GHSA-8mjg-8c8g-6h85) (CVE-2020-8564) | MODERATE | Kubernetes Sensitive Information leak via Log File | introduced 0, fixed 1.20.0-alpha.1 | 1.20.0-alpha.1 | 2023-02-06 |
| [GHSA-jmrx-5g74-6v2f](https://github.com/advisories/GHSA-jmrx-5g74-6v2f) (CVE-2019-11250) | MODERATE | Kubernetes client-go library logs may disclose credentials to unauthorized users | introduced 0, fixed 1.16.0-beta.1 | 1.16.0-beta.1 | 2022-05-24 |
| [GHSA-gc2p-g4fg-29vh](https://github.com/advisories/GHSA-gc2p-g4fg-29vh) (CVE-2019-11243) | HIGH | Kubernetes did not effectively clear service account credentials | introduced 1.12.0, fixed 1.12.5 | 1.12.5 | 2022-05-24 |
| [GHSA-gc2p-g4fg-29vh](https://github.com/advisories/GHSA-gc2p-g4fg-29vh) (CVE-2019-11243) | HIGH | Kubernetes did not effectively clear service account credentials | introduced 1.13.0, fixed 1.13.1 | 1.13.1 | 2022-05-24 |
| [GHSA-mm7g-f2gg-cw8g](https://github.com/advisories/GHSA-mm7g-f2gg-cw8g) (CVE-2017-1002102) | MODERATE | Kubernetes arbitrary file overwrite | introduced 1.3.0, fixed 1.7.14 | 1.7.14 | 2022-05-13 |
| [GHSA-mm7g-f2gg-cw8g](https://github.com/advisories/GHSA-mm7g-f2gg-cw8g) (CVE-2017-1002102) | MODERATE | Kubernetes arbitrary file overwrite | introduced 1.8.0, fixed 1.8.9 | 1.8.9 | 2022-05-13 |
| [GHSA-mm7g-f2gg-cw8g](https://github.com/advisories/GHSA-mm7g-f2gg-cw8g) (CVE-2017-1002102) | MODERATE | Kubernetes arbitrary file overwrite | introduced 1.9.0, fixed 1.9.4 | 1.9.4 | 2022-05-13 |
| [GHSA-2jq6-ffph-p4h8](https://github.com/advisories/GHSA-2jq6-ffph-p4h8) (CVE-2018-1002100) | MODERATE | Kubernetes arbitrary file overwrite | introduced 1.5.0-alpha.0, fixed 1.9.6 | 1.9.6 | 2022-05-13 |
| [GHSA-q4rr-64r9-fwgf](https://github.com/advisories/GHSA-q4rr-64r9-fwgf) (CVE-2019-1002100) | MODERATE | Kubernetes DoS Vulnerability | introduced 1.0.0, last_affected 1.10.14 |  | 2022-05-13 |
| [GHSA-q4rr-64r9-fwgf](https://github.com/advisories/GHSA-q4rr-64r9-fwgf) (CVE-2019-1002100) | MODERATE | Kubernetes DoS Vulnerability | introduced 1.11.0, fixed 1.11.8 | 1.11.8 | 2022-05-13 |
| [GHSA-q4rr-64r9-fwgf](https://github.com/advisories/GHSA-q4rr-64r9-fwgf) (CVE-2019-1002100) | MODERATE | Kubernetes DoS Vulnerability | introduced 1.12.0, fixed 1.12.6 | 1.12.6 | 2022-05-13 |
| [GHSA-q4rr-64r9-fwgf](https://github.com/advisories/GHSA-q4rr-64r9-fwgf) (CVE-2019-1002100) | MODERATE | Kubernetes DoS Vulnerability | introduced 1.13.0, fixed 1.13.4 | 1.13.4 | 2022-05-13 |
| [GHSA-2h9c-34v6-3qmr](https://github.com/advisories/GHSA-2h9c-34v6-3qmr) (CVE-2015-7561) | LOW | Kubernetes in OpenShift3 Access Control Misconfiguration | introduced 0, fixed 1.2.0-alpha.6 | 1.2.0-alpha.6 | 2022-05-13 |
| [GHSA-34jx-wx69-9x8v](https://github.com/advisories/GHSA-34jx-wx69-9x8v) (CVE-2019-1002101) | MODERATE | Symlink Attack in kubectl cp | introduced 0, fixed 1.11.9 | 1.11.9 | 2022-02-15 |
| [GHSA-34jx-wx69-9x8v](https://github.com/advisories/GHSA-34jx-wx69-9x8v) (CVE-2019-1002101) | MODERATE | Symlink Attack in kubectl cp | introduced 1.12.0, fixed 1.12.7 | 1.12.7 | 2022-02-15 |
| [GHSA-34jx-wx69-9x8v](https://github.com/advisories/GHSA-34jx-wx69-9x8v) (CVE-2019-1002101) | MODERATE | Symlink Attack in kubectl cp | introduced 1.13.0, fixed 1.13.5 | 1.13.5 | 2022-02-15 |
| [GHSA-jp32-vmm6-3vf5](https://github.com/advisories/GHSA-jp32-vmm6-3vf5) (CVE-2015-5305) | MODERATE | Directory Traversal in Kubernetes | introduced 0, fixed 1.1.1 | 1.1.1 | 2022-02-15 |
| [GHSA-qhm4-jxv7-j9pq](https://github.com/advisories/GHSA-qhm4-jxv7-j9pq) (CVE-2020-8551) | MODERATE | Allocation of Resources Without Limits or Throttling and Uncontrolled Memory Allocation in Kubernetes | introduced 1.15.0, fixed 1.15.10 | 1.15.10 | 2022-02-15 |
| [GHSA-qhm4-jxv7-j9pq](https://github.com/advisories/GHSA-qhm4-jxv7-j9pq) (CVE-2020-8551) | MODERATE | Allocation of Resources Without Limits or Throttling and Uncontrolled Memory Allocation in Kubernetes | introduced 1.16.0, fixed 1.16.6 | 1.16.6 | 2022-02-15 |
| [GHSA-qhm4-jxv7-j9pq](https://github.com/advisories/GHSA-qhm4-jxv7-j9pq) (CVE-2020-8551) | MODERATE | Allocation of Resources Without Limits or Throttling and Uncontrolled Memory Allocation in Kubernetes | introduced 1.17.0, fixed 1.17.2 | 1.17.2 | 2022-02-15 |
| [GHSA-wqv3-8cm6-h6wg](https://github.com/advisories/GHSA-wqv3-8cm6-h6wg) (CVE-2020-8558) | HIGH | Improper Authentication in Kubernetes | introduced 1.18.0, fixed 1.18.4 | 1.18.4 | 2022-02-15 |
| [GHSA-wqv3-8cm6-h6wg](https://github.com/advisories/GHSA-wqv3-8cm6-h6wg) (CVE-2020-8558) | HIGH | Improper Authentication in Kubernetes | introduced 1.17.0, fixed 1.17.7 | 1.17.7 | 2022-02-15 |
| [GHSA-wqv3-8cm6-h6wg](https://github.com/advisories/GHSA-wqv3-8cm6-h6wg) (CVE-2020-8558) | HIGH | Improper Authentication in Kubernetes | introduced 0, fixed 1.16.11 | 1.16.11 | 2022-02-15 |
| [GHSA-wqwf-x5cj-rg56](https://github.com/advisories/GHSA-wqwf-x5cj-rg56) (CVE-2018-1002101) | MODERATE | Kubernetes Arbitrary Command Injection | introduced 1.9.0, fixed 1.9.10 | 1.9.10 | 2022-02-15 |
| [GHSA-wqwf-x5cj-rg56](https://github.com/advisories/GHSA-wqwf-x5cj-rg56) (CVE-2018-1002101) | MODERATE | Kubernetes Arbitrary Command Injection | introduced 1.10.0, fixed 1.10.6 | 1.10.6 | 2022-02-15 |
| [GHSA-wqwf-x5cj-rg56](https://github.com/advisories/GHSA-wqwf-x5cj-rg56) (CVE-2018-1002101) | MODERATE | Kubernetes Arbitrary Command Injection | introduced 1.11.0, fixed 1.11.2 | 1.11.2 | 2022-02-15 |
| [GHSA-x6mj-w4jf-jmgw](https://github.com/advisories/GHSA-x6mj-w4jf-jmgw) (CVE-2020-8555) | MODERATE | Server Side Request Forgery (SSRF) in Kubernetes | introduced 1.18.0, fixed 1.18.1 | 1.18.1 | 2022-02-15 |
| [GHSA-x6mj-w4jf-jmgw](https://github.com/advisories/GHSA-x6mj-w4jf-jmgw) (CVE-2020-8555) | MODERATE | Server Side Request Forgery (SSRF) in Kubernetes | introduced 1.17.0, fixed 1.17.4 | 1.17.4 | 2022-02-15 |
| [GHSA-x6mj-w4jf-jmgw](https://github.com/advisories/GHSA-x6mj-w4jf-jmgw) (CVE-2020-8555) | MODERATE | Server Side Request Forgery (SSRF) in Kubernetes | introduced 1.16.0, fixed 1.16.9 | 1.16.9 | 2022-02-15 |
| [GHSA-x6mj-w4jf-jmgw](https://github.com/advisories/GHSA-x6mj-w4jf-jmgw) (CVE-2020-8555) | MODERATE | Server Side Request Forgery (SSRF) in Kubernetes | introduced 0, fixed 1.15.12 | 1.15.12 | 2022-02-15 |
| [GHSA-j9wf-vvm6-4r9w](https://github.com/advisories/GHSA-j9wf-vvm6-4r9w) (CVE-2020-8554) | MODERATE | Unverified Ownership in Kubernetes | introduced 0, last_affected 1.22.0 |  | 2022-02-08 |
| [GHSA-qh36-44jv-c8xj](https://github.com/advisories/GHSA-qh36-44jv-c8xj) (CVE-2020-8562) | LOW | Potential proxy IP restriction bypass in Kubernetes | introduced 1.21.0, last_affected 1.21.1 |  | 2022-02-02 |
| [GHSA-qh36-44jv-c8xj](https://github.com/advisories/GHSA-qh36-44jv-c8xj) (CVE-2020-8562) | LOW | Potential proxy IP restriction bypass in Kubernetes | introduced 1.20.0, last_affected 1.20.7 |  | 2022-02-02 |
| [GHSA-qh36-44jv-c8xj](https://github.com/advisories/GHSA-qh36-44jv-c8xj) (CVE-2020-8562) | LOW | Potential proxy IP restriction bypass in Kubernetes | introduced 1.19.0, last_affected 1.19.11 |  | 2022-02-02 |
| [GHSA-qh36-44jv-c8xj](https://github.com/advisories/GHSA-qh36-44jv-c8xj) (CVE-2020-8562) | LOW | Potential proxy IP restriction bypass in Kubernetes | introduced 0, last_affected 1.18.19 |  | 2022-02-02 |
| [GHSA-f9jg-8p32-2f55](https://github.com/advisories/GHSA-f9jg-8p32-2f55) (CVE-2021-25743) | LOW | kubectl ANSI escape characters not filtered | introduced 0, fixed 1.26.0-alpha.3 | 1.26.0-alpha.3 | 2022-01-08 |
| [GHSA-f5f7-6478-qm6p](https://github.com/advisories/GHSA-f5f7-6478-qm6p) (CVE-2021-25741) | HIGH | Files or Directories Accessible to External Parties in kubernetes | introduced 0, fixed 1.19.15 | 1.19.15 | 2021-11-01 |
| [GHSA-f5f7-6478-qm6p](https://github.com/advisories/GHSA-f5f7-6478-qm6p) (CVE-2021-25741) | HIGH | Files or Directories Accessible to External Parties in kubernetes | introduced 1.20.0, fixed 1.20.11 | 1.20.11 | 2021-11-01 |
| [GHSA-f5f7-6478-qm6p](https://github.com/advisories/GHSA-f5f7-6478-qm6p) (CVE-2021-25741) | HIGH | Files or Directories Accessible to External Parties in kubernetes | introduced 1.21.0, fixed 1.21.5 | 1.21.5 | 2021-11-01 |
| [GHSA-f5f7-6478-qm6p](https://github.com/advisories/GHSA-f5f7-6478-qm6p) (CVE-2021-25741) | HIGH | Files or Directories Accessible to External Parties in kubernetes | introduced 1.22.0, fixed 1.22.2 | 1.22.2 | 2021-11-01 |
| [GHSA-vw47-mr44-3jf9](https://github.com/advisories/GHSA-vw47-mr44-3jf9) (CVE-2021-25740) | LOW | Confused Deputy in Kubernetes | introduced 0, last_affected 1.22.2 |  | 2021-09-21 |
| [GHSA-74j8-88mm-7496](https://github.com/advisories/GHSA-74j8-88mm-7496) (CVE-2020-8561) | MODERATE | Confused Deputy in Kubernetes | introduced 0, last_affected 1.22.2 |  | 2021-09-21 |
| [GHSA-mfv7-gq43-w965](https://github.com/advisories/GHSA-mfv7-gq43-w965) (CVE-2021-25737) | MODERATE | Incomplete List of Disallowed Inputs in Kubernetes | introduced 1.16.0, fixed 1.18.19 | 1.18.19 | 2021-09-07 |
| [GHSA-mfv7-gq43-w965](https://github.com/advisories/GHSA-mfv7-gq43-w965) (CVE-2021-25737) | MODERATE | Incomplete List of Disallowed Inputs in Kubernetes | introduced 1.19.0, fixed 1.19.11 | 1.19.11 | 2021-09-07 |
| [GHSA-mfv7-gq43-w965](https://github.com/advisories/GHSA-mfv7-gq43-w965) (CVE-2021-25737) | MODERATE | Incomplete List of Disallowed Inputs in Kubernetes | introduced 1.20.0, fixed 1.20.7 | 1.20.7 | 2021-09-07 |
| [GHSA-mfv7-gq43-w965](https://github.com/advisories/GHSA-mfv7-gq43-w965) (CVE-2021-25737) | MODERATE | Incomplete List of Disallowed Inputs in Kubernetes | introduced 1.21.0, fixed 1.21.1; versions 1.21.0 | 1.21.1 | 2021-09-07 |
| [GHSA-g42g-737j-qx6j](https://github.com/advisories/GHSA-g42g-737j-qx6j) (CVE-2021-25735) | MODERATE | Access Restriction Bypass in kube-apiserver | introduced 1.20.0, fixed 1.20.6 | 1.20.6 | 2021-05-28 |
| [GHSA-g42g-737j-qx6j](https://github.com/advisories/GHSA-g42g-737j-qx6j) (CVE-2021-25735) | MODERATE | Access Restriction Bypass in kube-apiserver | introduced 1.19.0, fixed 1.19.10 | 1.19.10 | 2021-05-28 |
| [GHSA-g42g-737j-qx6j](https://github.com/advisories/GHSA-g42g-737j-qx6j) (CVE-2021-25735) | MODERATE | Access Restriction Bypass in kube-apiserver | introduced 0, fixed 1.18.18 | 1.18.18 | 2021-05-28 |
| [GHSA-pmqp-h87c-mr78](https://github.com/advisories/GHSA-pmqp-h87c-mr78) (CVE-2019-11253) | HIGH | XML Entity Expansion and Improper Input Validation in Kubernetes API server | introduced 1.0.0, fixed 1.13.12 | 1.13.12 | 2021-05-18 |
| [GHSA-pmqp-h87c-mr78](https://github.com/advisories/GHSA-pmqp-h87c-mr78) (CVE-2019-11253) | HIGH | XML Entity Expansion and Improper Input Validation in Kubernetes API server | introduced 1.14.0, fixed 1.14.8 | 1.14.8 | 2021-05-18 |
| [GHSA-pmqp-h87c-mr78](https://github.com/advisories/GHSA-pmqp-h87c-mr78) (CVE-2019-11253) | HIGH | XML Entity Expansion and Improper Input Validation in Kubernetes API server | introduced 1.15.0, fixed 1.15.5 | 1.15.5 | 2021-05-18 |
| [GHSA-pmqp-h87c-mr78](https://github.com/advisories/GHSA-pmqp-h87c-mr78) (CVE-2019-11253) | HIGH | XML Entity Expansion and Improper Input Validation in Kubernetes API server | introduced 1.16.0, fixed 1.16.2 | 1.16.2 | 2021-05-18 |
| [GHSA-6qfg-8799-r575](https://github.com/advisories/GHSA-6qfg-8799-r575) (CVE-2019-11251) | MODERATE | Kubernetes kubectl cp Vulnerable to Symlink Attack | introduced 1.13.10, fixed 1.13.11 | 1.13.11 | 2021-05-18 |
| [GHSA-6qfg-8799-r575](https://github.com/advisories/GHSA-6qfg-8799-r575) (CVE-2019-11251) | MODERATE | Kubernetes kubectl cp Vulnerable to Symlink Attack | introduced 1.14.6, fixed 1.14.7 | 1.14.7 | 2021-05-18 |
| [GHSA-6qfg-8799-r575](https://github.com/advisories/GHSA-6qfg-8799-r575) (CVE-2019-11251) | MODERATE | Kubernetes kubectl cp Vulnerable to Symlink Attack | introduced 1.15.3, fixed 1.16.0 | 1.16.0 | 2021-05-18 |
| [GHSA-2jx2-76rc-2v7v](https://github.com/advisories/GHSA-2jx2-76rc-2v7v) (CVE-2017-1000056) | CRITICAL | Kubernetes Privilege Escalation | introduced 1.5.0, fixed 1.5.5 | 1.5.5 | 2021-05-12 |
