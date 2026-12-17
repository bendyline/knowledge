---
id: "ghsa-wm3x-v3qw-4jh3"
title: "GHSA-wm3x-v3qw-4jh3: Action Pack: Possible Strong Parameters Bypass in Parameters#each_key"
aliases:
  - "GHSA-wm3x-v3qw-4jh3"
  - "CVE-2026-126081"
order: 79738887
ghsa:
  id: "GHSA-wm3x-v3qw-4jh3"
  severity: "HIGH"
  published: "2026-11-12T23:37:09Z"
  modified: "2026-11-12T23:37:10Z"
  ecosystems:
    - "RubyGems"
  packages:
    - "actionpack"
  cwes:
    - "CWE-915"
---

# GHSA-wm3x-v3qw-4jh3: Action Pack: Possible Strong Parameters Bypass in Parameters#each_key

| Field | Value |
| --- | --- |
| Advisory | GHSA-wm3x-v3qw-4jh3 |
| Aliases | CVE-2026-126081 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N` |
| Weaknesses | [CWE-915](https://cwe.mitre.org/data/definitions/915.html) |
| Published | 2026-11-12T23:37:09Z |
| Modified | 2026-11-12T23:37:10Z |
| Reviewed by GitHub | 2026-11-12T23:37:09Z |
| Published by NVD | 2026-11-10T21:19:26Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| RubyGems | actionpack | introduced 8.1.0.beta1, fixed 8.1.4.1 |  |
| RubyGems | actionpack | introduced 0, fixed 8.0.5.2 |  |

## Details

##### Impact
`ActionController::Parameters#each_key` delegates to the internal `ActiveSupport::HashWithIndifferentAccess` that holds the request parameters, so when called with a block it returns that hash instead of the `Parameters` instance. The hash does not respond to `permitted?`, so Active Model mass assignment (`new`, `assign_attributes`, `update`) accepts it without raising `ActiveModel::ForbiddenAttributesError`. An application that passes the return value of `each_key` to mass assignment could allow a remote, unauthenticated attacker to set attributes that the application does not permit, such as an authorization flag.

This is an incomplete fix of [CVE-2020-8164](https://github.com/advisories/GHSA-8727-m6gj-mc37), which made `each`, `each_pair` and `each_value` return the `Parameters` instance but left `each_key` delegated.

##### Details
The fixed releases define `Parameters#each_key` to yield each key and return the `Parameters` instance when given a block, as `each`, `each_pair` and `each_value` do, and to return an `Enumerator` without one. Code that used the return value of `each_key` as a hash now receives the `Parameters` instance, which mass assignment rejects unless it is permitted.

##### Affected applications
An application is affected if it passes the return value of `ActionController::Parameters#each_key`, called with a block, to mass assignment. Rails itself makes no such call.

##### Workarounds
Do not use the return value of `each_key`. Call it for its block only, and pass the permitted `Parameters` instance to mass assignment.

##### Releases
The fixed releases are available at the normal locations.

Patches for those who cannot upgrade at once:
- 8.1: https://github.com/rails/rails/commit/8ba746e0a786458c281060823f2ccc5c5f6312ac.patch
- 8.0: https://github.com/rails/rails/commit/2fc8838300133931e19eed3ea6cee76a7e83f19c.patch

##### Versions affected
- actionpack < 8.0.5.2
- actionpack >= 8.1, < 8.1.4.1

##### Credit
This issue was responsibly reported by HackerOne researcher [smlee](https://hackerone.com/smlee).

## References

- WEB: <https://github.com/rails/rails/security/advisories/GHSA-wm3x-v3qw-4jh3>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-126081>
- WEB: <https://github.com/rails/rails/commit/2fc8838300133931e19eed3ea6cee76a7e83f19c>
- WEB: <https://github.com/rails/rails/commit/8ba746e0a786458c281060823f2ccc5c5f6312ac>
- PACKAGE: <https://github.com/rails/rails>
- WEB: <https://github.com/rails/rails/releases/tag/v8.0.5.2>
- WEB: <https://github.com/rails/rails/releases/tag/v8.1.4.1>
- WEB: <https://github.com/rubysec/ruby-advisory-db/blob/master/gems/actionpack/GHSA-wm3x-v3qw-4jh3.yml>
