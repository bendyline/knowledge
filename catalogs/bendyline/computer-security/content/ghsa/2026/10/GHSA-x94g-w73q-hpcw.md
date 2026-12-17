---
id: "ghsa-x94g-w73q-hpcw"
title: "GHSA-x94g-w73q-hpcw: dd-trace: ReDOS in URL query string obfuscation"
aliases:
  - "GHSA-x94g-w73q-hpcw"
  - "CVE-2026-116693"
order: 79738972
ghsa:
  id: "GHSA-x94g-w73q-hpcw"
  severity: "HIGH"
  published: "2026-10-27T21:07:25Z"
  modified: "2026-10-27T21:07:25Z"
  ecosystems:
    - "npm"
  packages:
    - "dd-trace"
  cwes:
    - "CWE-1333"
---

# GHSA-x94g-w73q-hpcw: dd-trace: ReDOS in URL query string obfuscation

| Field | Value |
| --- | --- |
| Advisory | GHSA-x94g-w73q-hpcw |
| Aliases | CVE-2026-116693 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html) |
| Published | 2026-10-27T21:07:25Z |
| Modified | 2026-10-27T21:07:25Z |
| Reviewed by GitHub | 2026-10-27T21:07:25Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | dd-trace | introduced 2.0.0, fixed 5.131.1 |  |
| npm | dd-trace | introduced 6.0.0, fixed 6.20.1 |  |

## Details

##### Summary

A regular expression used to obfuscate URL query strings can consume excessive CPU when processing certain attacker-controlled input. This can stall request processing and cause denial of service in applications using affected HTTP tracing integrations.

##### Details

The default query-string obfuscation pattern can exhibit excessive backtracking. The pattern is applied synchronously when recording HTTP URL metadata, allowing query-string processing to occupy application resources for an extended period.

As a workaround, set DD_TRACE_OBFUSCATION_QUERY_STRING_REGEXP to the fixed regex below, then restart the application.

```
DD_TRACE_OBFUSCATION_QUERY_STRING_REGEXP='(?:(?:"|%22)?)(?:(?:old[-_]?|new[-_]?)?p(?:ass)?w(?:or)?d(?:1|2)?|pass(?:[-_]?phrase)?|secret|(?:api[-_]?|private[-_]?|public[-_]?|access[-_]?|secret[-_]?|app(?:lication)?[-_]?)key(?:[-_]?id)?|token|consumer[-_]?(?:id|key|secret)|sign(?:ed|ature)?|auth(?:entication|orization)?)(?:(?:\s|%20)*(?:=|%3D)[^&]+|(?:"|%22)(?:\s|%20)*(?::|%3A)(?:\s|%20)*(?:"|%22)(?:%2[^2]|%[^2]|[^"%])+(?:"|%22))|(?:bearer(?:\s|%20)+[a-z0-9._\-]+|token(?::|%3A)[a-z0-9]{13}|gh[opsu]_[0-9a-zA-Z]{36}|(?:(?<![\w-])|(?<=%[0-9a-f]{2}))ey[I-L][\w-]+(?:=|%3D)*\.ey[I-L][\w-]+(?:=|%3D)*(?:\.(?:[\w.+/=-]|%3D|%2F|%2B)+)?|-{5}BEGIN(?:[a-z\s]|%20)+PRIVATE(?:\s|%20)KEY-{5}[^\-]+-{5}END(?:[a-z\s]|%20)+PRIVATE(?:\s|%20)KEY(?:-{5})?(?:\n|%0A)?|(?:ssh-(?:rsa|dss)|ecdsa-[a-z0-9]+-[a-z0-9]+)(?:\s|%20|%09)+(?:[a-z0-9/.+]|%2F|%5C|%2B){100,}(?:=|%3D)*(?:(?:\s|%20|%09)+[a-z0-9._-]+)?)'
```

##### Proof of concept

Detailed triggering inputs and reproduction steps are omitted from this advisory. The patched version includes regression coverage for the affected behavior.

##### Impact

Regular expression denial of service (ReDoS) affecting applications that process attacker-controlled URL query strings through the vulnerable obfuscation pattern. Successful exploitation can cause excessive CPU consumption, prolonged request latency, and service unavailability.

The vulnerable processing is enabled by default for affected HTTP integrations that include query strings in URL span tags.

## References

- WEB: <https://github.com/DataDog/dd-trace-js/security/advisories/GHSA-x94g-w73q-hpcw>
- WEB: <https://github.com/DataDog/dd-trace-js/pull/10675>
- WEB: <https://github.com/DataDog/dd-trace-js/commit/5eeee790c93036a50549056fc890028cb4c86b1b>
- WEB: <https://github.com/DataDog/dd-trace-js/commit/cf4e68a45fa1442c9850f2086c81901258e821b8>
- PACKAGE: <https://github.com/DataDog/dd-trace-js>
- WEB: <https://github.com/DataDog/dd-trace-js/releases/tag/v5.131.1>
- WEB: <https://github.com/DataDog/dd-trace-js/releases/tag/v6.20.1>
