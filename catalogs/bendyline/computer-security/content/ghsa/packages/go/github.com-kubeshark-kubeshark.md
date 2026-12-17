---
id: "ghsa-package-go-github.com-kubeshark-kubeshark"
title: "github.com/kubeshark/kubeshark"
aliases:
  - "Go/github.com/kubeshark/kubeshark"
  - "github.com/kubeshark/kubeshark (Go)"
  - "pkg:golang/github.com/kubeshark/kubeshark"
  - "kubeshark"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/kubeshark/kubeshark"
  advisories: 2
  moderate: 1
  high: 1
  latest: "2026-11-16"
---

# github.com/kubeshark/kubeshark

Security advisories reviewed by GitHub for the Go package github.com/kubeshark/kubeshark: 2 advisories (1 high, 1 moderate), most recently published 2026-11-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fkubeshark%2Fkubeshark>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gj7r-p794-hhq5](https://github.com/advisories/GHSA-gj7r-p794-hhq5) (CVE-2026-129235) | MODERATE | Kubeshark: MCP \`download_file\` writes fetched bytes to an unvalidated destination path | introduced 0.0.2-0.20260304171723-eb7dc42b6ea0, fixed 0.0.2-0.20260812200004-a76a1920dc75 | 0.0.2-0.20260812200004-a76a1920dc75 | 2026-11-16 |
| [GHSA-8vf2-hxg5-crqh](../../2026/11/GHSA-8vf2-hxg5-crqh.md) (CVE-2026-129236) | HIGH | Kubeshark: MCP \`start_kubeshark\` argument injection via \`pod_regex\` → image redirect → cluster takeover | introduced 0.0.2-0.20260206182249-0bbbb473ea3f, fixed 0.0.2-0.20260812200004-a76a1920dc75 | 0.0.2-0.20260812200004-a76a1920dc75 | 2026-11-16 |
