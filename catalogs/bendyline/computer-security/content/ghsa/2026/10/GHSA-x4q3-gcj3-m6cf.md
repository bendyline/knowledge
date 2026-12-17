---
id: "ghsa-x4q3-gcj3-m6cf"
title: "GHSA-x4q3-gcj3-m6cf: gitea-runner: workflow container.options passes host namespaces and capability flags to job container when privileged mode is disabled"
aliases:
  - "GHSA-x4q3-gcj3-m6cf"
  - "CVE-2026-73802"
order: 79738997
ghsa:
  id: "GHSA-x4q3-gcj3-m6cf"
  severity: "CRITICAL"
  published: "2026-10-02T23:18:12Z"
  modified: "2026-10-02T23:18:12Z"
  ecosystems:
    - "Go"
  packages:
    - "gitea.com/gitea/runner"
  cwes:
    - "CWE-269"
---

# GHSA-x4q3-gcj3-m6cf: gitea-runner: workflow container.options passes host namespaces and capability flags to job container when privileged mode is disabled

| Field | Value |
| --- | --- |
| Advisory | GHSA-x4q3-gcj3-m6cf |
| Aliases | CVE-2026-73802 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-269](https://cwe.mitre.org/data/definitions/269.html) |
| Published | 2026-10-02T23:18:12Z |
| Modified | 2026-10-02T23:18:12Z |
| Reviewed by GitHub | 2026-10-02T23:18:12Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | gitea.com/gitea/runner | introduced 0, fixed 1.0.9-0.20260731160927-34bfa1915022 |  |

## Details

##### Summary
act_runner appends workflow-controlled `jobs.<job>.container.options` directly 
to the Docker HostConfig for the job container. When runner privileged mode is 
disabled, only `Privileged` is forced false. Host namespace flags, capability 
expansion, and security profile overrides from workflow YAML are preserved in 
the final HostConfig. A workflow author can enter host PID/IPC namespaces and 
execute commands on the runner host as root.

##### Details
Source-to-sink path in act_runner:

- `ContainerSpec.Options` accepts workflow YAML `container.options`
- `RunContext.options()` appends workflow options to runner-level container options
- Job container is created with `Privileged: rc.Config.Privileged` but also 
  with `Options: rc.options(ctx)`
- `mergeContainerConfigs()` parses Docker CLI-style options into HostConfig
- When privileged mode is disabled, only `copts.privileged` is forced false
- `sanitizeConfig()` only filters `Binds` and `Mounts`
- Preserved dangerous HostConfig fields:

```text
Privileged=false
PidMode=host
IpcMode=host
CapAdd=["ALL"]
SecurityOpt=["seccomp=unconfined","apparmor=unconfined"]
```

Attacker workflow YAML:
```yaml
jobs:
  breakout:
    runs-on: ubuntu-latest
    container:
      image: ubuntu:22.04
      options: >-
        --pid=host --ipc=host --cap-add=ALL 
        --security-opt seccomp=unconfined 
        --security-opt apparmor=unconfined
    steps:
      - name: host namespace marker
        run: |
          nsenter -t 1 -m -u -i -n -p -- sh -c "id > /tmp/marker"
```

##### Impact
An attacker who can submit a workflow to a repository using a shared 
Docker-backed act_runner can:

- Enter host PID, IPC, and mount namespaces
- Execute arbitrary commands as root on the runner host
- Access runner host secrets, deployment credentials, and environment variables
- Pivot to adjacent jobs running on the same runner
- Access internal build infrastructure reachable from the runner host

Critical severity for shared runners where untrusted users can trigger 
workflows. High severity for single-tenant runners with privileged mode 
explicitly disabled as a security control.

##### Fix Direction
Treat `container.options` as untrusted input. Reject or strip when 
privileged mode is disabled:

- Host namespaces: `--pid=host`, `--ipc=host`, `--uts=host`, `--network=host`
- Capability expansion: `--cap-add ALL`, `--cap-add SYS_ADMIN`
- Security overrides: `--security-opt seccomp=unconfined`, `--security-opt apparmor=unconfined`
- Device access: `--device`, `--device-cgroup-rule`
- Volume inheritance: `--volumes-from`
- Runtime controls: `--runtime`, `--cgroup-parent`

## References

- WEB: <https://github.com/go-gitea/gitea/security/advisories/GHSA-x4q3-gcj3-m6cf>
- WEB: <https://gitea.com/gitea/runner/pulls/1058>
- WEB: <https://gitea.com/gitea/runner/releases/tag/v3.0.0>
- PACKAGE: <https://github.com/go-gitea/gitea>
