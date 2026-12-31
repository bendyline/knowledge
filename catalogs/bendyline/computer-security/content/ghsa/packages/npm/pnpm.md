---
id: "ghsa-package-npm-pnpm"
title: "pnpm"
aliases:
  - "npm/pnpm"
  - "pnpm (npm)"
  - "pkg:npm/pnpm"
ghsaPackage:
  ecosystem: "npm"
  name: "pnpm"
  advisories: 53
  critical: 2
  high: 30
  moderate: 21
  latest: "2026-12-22"
---

# pnpm

Security advisories reviewed by GitHub for the npm package pnpm: 53 advisories (2 critical, 30 high, 21 moderate), most recently published 2026-12-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=pnpm>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-jg5c-8mvg-5wph](../../2026/12/GHSA-jg5c-8mvg-5wph.md) (CVE-2026-145650) | CRITICAL | pnpm v12 global-virtual-store escape: dependency manifest version path traversal writes files outside the store | introduced 12.0.0, fixed 12.10.0 | 12.10.0 | 2026-12-22 |
| [GHSA-385w-h9pq-mg7q](../../2026/12/GHSA-385w-h9pq-mg7q.md) (withdrawn) | CRITICAL | Duplicate Advisory: pnpm v12 global-virtual-store escape: dependency manifest version path traversal writes files outside the store | introduced 12.0.0 |  | 2026-12-06 |
| [GHSA-c59q-g84q-2gj5](https://github.com/advisories/GHSA-c59q-g84q-2gj5) (CVE-2026-82392) | HIGH | pnpm: Virtual store linker path traversal via unvalidated depPath name in lockfileToDepGraph | introduced 0, fixed 10.34.5 | 10.34.5 | 2026-09-02 |
| [GHSA-c59q-g84q-2gj5](https://github.com/advisories/GHSA-c59q-g84q-2gj5) (CVE-2026-82392) | HIGH | pnpm: Virtual store linker path traversal via unvalidated depPath name in lockfileToDepGraph | introduced 11.0.0, fixed 11.11.0 | 11.11.0 | 2026-09-02 |
| [GHSA-vq4v-j7r6-jq4m](https://github.com/advisories/GHSA-vq4v-j7r6-jq4m) (CVE-2026-82393) | HIGH | pnpm: A tarball dependency's manifest \`name\` escapes node_modules → arbitrary file write/overwrite on install | introduced 0, fixed 10.34.5 | 10.34.5 | 2026-09-02 |
| [GHSA-vq4v-j7r6-jq4m](https://github.com/advisories/GHSA-vq4v-j7r6-jq4m) (CVE-2026-82393) | HIGH | pnpm: A tarball dependency's manifest \`name\` escapes node_modules → arbitrary file write/overwrite on install | introduced 11.0.0, fixed 11.11.0 | 11.11.0 | 2026-09-02 |
| [GHSA-vx52-2968-3vc6](https://github.com/advisories/GHSA-vx52-2968-3vc6) | HIGH | pnpm: Environment secrets exfiltrated via env-placeholder expansion in proxy settings read from an untrusted pnpm-workspace.yaml | introduced 11.0.0, fixed 11.11.0 | 11.11.0 | 2026-09-01 |
| [GHSA-vx52-2968-3vc6](https://github.com/advisories/GHSA-vx52-2968-3vc6) | HIGH | pnpm: Environment secrets exfiltrated via env-placeholder expansion in proxy settings read from an untrusted pnpm-workspace.yaml | introduced 10.7.0, fixed 10.34.5 | 10.34.5 | 2026-09-01 |
| [GHSA-2rx9-3g3h-c2jv](https://github.com/advisories/GHSA-2rx9-3g3h-c2jv) | HIGH | pnpm: pacquet trust-lockfile install can create dependency symlinks outside the project | introduced 12.0.0-alpha.0, fixed 12.0.0-alpha.5 | 12.0.0-alpha.5 | 2026-09-01 |
| [GHSA-qrv3-253h-g69c](https://github.com/advisories/GHSA-qrv3-253h-g69c) | HIGH | pnpm: Path traversal in configDependencies env lockfile allows symlink creation outside node_modules/.pnpm-config | introduced 0, fixed 10.34.4 | 10.34.4 | 2026-06-27 |
| [GHSA-qrv3-253h-g69c](https://github.com/advisories/GHSA-qrv3-253h-g69c) | HIGH | pnpm: Path traversal in configDependencies env lockfile allows symlink creation outside node_modules/.pnpm-config | introduced 11.0.0, fixed 11.8.0 | 11.8.0 | 2026-06-27 |
| [GHSA-72r4-9c5j-mj57](https://github.com/advisories/GHSA-72r4-9c5j-mj57) | HIGH | pnpm: \`patch-remove\` could delete project-selected files outside the patches directory | introduced 0, fixed 10.34.4 | 10.34.4 | 2026-06-27 |
| [GHSA-72r4-9c5j-mj57](https://github.com/advisories/GHSA-72r4-9c5j-mj57) | HIGH | pnpm: \`patch-remove\` could delete project-selected files outside the patches directory | introduced 11.0.0, fixed 11.7.0 | 11.7.0 | 2026-06-27 |
| [GHSA-fr4h-3cph-29xv](https://github.com/advisories/GHSA-fr4h-3cph-29xv) | HIGH | pnpm: Hoisted install imports lockfile alias outside node_modules | introduced 0, fixed 10.34.4 | 10.34.4 | 2026-06-27 |
| [GHSA-fr4h-3cph-29xv](https://github.com/advisories/GHSA-fr4h-3cph-29xv) | HIGH | pnpm: Hoisted install imports lockfile alias outside node_modules | introduced 11.0.0, fixed 11.7.0 | 11.7.0 | 2026-06-27 |
| [GHSA-v23m-ccfg-pq9h](https://github.com/advisories/GHSA-v23m-ccfg-pq9h) (CVE-2026-55700) | HIGH | pnpm: \`stage download\` writes outside its destination directory via manifest name/version traversal | introduced 11.3.0, fixed 11.5.3 | 11.5.3 | 2026-06-26 |
| [GHSA-4gxm-v5v7-fqc4](https://github.com/advisories/GHSA-4gxm-v5v7-fqc4) (CVE-2026-55699) | MODERATE | pnpm: Reserved bin name deletes PNPM_HOME during global remove | introduced 0, fixed 10.34.2 | 10.34.2 | 2026-06-26 |
| [GHSA-4gxm-v5v7-fqc4](https://github.com/advisories/GHSA-4gxm-v5v7-fqc4) (CVE-2026-55699) | MODERATE | pnpm: Reserved bin name deletes PNPM_HOME during global remove | introduced 11.0.0, fixed 11.5.3 | 11.5.3 | 2026-06-26 |
| [GHSA-w466-c33r-3gjp](https://github.com/advisories/GHSA-w466-c33r-3gjp) (CVE-2026-55698) | HIGH | pnpm: Project env lockfile can short-circuit package-manager resolution and execute lockfile-selected pnpm bytes | introduced 0, fixed 10.34.2 | 10.34.2 | 2026-06-26 |
| [GHSA-w466-c33r-3gjp](https://github.com/advisories/GHSA-w466-c33r-3gjp) (CVE-2026-55698) | HIGH | pnpm: Project env lockfile can short-circuit package-manager resolution and execute lockfile-selected pnpm bytes | introduced 11.0.0, fixed 11.5.3 | 11.5.3 | 2026-06-26 |
| [GHSA-gj8w-mvpf-x27x](https://github.com/advisories/GHSA-gj8w-mvpf-x27x) (CVE-2026-55697) | HIGH | pnpm: Repository-controlled configDependencies can select a pacquet native install engine | introduced 0, fixed 10.34.2 | 10.34.2 | 2026-06-26 |
| [GHSA-gj8w-mvpf-x27x](https://github.com/advisories/GHSA-gj8w-mvpf-x27x) (CVE-2026-55697) | HIGH | pnpm: Repository-controlled configDependencies can select a pacquet native install engine | introduced 11.0.0, fixed 11.5.3 | 11.5.3 | 2026-06-26 |
| [GHSA-5wx6-mg75-v57r](https://github.com/advisories/GHSA-5wx6-mg75-v57r) (CVE-2026-55487) | HIGH | pnpm: Manifest identity spoof satisfies allowBuilds and runs attacker lifecycle | introduced 0, fixed 10.34.2 | 10.34.2 | 2026-06-26 |
| [GHSA-5wx6-mg75-v57r](https://github.com/advisories/GHSA-5wx6-mg75-v57r) (CVE-2026-55487) | HIGH | pnpm: Manifest identity spoof satisfies allowBuilds and runs attacker lifecycle | introduced 11.0.0, fixed 11.5.3 | 11.5.3 | 2026-06-26 |
| [GHSA-3qhv-2rgh-x77r](https://github.com/advisories/GHSA-3qhv-2rgh-x77r) (CVE-2026-55180) | MODERATE | pnpm: Repository config can expand victim environment secrets into registry requests before scripts run | introduced 0, fixed 10.34.2 | 10.34.2 | 2026-06-26 |
| [GHSA-3qhv-2rgh-x77r](https://github.com/advisories/GHSA-3qhv-2rgh-x77r) (CVE-2026-55180) | MODERATE | pnpm: Repository config can expand victim environment secrets into registry requests before scripts run | introduced 11.0.0, fixed 11.5.3 | 11.5.3 | 2026-06-26 |
| [GHSA-rxhj-4m44-96r4](https://github.com/advisories/GHSA-rxhj-4m44-96r4) (CVE-2026-50015) | HIGH | pnpm Vulnerable to Arbitrary File Write/Delete via Malicious Patch File (Path Traversal) | introduced 0, fixed 10.34.0 | 10.34.0 | 2026-06-26 |
| [GHSA-rxhj-4m44-96r4](https://github.com/advisories/GHSA-rxhj-4m44-96r4) (CVE-2026-50015) | HIGH | pnpm Vulnerable to Arbitrary File Write/Delete via Malicious Patch File (Path Traversal) | introduced 11.0.0, fixed 11.4.0 | 11.4.0 | 2026-06-26 |
| [GHSA-cjhr-43r9-cfmw](https://github.com/advisories/GHSA-cjhr-43r9-cfmw) (CVE-2026-50017) | MODERATE | pnpm binds unscoped user-level npm auth credentials to a repository-selected registry | introduced 0, fixed 10.34.0 | 10.34.0 | 2026-06-26 |
| [GHSA-cjhr-43r9-cfmw](https://github.com/advisories/GHSA-cjhr-43r9-cfmw) (CVE-2026-50017) | MODERATE | pnpm binds unscoped user-level npm auth credentials to a repository-selected registry | introduced 11.0.0, fixed 11.4.0 | 11.4.0 | 2026-06-26 |
| [GHSA-hwx4-2j3j-g496](https://github.com/advisories/GHSA-hwx4-2j3j-g496) (CVE-2026-50016) | HIGH | pnpm: Transitive dependency alias path traversal allows project path override via symlink replacement | introduced 0, fixed 10.34.0 | 10.34.0 | 2026-06-26 |
| [GHSA-hwx4-2j3j-g496](https://github.com/advisories/GHSA-hwx4-2j3j-g496) (CVE-2026-50016) | HIGH | pnpm: Transitive dependency alias path traversal allows project path override via symlink replacement | introduced 11.0.0, fixed 11.4.0 | 11.4.0 | 2026-06-26 |
| [GHSA-p4xf-rf54-rj3x](https://github.com/advisories/GHSA-p4xf-rf54-rj3x) (CVE-2026-50014) | MODERATE | pnpm: Git Fetch Argument Injection via Lockfile resolution.commit | introduced 0, fixed 10.34.0 | 10.34.0 | 2026-06-26 |
| [GHSA-p4xf-rf54-rj3x](https://github.com/advisories/GHSA-p4xf-rf54-rj3x) (CVE-2026-50014) | MODERATE | pnpm: Git Fetch Argument Injection via Lockfile resolution.commit | introduced 11.0.0, fixed 11.4.0 | 11.4.0 | 2026-06-26 |
| [GHSA-q6j5-fjx5-2mc3](https://github.com/advisories/GHSA-q6j5-fjx5-2mc3) (CVE-2026-50021) | MODERATE | pnpm Has an Integrity Check Bypass via Missing Lockfile Integrity Field | introduced 11.0.0, fixed 11.4.0 | 11.4.0 | 2026-06-26 |
| [GHSA-q6j5-fjx5-2mc3](https://github.com/advisories/GHSA-q6j5-fjx5-2mc3) (CVE-2026-50021) | MODERATE | pnpm Has an Integrity Check Bypass via Missing Lockfile Integrity Field | introduced 0, fixed 10.34.1 | 10.34.1 | 2026-06-26 |
| [GHSA-54hh-g5mx-jqcp](https://github.com/advisories/GHSA-54hh-g5mx-jqcp) (CVE-2026-50573) | MODERATE | pnpm: Unsafe default behavior breaks integrity check | introduced 0, fixed 10.34.0 | 10.34.0 | 2026-06-26 |
| [GHSA-54hh-g5mx-jqcp](https://github.com/advisories/GHSA-54hh-g5mx-jqcp) (CVE-2026-50573) | MODERATE | pnpm: Unsafe default behavior breaks integrity check | introduced 11.0.0, fixed 11.4.0 | 11.4.0 | 2026-06-26 |
| [GHSA-hg3w-7f8c-63hp](https://github.com/advisories/GHSA-hg3w-7f8c-63hp) (CVE-2026-48995) | MODERATE | pnpm: Tarball hash of GitHub git dependencies is not stored in lockfile | introduced 0, fixed 10.33.4 | 10.33.4 | 2026-06-26 |
| [GHSA-hg3w-7f8c-63hp](https://github.com/advisories/GHSA-hg3w-7f8c-63hp) (CVE-2026-48995) | MODERATE | pnpm: Tarball hash of GitHub git dependencies is not stored in lockfile | introduced 11.0.0, fixed 11.0.7 | 11.0.7 | 2026-06-26 |
| [GHSA-v253-rj99-jwpq](https://github.com/advisories/GHSA-v253-rj99-jwpq) (CVE-2026-24131) | MODERATE | pnpm has Path Traversal via arbitrary file permission modification | introduced 0, fixed 10.28.2 | 10.28.2 | 2026-01-26 |
| [GHSA-6pfh-p556-v868](https://github.com/advisories/GHSA-6pfh-p556-v868) (CVE-2026-23888) | MODERATE | pnpm: Binary ZIP extraction allows arbitrary file write via path traversal (Zip Slip) | introduced 0, fixed 10.28.1 | 10.28.1 | 2026-01-26 |
| [GHSA-6x96-7vc8-cm3p](https://github.com/advisories/GHSA-6x96-7vc8-cm3p) (CVE-2026-23889) | MODERATE | pnpm has Windows-specific tarball Path Traversal | introduced 0, fixed 10.28.1 | 10.28.1 | 2026-01-26 |
| [GHSA-xpqm-wm3m-f34h](https://github.com/advisories/GHSA-xpqm-wm3m-f34h) (CVE-2026-23890) | MODERATE | pnpm scoped bin name Path Traversal allows arbitrary file creation outside node_modules/.bin | introduced 0, fixed 10.28.1 | 10.28.1 | 2026-01-26 |
| [GHSA-m733-5w8f-5ggw](https://github.com/advisories/GHSA-m733-5w8f-5ggw) (CVE-2026-24056) | MODERATE | pnpm has symlink traversal in file:/git dependencies | introduced 0, fixed 10.28.2 | 10.28.2 | 2026-01-26 |
| [GHSA-379q-355j-w6rj](https://github.com/advisories/GHSA-379q-355j-w6rj) (CVE-2025-69264) | HIGH | pnpm v10+ Bypass "Dependency lifecycle scripts execution disabled by default" | introduced 10.0.0, fixed 10.26.0 | 10.26.0 | 2026-01-07 |
| [GHSA-7vhp-vf5g-r2fw](https://github.com/advisories/GHSA-7vhp-vf5g-r2fw) (CVE-2025-69263) | HIGH | pnpm Has Lockfile Integrity Bypass that Allows Remote Dynamic Dependencies | introduced 0, fixed 10.26.0 | 10.26.0 | 2026-01-07 |
| [GHSA-2phv-j68v-wwqx](https://github.com/advisories/GHSA-2phv-j68v-wwqx) (CVE-2025-69262) | HIGH | pnpm vulnerable to Command Injection via environment variable substitution | introduced 6.25.0, fixed 10.27.0 | 10.27.0 | 2026-01-07 |
| [GHSA-8cc4-rfj6-fhg4](https://github.com/advisories/GHSA-8cc4-rfj6-fhg4) (CVE-2024-47829) | MODERATE | pnpm uses the md5 path shortening function causes packet paths to coincide, which causes indirect packet overwriting | introduced 0, fixed 10.0.0 | 10.0.0 | 2025-04-23 |
| [GHSA-vm32-9rqf-rh3r](https://github.com/advisories/GHSA-vm32-9rqf-rh3r) (CVE-2024-53866) | MODERATE | pnpm no-script global cache poisoning via overrides / \`ignore-scripts\` evasion | introduced 0, fixed 9.15.0 | 9.15.0 | 2024-12-10 |
| [GHSA-5r98-f33j-g8h7](https://github.com/advisories/GHSA-5r98-f33j-g8h7) (CVE-2023-37478) | HIGH | pnpm incorrectly parses tar archives relative to specification | introduced 0, fixed 7.33.4 | 7.33.4 | 2023-08-01 |
| [GHSA-5r98-f33j-g8h7](https://github.com/advisories/GHSA-5r98-f33j-g8h7) (CVE-2023-37478) | HIGH | pnpm incorrectly parses tar archives relative to specification | introduced 8.0.0, fixed 8.6.8 | 8.6.8 | 2023-08-01 |
| [GHSA-9m87-6fj3-c5xh](https://github.com/advisories/GHSA-9m87-6fj3-c5xh) (CVE-2022-26183) | HIGH | Untrusted Search Path in PNPM | introduced 0, fixed 6.15.1 | 6.15.1 | 2022-03-23 |
