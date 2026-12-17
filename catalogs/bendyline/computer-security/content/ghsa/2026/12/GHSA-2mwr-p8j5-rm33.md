---
id: "ghsa-2mwr-p8j5-rm33"
title: "GHSA-2mwr-p8j5-rm33: WhoDB: Unauthenticated host file read through forged profile trust"
aliases:
  - "GHSA-2mwr-p8j5-rm33"
  - "CVE-2026-142651"
order: 79738796
ghsa:
  id: "GHSA-2mwr-p8j5-rm33"
  severity: "HIGH"
  published: "2026-12-03T17:52:26Z"
  modified: "2026-12-03T17:52:26Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/clidey/whodb/core"
  cwes:
    - "CWE-73"
    - "CWE-863"
---

# GHSA-2mwr-p8j5-rm33: WhoDB: Unauthenticated host file read through forged profile trust

| Field | Value |
| --- | --- |
| Advisory | GHSA-2mwr-p8j5-rm33 |
| Aliases | CVE-2026-142651 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:N/A:N` |
| Weaknesses | [CWE-73](https://cwe.mitre.org/data/definitions/73.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-03T17:52:26Z |
| Modified | 2026-12-03T17:52:26Z |
| Reviewed by GitHub | 2026-12-03T17:52:26Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/clidey/whodb/core | introduced 0.0.0-20250216100606-65ab5cd3ca8f, fixed 0.0.0-20260929145727-cf6828f1a57f |  |

## Details

#### Summary

WhoDB accepted a client-controlled `IsProfile` flag from legacy Bearer and `Token` cookie credentials. Setting this flag to `true` allowed an unauthenticated requester to pass arbitrary advanced MySQL connection options, including `allowAllFiles=true`, to `go-sql-driver/mysql`.

An attacker who can reach WhoDB and operate a MySQL server reachable from the WhoDB host can make the driver answer a `LOAD DATA LOCAL INFILE` request with a file from the WhoDB host. Files are limited to those readable by the WhoDB process, and their contents are sent to the attacker-controlled MySQL server.

This is a bypass of the trust boundary introduced while remediating CVE-2025-24787 / GHSA-c7w4-9wv8-7x7c. It has a distinct root cause and affected-version range, so it is tracked separately.

#### Affected path

The legacy credential middleware decoded attacker-supplied JSON directly into `Credentials`, including `IsProfile`. Inline credentials skipped server-side profile resolution, so the attacker-supplied trust flag survived.

When `IsProfile` was true, the shared GORM connection parser copied otherwise-unrecognized advanced options into the MySQL DSN. This allowed `allowAllFiles=true` to enable unrestricted handling of MySQL `LOCAL INFILE` requests.

The attack does not require a WhoDB account, an existing session, a CSRF token, or user interaction.

#### Maintainer validation

The maintainers reproduced the complete data path against the vulnerable code:

1. An unauthenticated Bearer credential containing `IsProfile: true` and `allowAllFiles: true` was accepted.
2. `allowAllFiles` reached the MySQL driver configuration.
3. A controlled MySQL server requested a chosen local file and received its contents byte-for-byte.

The issue is confirmed in releases through `0.131.0`. The vulnerable profile-option path first appears in `0.47.0`.

#### Impact

This permits unauthenticated disclosure of files readable by the WhoDB process. Depending on deployment configuration, those files may include application configuration, environment-backed secrets, database credentials, API keys, or other host data.

#### Remediation

Commit `06d0670caeffee82bef5b1c9721ae1ccc39cbbcd` fixes the reported route by:

- clearing client-supplied `IsProfile` before any credential processing;
- restoring profile trust only through server-side saved-profile resolution; and
- restricting client overrides of stored profiles to supported database selection, preventing connection targets, secrets, TLS paths, and advanced DSN options from being replaced.

Focused authentication and MySQL tests pass on the fixed code.

#### Credit

Reported by Lee Zhi Yang ([Xeraaaaaaa](https://github.com/Xeraaaaaaa)).

## References

- WEB: <https://github.com/clidey/whodb/security/advisories/GHSA-2mwr-p8j5-rm33>
- WEB: <https://github.com/clidey/whodb/commit/06d0670caeffee82bef5b1c9721ae1ccc39cbbcd>
- WEB: <https://github.com/clidey/whodb/commit/cf6828f1a57fda2ef7889a9e755cc2dffc4b3516>
- PACKAGE: <https://github.com/clidey/whodb>
- WEB: <https://github.com/clidey/whodb/releases/tag/0.134.0>
