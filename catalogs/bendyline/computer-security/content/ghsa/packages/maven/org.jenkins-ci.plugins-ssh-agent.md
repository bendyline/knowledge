---
id: "ghsa-package-maven-org.jenkins-ci.plugins-ssh-agent"
title: "org.jenkins-ci.plugins:ssh-agent"
aliases:
  - "Maven/org.jenkins-ci.plugins:ssh-agent"
  - "org.jenkins-ci.plugins:ssh-agent (Maven)"
  - "pkg:maven/org.jenkins-ci.plugins/ssh-agent"
  - "ssh-agent"
ghsaPackage:
  ecosystem: "Maven"
  name: "org.jenkins-ci.plugins:ssh-agent"
  advisories: 3
  low: 1
  moderate: 2
  latest: "2022-05-13"
---

# org.jenkins-ci.plugins\:ssh-agent

Security advisories reviewed by GitHub for the Maven package org.jenkins-ci.plugins\:ssh-agent: 3 advisories (2 moderate, 1 low), most recently published 2022-05-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=org.jenkins-ci.plugins%3Assh-agent>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-wwgx-94v6-fc2p](https://github.com/advisories/GHSA-wwgx-94v6-fc2p) (CVE-2018-1999036) | LOW | Jenkins SSH Agent Plugin exposes SSH private key password to users with permission to read the build log | introduced 0, fixed 1.16 | 1.16 | 2022-05-13 |
| [GHSA-9wxh-jjj5-67cv](https://github.com/advisories/GHSA-9wxh-jjj5-67cv) (CVE-2022-20620) | MODERATE | Missing permission checks in SSH Agent Plugin allow enumerating credentials IDs | introduced 1.23, fixed 1.23.2 | 1.23.2 | 2022-01-13 |
| [GHSA-9wxh-jjj5-67cv](https://github.com/advisories/GHSA-9wxh-jjj5-67cv) (CVE-2022-20620) | MODERATE | Missing permission checks in SSH Agent Plugin allow enumerating credentials IDs | introduced 0, fixed 1.22.1 | 1.22.1 | 2022-01-13 |
