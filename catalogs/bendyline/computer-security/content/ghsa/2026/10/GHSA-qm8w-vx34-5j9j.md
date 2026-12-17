---
id: "ghsa-qm8w-vx34-5j9j"
title: "GHSA-qm8w-vx34-5j9j: @nx/maven and @nx/gradle have OS command injection via nx.json plugin options"
aliases:
  - "GHSA-qm8w-vx34-5j9j"
  - "CVE-2026-119282"
order: 79738969
ghsa:
  id: "GHSA-qm8w-vx34-5j9j"
  severity: "HIGH"
  published: "2026-10-30T14:42:14Z"
  modified: "2026-10-30T14:42:14Z"
  ecosystems:
    - "npm"
  packages:
    - "@nx/maven"
    - "@nx/gradle"
  cwes:
    - "CWE-78"
    - "CWE-88"
---

# GHSA-qm8w-vx34-5j9j: @nx/maven and @nx/gradle have OS command injection via nx.json plugin options

| Field | Value |
| --- | --- |
| Advisory | GHSA-qm8w-vx34-5j9j |
| Aliases | CVE-2026-119282 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:P/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html), [CWE-88](https://cwe.mitre.org/data/definitions/88.html) |
| Published | 2026-10-30T14:42:14Z |
| Modified | 2026-10-30T14:42:14Z |
| Reviewed by GitHub | 2026-10-30T14:42:14Z |
| Published by NVD | 2026-10-29T22:17:00Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @nx/maven | introduced 22.0.2, fixed 22.7.9 |  |
| npm | @nx/maven | introduced 23.0.0, fixed 23.1.2 |  |
| npm | @nx/gradle | introduced 21.0.0, fixed 22.7.9 |  |
| npm | @nx/gradle | introduced 23.0.0, fixed 23.1.2 |  |

## Details

#### Summary

`@nx/maven` and `@nx/gradle` spawn their project-graph analyzers through a shell and interpolate plugin options read from `nx.json` straight into the command line. Because a shell parses the whole line, an option value containing shell syntax is executed as a command by any `nx` command that constructs the project graph. Anyone who clones a hostile repository, or who checks out a pull request that edits `nx.json`, runs the injected command with their own privileges.

#### Severity

A victim who runs an ordinary `nx` command in an attacker-supplied Maven or Gradle workspace gets code execution as themselves. In most such workspaces an attacker who can write `nx.json` can already run code through the repository's build files (`./mvnw`, `pom.xml`, and the Gradle equivalents), so the genuinely new exposure is narrow — for example CI building a fork's pull request where `nx.json` is writable but the build files are not. We have no evidence of exploitation in the wild.

#### Affected & Patched Versions

| Package | Vulnerable | Patched |
| --- | --- | --- |
| `@nx/maven` | `>= 22.0.2, < 22.7.9`; `>= 23.0.0, < 23.1.2` | `22.7.9`, `23.1.2` |
| `@nx/gradle` | `>= 21.0.0, < 22.7.9`; `>= 23.0.0, < 23.1.2` | `22.7.9`, `23.1.2` |

> [!IMPORTANT]
> Workspaces that register neither `@nx/maven` nor `@nx/gradle` in `nx.json` are unaffected — the vulnerable code only runs from those plugins' graph-construction paths, and no other Nx plugin shares this pattern.

#### Remediation

Upgrade to **22.7.9** (22.x line) or **23.1.2** (23.x line) or later:

```
nx migrate 23.1.2
```

Upgrade both `nx` and the affected plugin (`@nx/maven` and/or `@nx/gradle`). The plugin's fix depends on code that ships in the `nx` package, so bumping the plugin without a matching `nx` upgrade will not resolve it.

There is no configuration to change — upgrading is the whole fix. If you cannot upgrade yet, only run `nx` commands in repositories you trust, since a malicious `nx.json` can execute code on a vulnerable version.

#### Details

Both plugins spawn their analyzer through a shell and interpolate `nx.json` plugin options into the command, so those option values are shell source. For Maven the injectable value is the `targetNamePrefix` option; for Gradle it is broader, since every plugin option is mapped into a `-P` argument and arbitrary option names are accepted, making both the name and value of any option injectable.

#### Credits

- **Arkadiusz Marta** (RE\:SOURCE) — Reporter

## References

- WEB: <https://github.com/nrwl/nx/security/advisories/GHSA-qm8w-vx34-5j9j>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-119282>
- WEB: <https://github.com/nrwl/nx/pull/36626>
- WEB: <https://github.com/nrwl/nx/commit/02c5d59e8dbbbe30963c0181c6a22cd8c1190a25>
- WEB: <https://github.com/nrwl/nx/commit/60196b7cfcffcada35b6b90e53bf1a78d049b548>
- WEB: <https://github.com/nrwl/nx/commit/c227f4780b054c512965c73aa480a48f9f781409>
- PACKAGE: <https://github.com/nrwl/nx>
- WEB: <https://github.com/nrwl/nx/releases/tag/22.7.9>
- WEB: <https://github.com/nrwl/nx/releases/tag/23.1.2>
