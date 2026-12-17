---
id: "ghsa-xhv5-8fpq-g7hf"
title: "GHSA-xhv5-8fpq-g7hf: qbee-agent: Local Privilege Escalation and Arbitrary File Tampering via Symlink Following in createFile helper"
aliases:
  - "GHSA-xhv5-8fpq-g7hf"
  - "CVE-2026-62336"
order: 79738882
ghsa:
  id: "GHSA-xhv5-8fpq-g7hf"
  severity: "HIGH"
  published: "2026-11-17T20:48:02Z"
  modified: "2026-11-17T20:48:02Z"
  ecosystems:
    - "Go"
  packages:
    - "go.qbee.io/agent"
  cwes:
    - "CWE-22"
    - "CWE-367"
    - "CWE-377"
    - "CWE-59"
---

# GHSA-xhv5-8fpq-g7hf: qbee-agent: Local Privilege Escalation and Arbitrary File Tampering via Symlink Following in createFile helper

| Field | Value |
| --- | --- |
| Advisory | GHSA-xhv5-8fpq-g7hf |
| Aliases | CVE-2026-62336 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html), [CWE-367](https://cwe.mitre.org/data/definitions/367.html), [CWE-377](https://cwe.mitre.org/data/definitions/377.html), [CWE-59](https://cwe.mitre.org/data/definitions/59.html) |
| Published | 2026-11-17T20:48:02Z |
| Modified | 2026-11-17T20:48:02Z |
| Reviewed by GitHub | 2026-11-17T20:48:02Z |
| Published by NVD | 2026-11-16T20:19:07Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | go.qbee.io/agent | introduced 0, fixed 0.0.0-20260615134032-0fdf8e411de5 |  |

## Details

This is a Local Privilege Escalation (LPE) vulnerability stemming from improper symlink handling (CWE-59: Link Following) and improper ownership management (CWE-282) inside the qbee-agent file manager logic.

##### Impact

Any managed device running qbee-agent up to the affected versions. The impact manifests in three distinct vectors:

1. **Primary Vector (Full Privilege Escalation to Root - Default Configuration)**: If an unprivileged user's account is managed by the SSH Keys bundle, they can replace or remove their own `~/.ssh` directory and create a symlink pointing to `/root/.ssh`. On the next configuration apply, qbee-agent follows the symlink and writes the user's server-provisioned public key directly into `/root/.ssh/authorized_keys`. Since the symlink resides inside the user's own home directory, kernel protections like `fs.protected_symlinks` do not block this execution. The attacker can then instantly log in as root via SSH.

2. **Secondary Vector (Arbitrary File Overwrite / DoS via RAUC Staging)**: On devices utilizing RAUC download mode, the agent uses a predictable, world-writable staging path (`/tmp/.bundle.raucb.part`). If `fs.protected_symlinks` is disabled `(0)`, an unprivileged user can symlink this path to a vital system file (e.g., `/etc/shadow` or `/etc/pam.d/*`), causing the agent to truncate or overwrite it with server-supplied update data during a RAUC update deployment.

3. **Tertiary Vector (Arbitrary File Re-ownership via File Distribution)**: If an operator configures a file-distribution/template destination under a directory owned by an unprivileged user, the attacker can create a symlink at the partial download path targeting a sensitive system file. The agent will then inadvertently execute `file.Chown()` on the targeted file, handing ownership over to the unprivileged attacker.

##### Patches

The vulnerability has been addressed by hardening file creation and directory traversal inside `app/configuration/file_manager.go`. Specifically, the agent now enforces `syscall.O_NOFOLLOW` and proper existence validation flags during privileged operations to prevent link resolution outside intended directories.

Users should upgrade to version 2026.27 (or newer) to fully mitigate these vectors.

##### Workarounds

If upgrading immediately is not feasible, administrators can apply the following mitigations:

1. Disable the SSH Keys Bundle: Temporarily turn off SSH key management within the Qbee platform for non-trusted local accounts to eliminate the primary privilege escalation vector.

2. Restrict Local Home Directory Alterations: Enforce strict file permissions or monitoring on managed user home directories to block unprivileged users from deleting or replacing ~/.ssh with a symbolic link.

3. Enable Kernel Symlink Protection: Ensure that system-level symlink protections are active to mitigate the secondary `/tmp` vector by verifying that the following sysctl parameter is set to 1 (though note this does not fix the primary home directory vector):

```bash
sysctl -w fs.protected_symlinks=1
```

## References

- WEB: <https://github.com/qbee-io/qbee-agent/security/advisories/GHSA-xhv5-8fpq-g7hf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-62336>
- WEB: <https://github.com/qbee-io/qbee-agent/pull/131>
- WEB: <https://github.com/qbee-io/qbee-agent/commit/0fdf8e411de5d0c142ae2590cf1c54bdfc2e529a>
- PACKAGE: <https://github.com/qbee-io/qbee-agent>
- WEB: <https://github.com/qbee-io/qbee-agent/releases/tag/2026.27>
