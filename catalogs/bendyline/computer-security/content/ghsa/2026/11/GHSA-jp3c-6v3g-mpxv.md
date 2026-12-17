---
id: "ghsa-jp3c-6v3g-mpxv"
title: "GHSA-jp3c-6v3g-mpxv: github.com/insomniacslk/dhcp permits denial of service through a malformed IPv4 payload length"
aliases:
  - "GHSA-jp3c-6v3g-mpxv"
order: 79738875
ghsa:
  id: "GHSA-jp3c-6v3g-mpxv"
  severity: "HIGH"
  published: "2026-11-24T21:13:37Z"
  modified: "2026-11-24T21:13:37Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/insomniacslk/dhcp"
  cwes:
    - "CWE-1284"
---

# GHSA-jp3c-6v3g-mpxv: github.com/insomniacslk/dhcp permits denial of service through a malformed IPv4 payload length

| Field | Value |
| --- | --- |
| Advisory | GHSA-jp3c-6v3g-mpxv |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:A/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1284](https://cwe.mitre.org/data/definitions/1284.html) |
| Published | 2026-11-24T21:13:37Z |
| Modified | 2026-11-24T21:13:37Z |
| Reviewed by GitHub | 2026-11-24T21:13:37Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/insomniacslk/dhcp | introduced 0.0.0-20190522091526-5dce45b2b680, fixed 0.0.0-20260719225207-c76316d4aa82 |  |

## Details

In github.com/insomniacslk/dhcp/dhcpv4/nclient4, BroadcastRawUDPConn.ReadFrom does not validate that the IPv4 payload length is sufficient to hold a UDP header before calculating the DHCP payload length. A frame with an IPv4 total-length field specifying fewer than eight payload bytes results in a negative DHCP length, causing a panic in buf.Consume due to a negative slice bound.

## References

- WEB: <https://github.com/insomniacslk/dhcp/pull/583>
- WEB: <https://github.com/insomniacslk/dhcp/commit/c76316d4aa825673b208730779843d0711021e81>
- PACKAGE: <https://github.com/insomniacslk/dhcp>
- WEB: <https://pkg.go.dev/vuln/GO-2026-6237>

## Additional data

- **aliases**: (none)
