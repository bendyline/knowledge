---
id: "ghsa-pcrw-h46h-c93h"
title: "GHSA-pcrw-h46h-c93h: Mongoose: sanitizeFilter not applied on countDocuments"
aliases:
  - "GHSA-pcrw-h46h-c93h"
  - "CVE-2026-125120"
order: 79738889
ghsa:
  id: "GHSA-pcrw-h46h-c93h"
  severity: "CRITICAL"
  published: "2026-11-10T19:37:32Z"
  modified: "2026-11-10T19:37:32Z"
  ecosystems:
    - "npm"
  packages:
    - "mongoose"
  cwes:
    - "CWE-943"
---

# GHSA-pcrw-h46h-c93h: Mongoose: sanitizeFilter not applied on countDocuments

| Field | Value |
| --- | --- |
| Advisory | GHSA-pcrw-h46h-c93h |
| Aliases | CVE-2026-125120 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-943](https://cwe.mitre.org/data/definitions/943.html) |
| Published | 2026-11-10T19:37:32Z |
| Modified | 2026-11-10T19:37:32Z |
| Reviewed by GitHub | 2026-11-10T19:37:32Z |
| Published by NVD | 2026-11-09T23:17:22Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | mongoose | introduced 0, fixed 6.13.11 |  |
| npm | mongoose | introduced 7.0.0, fixed 7.8.12 |  |
| npm | mongoose | introduced 8.0.0, fixed 8.24.3 |  |
| npm | mongoose | introduced 9.0.0, fixed 9.9.2 |  |

## Details

##### Impact

`sanitizeFilter` is Mongoose's mechanism for protecting against query selector injection attacks. In older versions of Mongoose, `sanitizeFilter` was not applied for `countDocuments()` queries.

##### Patches

Patches have been released for all supported Mongoose major release lines. Please upgrade to the following versions depending on which major version of Mongoose applications are using.

1. `^9.9.2`
2. `^8.24.3`
3. `^7.8.12`
4. `^6.13.11`

##### Workarounds

Middleware:

```javascript
mongoose.plugin(function() {
  schema.pre('countDocuments', function() {
    // This will always apply `sanitizeFilter` on `countDocuments`
    mongoose.sanitizeFilter(this.getFilter());
  });
});
```

## References

- WEB: <https://github.com/Automattic/mongoose/security/advisories/GHSA-pcrw-h46h-c93h>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-125120>
- WEB: <https://github.com/Automattic/mongoose/commit/7e912af3fac52cb0eea4cd71e24d65318916831a>
- WEB: <https://github.com/Automattic/mongoose/commit/8b10d5760bb181f5bf5d01495cde161c8aed0557>
- WEB: <https://github.com/Automattic/mongoose/commit/b1df045aab076b740fdaec14a15a44c694b85b7d>
- WEB: <https://github.com/Automattic/mongoose/commit/b5003d3915db1cf9209c38a4b93cf3a92cddd710>
- PACKAGE: <https://github.com/Automattic/mongoose>
- WEB: <https://github.com/Automattic/mongoose/releases/tag/6.13.11>
- WEB: <https://github.com/Automattic/mongoose/releases/tag/7.8.12>
- WEB: <https://github.com/Automattic/mongoose/releases/tag/8.24.3>
- WEB: <https://github.com/Automattic/mongoose/releases/tag/9.9.2>
