---
id: "ghsa-cvcm-96v9-xgwm"
title: "GHSA-cvcm-96v9-xgwm: Apache Wicket: XSS in AjaxNewWindowNotifyingBehavior via the client-supplied window name"
aliases:
  - "GHSA-cvcm-96v9-xgwm"
  - "CVE-2026-82956"
order: 79738897
ghsa:
  id: "GHSA-cvcm-96v9-xgwm"
  severity: "HIGH"
  published: "2026-11-02T00:30:27Z"
  modified: "2026-12-23T19:21:58Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.wicket:wicket-core"
  cwes:
    - "CWE-79"
---

# GHSA-cvcm-96v9-xgwm: Apache Wicket: XSS in AjaxNewWindowNotifyingBehavior via the client-supplied window name

| Field | Value |
| --- | --- |
| Advisory | GHSA-cvcm-96v9-xgwm |
| Aliases | CVE-2026-82956 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:P/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-11-02T00:30:27Z |
| Modified | 2026-12-23T19:21:58Z |
| Reviewed by GitHub | 2026-12-23T19:21:56Z |
| Published by NVD | 2026-11-01T23:17:29Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.apache.wicket:wicket-core` | introduced 8.0.0, fixed 8.20.0 |  |
| Maven | `org.apache.wicket:wicket-core` | introduced 9.0.0, fixed 9.25.0 |  |
| Maven | `org.apache.wicket:wicket-core` | introduced 10.0.0, fixed 10.12.0 |  |

## Details

Improper neutralization of input during web page generation in Apache Wicket.
org.apache.wicket.ajax.AjaxNewWindowNotifyingBehavior notices that a page instance has been opened in a second browser window or tab. It asks the browser for the value of window.name, which reaches the server as the request parameter windowName, and remembers what the browser reported in a field of the behaviour. That field is part of the page's serialized state, so the remembered value stays in the page store for as long as the page instance does.

On every later render of that page instance the behaviour builds the precondition of its Ajax call by substituting the remembered value into a single-quoted JavaScript string literal, and Wicket writes that precondition into the page as raw JavaScript, because the precondition of an Ajax call listener is script supplied by the caller and is emitted without quoting or escaping. Nothing on that path escapes the value. The window name is client-supplied and Wicket applies no validation to it, so a remembered name containing a single quote ends the literal and the rest of it runs as script in the application's origin, every time that page instance is rendered.

An application is affected only where it has explicitly added AjaxNewWindowNotifyingBehavior to a component. No part of the framework installs the behaviour, so an application that does not use it is not affected. The name the behaviour generates for itself, when the browser reports no name at all, is a random UUID and is not client-supplied.

This issue affects Apache Wicket: from 8.0.0 through 8.19.0, from 9.0.0 through 9.24.0, from 10.0.0 through 10.11.0.

Users are recommended to upgrade to version 8.20.0, 9.25.0 or 10.12.0, which fix the issue.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-82956>
- WEB: <https://github.com/apache/wicket/commit/9d23805cd062a8b4a7b31b5b3964ab9a0f82ec7d>
- WEB: <https://github.com/apache/wicket/commit/bb65a164a6fb2774eb841955a78176cbab29d4dd>
- WEB: <https://github.com/apache/wicket/commit/d622df55522678c366293366323effa3888b3836>
- PACKAGE: <https://github.com/apache/wicket>
- WEB: <https://github.com/apache/wicket/releases/tag/rel/wicket-10.12.0>
- WEB: <https://github.com/apache/wicket/releases/tag/rel/wicket-8.20.0>
- WEB: <https://github.com/apache/wicket/releases/tag/rel/wicket-9.25.0>
- WEB: <https://lists.apache.org/thread.html/fs3vdddt9bwshdstj952psj49s5w4vqm>
