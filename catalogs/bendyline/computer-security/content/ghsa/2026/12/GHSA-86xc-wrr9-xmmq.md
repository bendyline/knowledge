---
id: "ghsa-86xc-wrr9-xmmq"
title: "GHSA-86xc-wrr9-xmmq: Puma: pumactl does not verify the TLS identity of SSL control servers"
aliases:
  - "GHSA-86xc-wrr9-xmmq"
  - "CVE-2026-162796"
order: 79738768
ghsa:
  id: "GHSA-86xc-wrr9-xmmq"
  severity: "HIGH"
  published: "2026-12-31T00:14:48Z"
  modified: "2026-12-31T00:14:49Z"
  ecosystems:
    - "RubyGems"
  packages:
    - "puma"
  cwes:
    - "CWE-295"
---

# GHSA-86xc-wrr9-xmmq: Puma: pumactl does not verify the TLS identity of SSL control servers

| Field | Value |
| --- | --- |
| Advisory | GHSA-86xc-wrr9-xmmq |
| Aliases | CVE-2026-162796 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:L/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Published | 2026-12-31T00:14:48Z |
| Modified | 2026-12-31T00:14:49Z |
| Reviewed by GitHub | 2026-12-31T00:14:48Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| RubyGems | puma | introduced 4.3.0, fixed 7.2.2 |  |
| RubyGems | puma | introduced 8.0.0, fixed 8.0.3 |  |

## Details

##### Impact

An attacker on the network path between `pumactl` and a Puma control server reached over `ssl://` can steal the control token and use it to stop, restart, or inspect Puma.

`pumactl` support for `ssl://` control URLs was added in v4.3.0 ([#2052](https://github.com/puma/puma/pull/2052)).

When `pumactl` connects to an `ssl://` control URL, it accepts any TLS certificate. It should check that a trusted authority issued the certificate and that the certificate matches the hostname in the URL. An attacker who can intercept or redirect the connection can present their own certificate, and `pumactl` then sends them the control token.

With the token, the attacker can send authenticated commands to the real control server, including `stop`, `restart`, and `stats`.

**Only deployments that run `pumactl` against an `ssl://` control URL are affected**, for example:

```sh
pumactl --control-url 'ssl://control.example.com:9293' --control-token "$PUMA_CONTROL_TOKEN" stats
```

Puma's default configuration is not affected. The control server is off by default, and `unix://` control URLs are not affected.

##### Patches

Users should upgrade to versions 7.2.2 or 8.0.3.

##### Workarounds

Use a local Unix control socket instead of an `ssl://` control URL:

```ruby
activate_control_app "unix:///var/run/puma-control.sock", { auth_token: "..." }
```

Restricting network access to the control port reduces exposure. It does not stop an attacker who is already on the connection path from receiving the token.

##### Possible Breakage

`pumactl` now verifies the control server's certificate and hostname. It refuses to connect if the certificate is self-signed, issued by a private certificate authority, or does not match the hostname or IP address in the control URL.

For a self-signed certificate or a private CA, pass the certificate or CA file with `--control-ca-file`. If the certificate does not match the host in the control URL, replace it with one that does. For example, with a certificate valid for `control.example.com`:

```sh
pumactl --control-url 'ssl://control.example.com:9293' \
  --control-token "$PUMA_CONTROL_TOKEN" \
  --control-ca-file /etc/puma/control-cert.pem \
  stats
```

##### Related

- [Puma README: Control/Status Server](https://github.com/puma/puma#controlstatus-server)
- [Puma control CLI code](https://github.com/puma/puma/blob/main/lib/puma/control_cli.rb)
- [PR that added `ssl://` support to `pumactl` (#2052)](https://github.com/puma/puma/pull/2052)

##### Acknowledgements

Puma thanks @ahmedehab-nopr for reporting this issue.

## References

- WEB: <https://github.com/puma/puma/security/advisories/GHSA-86xc-wrr9-xmmq>
- WEB: <https://github.com/puma/puma/pull/2052>
- WEB: <https://github.com/puma/puma/commit/0a2a51afc71f4eb0a0f35f469e0940fbecea5368>
- WEB: <https://github.com/puma/puma/commit/2592436d146482b5fa51e8f0bd2b4ffb3621d67b>
- WEB: <https://github.com/puma/puma/commit/c841f31bf089a2bed6d6802b0be1db02b21874c1>
- PACKAGE: <https://github.com/puma/puma>
- WEB: <https://github.com/puma/puma/releases/tag/v7.2.2>
- WEB: <https://github.com/puma/puma/releases/tag/v8.0.3>
- WEB: <https://github.com/rubysec/ruby-advisory-db/blob/master/gems/puma/GHSA-86xc-wrr9-xmmq.yml>
