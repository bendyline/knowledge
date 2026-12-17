---
id: "ghsa-4hq8-gpf5-8p68"
title: "GHSA-4hq8-gpf5-8p68: Podman: Malformed Image can trick podman run into leaking host environment variables into the container"
aliases:
  - "GHSA-4hq8-gpf5-8p68"
  - "CVE-2026-57231"
order: 79739075
ghsa:
  id: "GHSA-4hq8-gpf5-8p68"
  severity: "HIGH"
  published: "2026-09-24T19:40:20Z"
  modified: "2026-09-24T19:40:20Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/containers/podman/v5"
    - "go.podman.io/podman/v6"
    - "github.com/containers/podman/v4"
    - "github.com/containers/podman/v3"
    - "github.com/containers/podman/v2"
    - "github.com/containers/podman"
  cwes:
    - "CWE-200"
---

# GHSA-4hq8-gpf5-8p68: Podman: Malformed Image can trick podman run into leaking host environment variables into the container

| Field | Value |
| --- | --- |
| Advisory | GHSA-4hq8-gpf5-8p68 |
| Aliases | CVE-2026-57231 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html) |
| Published | 2026-09-24T19:40:20Z |
| Modified | 2026-09-24T19:40:20Z |
| Reviewed by GitHub | 2026-09-24T19:40:20Z |
| Published by NVD | 2026-06-26T17:16:34Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/containers/podman/v5 | introduced 0, fixed 5.8.4 |  |
| Go | go.podman.io/podman/v6 | introduced 0, fixed 6.0.0 |  |
| Go | github.com/containers/podman/v4 | introduced 0, last_affected 4.9.5 |  |
| Go | github.com/containers/podman/v3 | introduced 0, last_affected 3.4.7 |  |
| Go | github.com/containers/podman/v2 | introduced 0, last_affected 2.2.1 |  |
| Go | github.com/containers/podman | introduced 1.8.1 | \< 5.8.4 |

## Details

#### Summary

An container image that contains a environment variable with just a key and no value can trick podman into passing that variable from the host into the container. This is made worse by the fact that using an asterisk (*) will cause podman to pass all host variables into the container. So essentially a malicious image can exfiltrate all podman environment variables that are set in the session from where the container is launched.

#### Details

podman run allows `--env VAR1` or `--env VAR*` which will read the variable values from the current environment and then passes them into the container. However because the same parsing logic was reused for the image config env section that means that an image variable could also gain access to that.

#### Patch

That image spec requires the env variables to be in the form of `key=value`, so to address this invalid formatted variables get rejected and the container will not run.

Fixed in https://github.com/podman-container-tools/podman/commit/6c431b73dbf8e4b20b778644d7a80caebdb75050

#### Workaround

Do not run untrusted images. Before running an image consider inspecting the config with `podman image inspect --format '{{.Config.Env}}' <image>` and check for any variables that do not have a value assigned.

## References

- WEB: <https://github.com/podman-container-tools/podman/security/advisories/GHSA-4hq8-gpf5-8p68>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-57231>
- WEB: <https://github.com/podman-container-tools/podman/commit/6c431b73dbf8e4b20b778644d7a80caebdb75050>
- PACKAGE: <https://github.com/podman-container-tools/podman>
- WEB: <https://github.com/podman-container-tools/podman/releases/tag/v5.8.4>
- WEB: <https://github.com/podman-container-tools/podman/releases/tag/v6.0.0>
