---
id: "ghsa-package-pypi-bentoml"
title: "bentoml"
aliases:
  - "PyPI/bentoml"
  - "bentoml (PyPI)"
  - "pkg:pypi/bentoml"
ghsaPackage:
  ecosystem: "PyPI"
  name: "bentoml"
  advisories: 16
  high: 9
  moderate: 2
  critical: 5
  latest: "2026-05-11"
---

# bentoml

Security advisories reviewed by GitHub for the PyPI package bentoml: 16 advisories (5 critical, 9 high, 2 moderate), most recently published 2026-05-11. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=bentoml>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-w2pm-x38x-jp44](https://github.com/advisories/GHSA-w2pm-x38x-jp44) (CVE-2026-44346) | HIGH | Dockerfile command injection via envs\[\*\].name in bentofile.yaml (sibling fix-bypass of CVE-2026-33744 and CVE-2026-35043) | introduced 0, fixed 1.4.39 | 1.4.39 | 2026-05-11 |
| [GHSA-78f9-r8mh-4xm2](https://github.com/advisories/GHSA-78f9-r8mh-4xm2) (CVE-2026-44345) | HIGH | BentoML Dockerfile command injection via docker.base_image (sister of pending GHSA-w2pm-x38x-jp44 / CVE-2026-33744 / CVE-2026-35043) | introduced 0, fixed 1.4.39 | 1.4.39 | 2026-05-11 |
| [GHSA-mcfx-4vc6-qgxv](https://github.com/advisories/GHSA-mcfx-4vc6-qgxv) (CVE-2026-40610) | MODERATE | BentoML has Information Disclosure in \`bentoml build\` via symlink traversal in the build context | introduced 0, fixed 1.4.39 | 1.4.39 | 2026-05-07 |
| [GHSA-v959-cwq9-7hr6](https://github.com/advisories/GHSA-v959-cwq9-7hr6) (CVE-2026-35044) | HIGH | BentoML: SSTI via Unsandboxed Jinja2 in Dockerfile Generation | introduced 0, fixed 1.4.38 | 1.4.38 | 2026-04-03 |
| [GHSA-fgv4-6jr3-jgfw](https://github.com/advisories/GHSA-fgv4-6jr3-jgfw) (CVE-2026-35043) | HIGH | BentoML: Command Injection in cloud deployment setup script | introduced 0, fixed 1.4.38 | 1.4.38 | 2026-04-03 |
| [GHSA-jfjg-vc52-wqvf](https://github.com/advisories/GHSA-jfjg-vc52-wqvf) (CVE-2026-33744) | HIGH | BentoML has Dockerfile Command Injection via system_packages in bentofile.yaml | introduced 0, fixed 1.4.37 | 1.4.37 | 2026-03-26 |
| [GHSA-m6w7-qv66-g3mf](https://github.com/advisories/GHSA-m6w7-qv66-g3mf) (CVE-2026-27905) | HIGH | BentoML Vulnerable to Arbitrary File Write via Symlink Path Traversal in Tar Extraction | introduced 0, fixed 1.4.36 | 1.4.36 | 2026-03-03 |
| [GHSA-6r62-w2q3-48hf](https://github.com/advisories/GHSA-6r62-w2q3-48hf) (CVE-2026-24123) | HIGH | BentoML has a Path Traversal via Bentofile Configuration | introduced 0, fixed 1.4.34 | 1.4.34 | 2026-01-26 |
| [GHSA-mrmq-3q62-6cc8](https://github.com/advisories/GHSA-mrmq-3q62-6cc8) (CVE-2025-54381) | CRITICAL | BentoML SSRF Vulnerability in File Upload Processing | introduced 1.4.0, fixed 1.4.19 | 1.4.19 | 2025-07-29 |
| [GHSA-7v4r-c989-xh26](https://github.com/advisories/GHSA-7v4r-c989-xh26) (CVE-2025-32375) | CRITICAL | BentoML's runner server Vulnerable to Remote Code Execution (RCE) via Insecure Deserialization | introduced 1.0.0a1, fixed 1.4.8 | 1.4.8 | 2025-04-09 |
| [GHSA-33xw-247w-6hmc](https://github.com/advisories/GHSA-33xw-247w-6hmc) (CVE-2025-27520) | CRITICAL | BentoML Allows Remote Code Execution (RCE) via Insecure Deserialization | introduced 1.3.4, fixed 1.4.3 | 1.4.3 | 2025-04-04 |
| [GHSA-9g44-gwvm-hc44](https://github.com/advisories/GHSA-9g44-gwvm-hc44) (CVE-2024-9070) | CRITICAL | BentoML deserialization vulnerability | introduced 0, last_affected 1.4.5 |  | 2025-03-20 |
| [GHSA-hw8j-hw49-752c](https://github.com/advisories/GHSA-hw8j-hw49-752c) (CVE-2024-9056) | HIGH | BentoML Denial of Service (DoS) via Multipart Boundary | introduced 0, last_affected 1.4.5 |  | 2025-03-20 |
| [GHSA-564p-rx2q-4c8v](https://github.com/advisories/GHSA-564p-rx2q-4c8v) | MODERATE | BentoML Open Redirect vulnerability | introduced 0, last_affected 1.3.9 |  | 2025-03-20 |
| [GHSA-hh3j-9m59-p8vc](https://github.com/advisories/GHSA-hh3j-9m59-p8vc) | HIGH | BentoML vulnerable to Uncontrolled Resource Consumption | introduced 0, last_affected 1.3.9 |  | 2025-03-20 |
| [GHSA-hvj5-mvw9-93j3](https://github.com/advisories/GHSA-hvj5-mvw9-93j3) (CVE-2024-2912) | CRITICAL | Insecure deserialization in BentoML | introduced 0, fixed 1.2.5 | 1.2.5 | 2024-04-16 |
