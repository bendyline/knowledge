---
id: "ghsa-package-pypi-compose-lint"
title: "compose-lint"
aliases:
  - "PyPI/compose-lint"
  - "compose-lint (PyPI)"
  - "pkg:pypi/compose-lint"
ghsaPackage:
  ecosystem: "PyPI"
  name: "compose-lint"
  advisories: 10
  low: 7
  moderate: 3
  latest: "2026-11-10"
---

# compose-lint

Security advisories reviewed by GitHub for the PyPI package compose-lint: 10 advisories (3 moderate, 7 low), most recently published 2026-11-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=compose-lint>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8v59-qmwv-4p6q](https://github.com/advisories/GHSA-8v59-qmwv-4p6q) (CVE-2026-125123) | LOW | compose-lint: File paths embedded in pull requests can inject CI workflow commands through command-line error messages | introduced 0.31.0, fixed 0.32.0; versions 0.31.0 | 0.32.0 | 2026-11-10 |
| [GHSA-hr4h-4c45-v4q4](https://github.com/advisories/GHSA-hr4h-4c45-v4q4) (CVE-2026-125122) | LOW | compose-lint: Text in a pull request can issue CI workflow commands through JSON and SARIF output on stdout | introduced 0.31.0, fixed 0.32.0; versions 0.31.0 | 0.32.0 | 2026-11-10 |
| [GHSA-r7j4-crjv-h467](https://github.com/advisories/GHSA-r7j4-crjv-h467) (CVE-2026-125121) | MODERATE | compose-lint: Text in a pull request can still issue CI workflow commands through compose-lint 0.31.0's output | introduced 0.31.0, fixed 0.32.0 | 0.32.0 | 2026-11-10 |
| [GHSA-rm8w-w798-g545](https://github.com/advisories/GHSA-rm8w-w798-g545) (CVE-2026-123796) | LOW | compose-lint: Incomplete fix for GHSA-jf3h-8jvx-vcrg: a run stopped at the finding limit quotes a secret from a CI-generated \`.env\` | introduced 0.32.0, fixed 0.33.0; versions 0.32.0 | 0.33.0 | 2026-11-10 |
| [GHSA-whr6-fgpq-fpv9](https://github.com/advisories/GHSA-whr6-fgpq-fpv9) (CVE-2026-123373) | LOW | compose-lint: A committed symlink makes compose-lint quote a file from outside the project into its output | introduced 0.2.0, fixed 0.25.0 | 0.25.0 | 2026-11-10 |
| [GHSA-88f4-frh5-gmcr](https://github.com/advisories/GHSA-88f4-frh5-gmcr) (CVE-2026-123371) | LOW | compose-lint: A \`.compose-lint.yml\` symlinked outside the project is read, and a parse error quotes part of the target | introduced 0.2.0, fixed 0.32.0 | 0.32.0 | 2026-11-10 |
| [GHSA-jf3h-8jvx-vcrg](https://github.com/advisories/GHSA-jf3h-8jvx-vcrg) (CVE-2026-123372) | LOW | compose-lint: A pull request can make compose-lint quote a secret from a CI-generated \`.env\` into its findings | introduced 0.22.0, fixed 0.32.0 | 0.32.0 | 2026-11-10 |
| [GHSA-65v8-q222-64xx](https://github.com/advisories/GHSA-65v8-q222-64xx) (CVE-2026-123370) | MODERATE | compose-lint: \`fix --apply\` can delete a line the user did not select, including a security setting | introduced 0.9.0, fixed 0.18.0 | 0.18.0 | 2026-11-10 |
| [GHSA-6f4g-xm8v-pgv6](https://github.com/advisories/GHSA-6f4g-xm8v-pgv6) (CVE-2026-123369) | MODERATE | compose-lint: Compose file text can issue GitHub Actions workflow commands through the compose-lint Action | introduced 0, fixed 0.31.0 | 0.31.0 | 2026-11-10 |
| [GHSA-6wcv-rj3c-mhv3](https://github.com/advisories/GHSA-6wcv-rj3c-mhv3) (CVE-2026-123368) | LOW | compose-lint: .env read through a symlink outside the project can expose the CI job's environment | introduced 0.22.0, fixed 0.31.0 | 0.31.0 | 2026-11-10 |
