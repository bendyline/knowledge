---
id: "ghsa-r86g-382c-jjp2"
title: "GHSA-r86g-382c-jjp2: TerriaJS Server allows server-side request forgery through incomplete reserved IP filtering"
aliases:
  - "GHSA-r86g-382c-jjp2"
  - "CVE-2026-34583"
order: 79738781
ghsa:
  id: "GHSA-r86g-382c-jjp2"
  severity: "HIGH"
  published: "2026-12-18T23:13:21Z"
  modified: "2026-12-18T23:13:21Z"
  ecosystems:
    - "npm"
  packages:
    - "terriajs-server"
  cwes:
    - "CWE-284"
    - "CWE-693"
    - "CWE-918"
---

# GHSA-r86g-382c-jjp2: TerriaJS Server allows server-side request forgery through incomplete reserved IP filtering

| Field | Value |
| --- | --- |
| Advisory | GHSA-r86g-382c-jjp2 |
| Aliases | CVE-2026-34583 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-284](https://cwe.mitre.org/data/definitions/284.html), [CWE-693](https://cwe.mitre.org/data/definitions/693.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-12-18T23:13:21Z |
| Modified | 2026-12-18T23:13:21Z |
| Reviewed by GitHub | 2026-12-18T23:13:21Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | terriajs-server | introduced 0, fixed 5.0.0-alpha.2 |  |

## Details

The `blacklistedAddresses` array does not include all reserved and special-purpose IPv4 and IPv6 ranges. This allows direct-IP SSRF to certain non-global address spaces.

##### Details

The current blacklist includes common private ranges but omits several important blocks.

###### Missing IPv4 ranges

* `0.0.0.0/8`
* `100.64.0.0/10` (Carrier-Grade NAT)
* `192.0.0.0/24`
* `192.0.2.0/24` (TEST-NET-1)
* `198.18.0.0/15`
* `198.51.100.0/24`
* `203.0.113.0/24`
* `224.0.0.0/4` (multicast)
* `240.0.0.0/4` (reserved)

###### Missing IPv6 ranges

* `::/128` (unspecified)
* `fe80::/10` (link-local)
* `ff00::/8` (multicast)
* `2001:db8::/32` (documentation)
* `2001:10::/28`
* `::ffff:0:0/96` (IPv4-mapped)
* `fec0::/10`

Example bypass:

```
GET /proxy?url=http://[::ffff:127.0.0.1]/
```

If not explicitly blocked, this may reach localhost via IPv4-mapped IPv6.

##### PoC

Example direct access:

```
GET /proxy?url=http://100.64.1.5/
```

or

```
GET /proxy?url=http://[fe80::1]/
```

If routable internally, the proxy may connect.

##### Impact

Allows:

* Access to non-global infrastructure
* Access to multicast endpoints
* Exploitation in dual-stack environments
* Bypass via IPv4-mapped IPv6

##### Recommended Patch

Instead of maintaining a static CIDR blacklist, use semantic IP classification.

Use `ipaddr.js` and reject any IP whose range is not `unicast`.

Example:

```js
const ipaddr = require('ipaddr.js');

function isAllowedIp(address) {
  const ip = ipaddr.parse(address);
  return ip.range() === 'unicast';
}
```

Replace:

```js
rangeCheck.inRange(host, blacklistedAddresses)
```

with:

```js
if (!isAllowedIp(resolvedIp)) {
  return false;
}
```

If maintaining CIDR list manually, expand it to include all IANA special-purpose ranges for both IPv4 and IPv6. The shipped patch expands the denylist and normalizes mapped addresses.

However, semantic range validation is the recommended approach.

## References

- WEB: <https://github.com/TerriaJS/terriajs-server/security/advisories/GHSA-r86g-382c-jjp2>
- WEB: <https://github.com/TerriaJS/terriajs-server/pull/305>
- WEB: <https://github.com/TerriaJS/terriajs-server/commit/6946025d5e0fde7b7babc4511e76e725a96230a1>
- PACKAGE: <https://github.com/TerriaJS/terriajs-server>
- WEB: <https://github.com/TerriaJS/terriajs-server/tree/5.0.0>
- WEB: <https://github.com/TerriaJS/terriajs-server/tree/5.0.0-alpha.2>
