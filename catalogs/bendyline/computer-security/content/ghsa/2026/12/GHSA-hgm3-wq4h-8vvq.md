---
id: "ghsa-hgm3-wq4h-8vvq"
title: "GHSA-hgm3-wq4h-8vvq: GeoServer: Unauthenticated remote command execution via WFS stored query chain"
aliases:
  - "GHSA-hgm3-wq4h-8vvq"
  - "CVE-2026-129245"
order: 79738790
ghsa:
  id: "GHSA-hgm3-wq4h-8vvq"
  severity: "CRITICAL"
  published: "2026-12-09T23:01:05Z"
  modified: "2026-12-09T23:01:07Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.geoserver:gs-main"
  cwes:
    - "CWE-209"
    - "CWE-287"
    - "CWE-321"
    - "CWE-502"
    - "CWE-611"
    - "CWE-798"
    - "CWE-863"
    - "CWE-918"
---

# GHSA-hgm3-wq4h-8vvq: GeoServer: Unauthenticated remote command execution via WFS stored query chain

| Field | Value |
| --- | --- |
| Advisory | GHSA-hgm3-wq4h-8vvq |
| Aliases | CVE-2026-129245 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-209](https://cwe.mitre.org/data/definitions/209.html), [CWE-287](https://cwe.mitre.org/data/definitions/287.html), [CWE-321](https://cwe.mitre.org/data/definitions/321.html), [CWE-502](https://cwe.mitre.org/data/definitions/502.html), [CWE-611](https://cwe.mitre.org/data/definitions/611.html), [CWE-798](https://cwe.mitre.org/data/definitions/798.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-12-09T23:01:05Z |
| Modified | 2026-12-09T23:01:07Z |
| Reviewed by GitHub | 2026-12-09T23:01:05Z |
| Published by NVD | 2026-12-08T21:20:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.geoserver:gs-main` | introduced 3.0.0, fixed 3.0.2 | \<= 3.0.1 |
| Maven | `org.geoserver:gs-main` | introduced 2.28.0, fixed 2.28.6 | \<= 2.28.5 |
| Maven | `org.geoserver:gs-main` | introduced 0, fixed 2.27.7 | \<= 2.27.6 |

## Details

The remember-me cookie is signed with a key, together with the user name, expiry and stored password digest. This key
was read from `security/config.xml` in the data directory, and the release data directory ships with the key
`geoserver`, which most installations never change. Anyone who knows the key and an administrator password digest,
for example from a file disclosure, could create a remember-me cookie that GeoServer accepts as an administrator
login, without knowing the password.

This was reported as step 4 of an unauthenticated remote command execution chain. At the request of the CVE Numbering Authority each step of the chain is fixed separately, released in GeoServer 3.0.2:

1. [CVE-2026-129244](https://github.com/geoserver/geoserver/security/advisories/GHSA-4v26-c537-jvxc): WFS stored query exception discloses data directory path 
2. [CVE-2026-129243](https://github.com/geoserver/geoserver/security/advisories/GHSA-rv5g-g2r9-58rj): Service security rules bypassed with a prefixed service name such as x/WFS
3. [CVE-2026-120705](https://github.com/geoserver/geoserver/security/advisories/GHSA-39mw-5chv-jh47): Unauthenticated WFS GetFeatureById XML injection
4. CVE-2026-129245: Predictable remember-me key allows administrator session forgery
5. [CVE-2026-129242](https://github.com/geoserver/geoserver/security/advisories/GHSA-9wf2-fcgq-vxhq): Deserialization in JDBC user and role services allows administrator code execution

##### Impact

An attacker who obtains an administrator password digest, through any file disclosure or a copy of the data
directory, can log in as that administrator. Changing the key in `security/config.xml` does not help when the same
file disclosure also reveals the key.

##### Details

`GeoServerTokenBasedRememberMeServices` validates the cookie signature with the key from the `rememberMeService`
section of `security/config.xml`. The signature uses the stored password digest, not the password, so the digest
and key are enough to forge a cookie.

##### Mitigation

Remove `rememberme` from the web filter chain (**Security > Authentication**, filter chain `web`).

Otherwise change the key in `security/config.xml` to a long random value, and protect the data directory from
disclosure.

##### Resolution

Patched for:
* GeoServer 3.0.2
* GeoServer 2.28.6
* GeoServer 2.27.7

The remember-me key is no longer stored in the data directory: each node uses a random key, existing remember-me
cookies are invalidated on upgrade, and a cluster sets a shared key with the `GEOSERVER_REMEMBERME_KEY` application
property.

If you suspect exposure, change administrator passwords.

## References

- WEB: <https://github.com/geoserver/geoserver/security/advisories/GHSA-hgm3-wq4h-8vvq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-129245>
- WEB: <https://github.com/geoserver/geoserver/pull/10008>
- WEB: <https://github.com/geoserver/geoserver/commit/0debb8d23a21c48e4ea0102ed451ad6705dcd61c>
- WEB: <https://github.com/geoserver/geoserver/commit/2b513c6ab7ee36ff82a3767d76c8f957740191d6>
- WEB: <https://github.com/geoserver/geoserver/commit/6466b5297d5b17557cdde6b5c0924c4bf9f66901>
- WEB: <https://github.com/geoserver/geoserver/commit/c49ef3cac9684de99a7c1814289f50d9aa9bb7a8>
- PACKAGE: <https://github.com/geoserver/geoserver>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.27.7>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/2.28.6>
- WEB: <https://github.com/geoserver/geoserver/releases/tag/3.0.2>
