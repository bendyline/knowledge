---
id: "ghsa-package-go-github.com-containerd-containerd"
title: "github.com/containerd/containerd"
aliases:
  - "Go/github.com/containerd/containerd"
  - "github.com/containerd/containerd (Go)"
  - "pkg:golang/github.com/containerd/containerd"
  - "containerd"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/containerd/containerd"
  advisories: 37
  moderate: 26
  high: 7
  low: 4
  latest: "2026-10-15"
---

# github.com/containerd/containerd

Security advisories reviewed by GitHub for the Go package github.com/containerd/containerd: 37 advisories (7 high, 26 moderate, 4 low), most recently published 2026-10-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcontainerd%2Fcontainerd>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rp3h-jf77-q9p4](https://github.com/advisories/GHSA-rp3h-jf77-q9p4) (CVE-2026-95838) | MODERATE | containerd: Unpack DoS via repeated opaque whiteouts | introduced 0, fixed 1.7.35 | 1.7.35 | 2026-10-15 |
| [GHSA-pg57-6jwg-q645](https://github.com/advisories/GHSA-pg57-6jwg-q645) (CVE-2026-53493) | MODERATE | Containerd has image-pull DoS via crafted OCI index graph amplification | introduced 0, fixed 1.7.36 | 1.7.36 | 2026-09-25 |
| [GHSA-7jxh-36q5-gcqv](https://github.com/advisories/GHSA-7jxh-36q5-gcqv) (CVE-2026-53495) | MODERATE | containerd: CRI ExecSync Goroutine Leak Leads to Node-Level Denial of Service | introduced 0, fixed 1.7.35 | 1.7.35 | 2026-09-09 |
| [GHSA-xhf5-7wjv-pqxp](https://github.com/advisories/GHSA-xhf5-7wjv-pqxp) (CVE-2026-53488) | HIGH | containerd CRI — image-config \`LABEL\` flows to restart-monitor \`binary://\` logger: host-root command execution from an image pull | introduced 1.7.0, fixed 1.7.33 | 1.7.33 | 2026-06-19 |
| [GHSA-jpcc-p29g-p8mq](https://github.com/advisories/GHSA-jpcc-p29g-p8mq) (CVE-2026-47262) | MODERATE | containerd image-triggered runtime DoS via unbounded group parsing | introduced 1.7.0, fixed 1.7.33 | 1.7.33 | 2026-06-19 |
| [GHSA-fqw6-gf59-qr4w](https://github.com/advisories/GHSA-fqw6-gf59-qr4w) (CVE-2026-46680) | HIGH | containerd user ID handling bypass allows runAsNonRoot evasion | introduced 1.7.27, fixed 1.7.32 | 1.7.32 | 2026-05-21 |
| [GHSA-m6hq-p25p-ffr2](https://github.com/advisories/GHSA-m6hq-p25p-ffr2) (CVE-2025-64329) | MODERATE | containerd CRI server: Host memory exhaustion through Attach goroutine leak | introduced 0, fixed 1.7.29 | 1.7.29 | 2025-11-06 |
| [GHSA-pwhc-rpq9-4c8w](https://github.com/advisories/GHSA-pwhc-rpq9-4c8w) (CVE-2024-25621) | HIGH | containerd affected by a local privilege escalation via wide permissions on CRI directory | introduced 0, fixed 1.7.29 | 1.7.29 | 2025-11-06 |
| [GHSA-265r-hfxg-fhmg](https://github.com/advisories/GHSA-265r-hfxg-fhmg) (CVE-2024-40635) | MODERATE | containerd has an integer overflow in User ID handling | introduced 1.7.0-beta.0, fixed 1.7.27 | 1.7.27 | 2025-03-17 |
| [GHSA-265r-hfxg-fhmg](https://github.com/advisories/GHSA-265r-hfxg-fhmg) (CVE-2024-40635) | MODERATE | containerd has an integer overflow in User ID handling | introduced 0, fixed 1.6.38 | 1.6.38 | 2025-03-17 |
| [GHSA-c9cp-9c75-9v8c](https://github.com/advisories/GHSA-c9cp-9c75-9v8c) | LOW | containerd started with non-empty inheritable Linux process capabilities | introduced 0, fixed 1.5.11 | 1.5.11 | 2024-05-14 |
| [GHSA-c9cp-9c75-9v8c](https://github.com/advisories/GHSA-c9cp-9c75-9v8c) | LOW | containerd started with non-empty inheritable Linux process capabilities | introduced 1.6.0, fixed 1.6.2 | 1.6.2 | 2024-05-14 |
| [GHSA-6g2q-w5j3-fwh4](https://github.com/advisories/GHSA-6g2q-w5j3-fwh4) (CVE-2021-21334) | MODERATE | containerd environment variable leak | introduced 1.4.0, fixed 1.4.4 | 1.4.4 | 2024-01-31 |
| [GHSA-6g2q-w5j3-fwh4](https://github.com/advisories/GHSA-6g2q-w5j3-fwh4) (CVE-2021-21334) | MODERATE | containerd environment variable leak | introduced 0, fixed 1.3.10 | 1.3.10 | 2024-01-31 |
| [GHSA-7ww5-4wqc-m92c](https://github.com/advisories/GHSA-7ww5-4wqc-m92c) | MODERATE | containerd allows RAPL to be accessible to a container | introduced 0, fixed 1.6.26 | 1.6.26 | 2023-12-19 |
| [GHSA-7ww5-4wqc-m92c](https://github.com/advisories/GHSA-7ww5-4wqc-m92c) | MODERATE | containerd allows RAPL to be accessible to a container | introduced 1.7.0, fixed 1.7.11 | 1.7.11 | 2023-12-19 |
| [GHSA-259w-8hf6-59c2](https://github.com/advisories/GHSA-259w-8hf6-59c2) (CVE-2023-25153) | MODERATE | OCI image importer memory exhaustion in github.com/containerd/containerd | introduced 0, fixed 1.5.18 | 1.5.18 | 2023-02-16 |
| [GHSA-259w-8hf6-59c2](https://github.com/advisories/GHSA-259w-8hf6-59c2) (CVE-2023-25153) | MODERATE | OCI image importer memory exhaustion in github.com/containerd/containerd | introduced 1.6.0, fixed 1.6.18 | 1.6.18 | 2023-02-16 |
| [GHSA-hmfx-3pcx-653p](https://github.com/advisories/GHSA-hmfx-3pcx-653p) (CVE-2023-25173) | MODERATE | Supplementary groups are not set up properly in github.com/containerd/containerd | introduced 0, fixed 1.5.18 | 1.5.18 | 2023-02-16 |
| [GHSA-hmfx-3pcx-653p](https://github.com/advisories/GHSA-hmfx-3pcx-653p) (CVE-2023-25173) | MODERATE | Supplementary groups are not set up properly in github.com/containerd/containerd | introduced 1.6.0, fixed 1.6.18 | 1.6.18 | 2023-02-16 |
| [GHSA-2qjp-425j-52j9](https://github.com/advisories/GHSA-2qjp-425j-52j9) (CVE-2022-23471) | MODERATE | containerd CRI stream server vulnerable to host memory exhaustion via terminal | introduced 0, fixed 1.5.16 | 1.5.16 | 2022-12-07 |
| [GHSA-2qjp-425j-52j9](https://github.com/advisories/GHSA-2qjp-425j-52j9) (CVE-2022-23471) | MODERATE | containerd CRI stream server vulnerable to host memory exhaustion via terminal | introduced 1.6.0, fixed 1.6.12 | 1.6.12 | 2022-12-07 |
| [GHSA-5ffw-gxpp-mxpf](https://github.com/advisories/GHSA-5ffw-gxpp-mxpf) (CVE-2022-31030) | MODERATE | containerd CRI plugin: Host memory exhaustion through ExecSync | introduced 0, fixed 1.5.13 | 1.5.13 | 2022-06-06 |
| [GHSA-5ffw-gxpp-mxpf](https://github.com/advisories/GHSA-5ffw-gxpp-mxpf) (CVE-2022-31030) | MODERATE | containerd CRI plugin: Host memory exhaustion through ExecSync | introduced 1.6.0, fixed 1.6.6 | 1.6.6 | 2022-06-06 |
| [GHSA-crp2-qrr5-8pq7](https://github.com/advisories/GHSA-crp2-qrr5-8pq7) (CVE-2022-23648) | HIGH | containerd CRI plugin: Insecure handling of image volumes | introduced 0, fixed 1.4.13 | 1.4.13 | 2022-03-02 |
| [GHSA-crp2-qrr5-8pq7](https://github.com/advisories/GHSA-crp2-qrr5-8pq7) (CVE-2022-23648) | HIGH | containerd CRI plugin: Insecure handling of image volumes | introduced 1.5.0, fixed 1.5.10 | 1.5.10 | 2022-03-02 |
| [GHSA-crp2-qrr5-8pq7](https://github.com/advisories/GHSA-crp2-qrr5-8pq7) (CVE-2022-23648) | HIGH | containerd CRI plugin: Insecure handling of image volumes | introduced 1.6.0, fixed 1.6.1 | 1.6.1 | 2022-03-02 |
| [GHSA-742w-89gc-8m9c](https://github.com/advisories/GHSA-742w-89gc-8m9c) (CVE-2020-15157) | MODERATE | containerd v1.2.x can be coerced into leaking credentials during image pull | introduced 0, fixed 1.2.14 | 1.2.14 | 2022-02-11 |
| [GHSA-mvff-h3cj-wj9c](https://github.com/advisories/GHSA-mvff-h3cj-wj9c) (CVE-2021-43816) | HIGH | Unprivileged pod using \`hostPath\` can side-step active LSM when it is SELinux | introduced 1.5.0, fixed 1.5.9 | 1.5.9 | 2022-01-06 |
| [GHSA-5j5w-g665-5m35](https://github.com/advisories/GHSA-5j5w-g665-5m35) | LOW | Ambiguous OCI manifest parsing | introduced 0, fixed 1.4.12 | 1.4.12 | 2021-11-18 |
| [GHSA-5j5w-g665-5m35](https://github.com/advisories/GHSA-5j5w-g665-5m35) | LOW | Ambiguous OCI manifest parsing | introduced 1.5.0, fixed 1.5.8 | 1.5.8 | 2021-11-18 |
| [GHSA-c2h3-6mxw-7mvq](https://github.com/advisories/GHSA-c2h3-6mxw-7mvq) (CVE-2021-41103) | MODERATE | Insufficiently restricted permissions on plugin directories | introduced 0, fixed 1.4.11 | 1.4.11 | 2021-10-04 |
| [GHSA-c2h3-6mxw-7mvq](https://github.com/advisories/GHSA-c2h3-6mxw-7mvq) (CVE-2021-41103) | MODERATE | Insufficiently restricted permissions on plugin directories | introduced 1.5.0, fixed 1.5.7 | 1.5.7 | 2021-10-04 |
| [GHSA-c72p-9xmj-rx3w](https://github.com/advisories/GHSA-c72p-9xmj-rx3w) (CVE-2021-32760) | MODERATE | Archive package allows chmod of file outside of unpack target directory | introduced 0, fixed 1.4.8 | 1.4.8 | 2021-07-26 |
| [GHSA-c72p-9xmj-rx3w](https://github.com/advisories/GHSA-c72p-9xmj-rx3w) (CVE-2021-32760) | MODERATE | Archive package allows chmod of file outside of unpack target directory | introduced 1.5.0, fixed 1.5.4 | 1.5.4 | 2021-07-26 |
| [GHSA-36xw-fx78-c5r4](https://github.com/advisories/GHSA-36xw-fx78-c5r4) (CVE-2020-15257) | MODERATE | containerd-shim API Exposed to Host Network Containers | introduced 0, fixed 1.3.9 | 1.3.9 | 2021-05-24 |
| [GHSA-36xw-fx78-c5r4](https://github.com/advisories/GHSA-36xw-fx78-c5r4) (CVE-2020-15257) | MODERATE | containerd-shim API Exposed to Host Network Containers | introduced 1.4.0, fixed 1.4.3 | 1.4.3 | 2021-05-24 |
