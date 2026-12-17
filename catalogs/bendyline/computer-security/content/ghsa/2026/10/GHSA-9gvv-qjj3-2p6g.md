---
id: "ghsa-9gvv-qjj3-2p6g"
title: "GHSA-9gvv-qjj3-2p6g: Flowise NodeVM sandbox escape via puppeteer allowlist - authenticated RCE and arbitrary file read via Chromium"
aliases:
  - "GHSA-9gvv-qjj3-2p6g"
  - "CVE-2026-73483"
order: 79738992
ghsa:
  id: "GHSA-9gvv-qjj3-2p6g"
  severity: "CRITICAL"
  published: "2026-10-07T16:17:02Z"
  modified: "2026-12-14T21:14:23Z"
  ecosystems:
    - "npm"
  packages:
    - "flowise"
    - "flowise-components"
  cwes:
    - "CWE-78"
---

# GHSA-9gvv-qjj3-2p6g: Flowise NodeVM sandbox escape via puppeteer allowlist - authenticated RCE and arbitrary file read via Chromium

| Field | Value |
| --- | --- |
| Advisory | GHSA-9gvv-qjj3-2p6g |
| Aliases | CVE-2026-73483 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-10-07T16:17:02Z |
| Modified | 2026-12-14T21:14:23Z |
| Reviewed by GitHub | 2026-10-07T16:17:02Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | flowise | introduced 0, fixed 3.1.3 | \<= 3.1.2 |
| npm | flowise-components | introduced 0, fixed 3.1.3 | \<= 3.1.2 |

## Details

Flowise (packages flowise and flowise-components) in versions <= 3.1.2 contain a sandbox escape in the `vm2/@flowiseai/nodevm` JavaScript sandbox. An authenticated user with access to the `/api/v1/node-custom-function` endpoint can escape the sandbox by supplying attacker-controlled executablePath and args parameters to puppeteer.launch(), which internally invokes child_process.spawn() outside the sandbox boundary. This allows execution of arbitrary OS commands as the Flowise process user (root in the official Docker image) and arbitrary host file disclosure via Chromium's `file://` URL handling. In versions 3.0.8–3.1.2 exploitation requires `ALLOW_BUILTIN_DEP=true`; earlier versions are exploitable by default. Fixed in 3.1.3.

## References

- WEB: <https://github.com/FlowiseAI/Flowise/security/advisories/GHSA-9gvv-qjj3-2p6g>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-73483>
- PACKAGE: <https://github.com/FlowiseAI/Flowise>
- WEB: <https://www.vulncheck.com/advisories/flowise-before-sandbox-escape-via-puppeteer>
