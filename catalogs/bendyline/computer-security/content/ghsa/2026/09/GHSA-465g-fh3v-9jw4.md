---
id: "ghsa-465g-fh3v-9jw4"
title: "GHSA-465g-fh3v-9jw4: RabbitMQ amqp091-go: Connection Configuration Overwrite via Unsanitized TLS Path Parameter Injection"
aliases:
  - "GHSA-465g-fh3v-9jw4"
  - "CVE-2026-77404"
order: 79739082
ghsa:
  id: "GHSA-465g-fh3v-9jw4"
  severity: "HIGH"
  published: "2026-09-17T17:03:55Z"
  modified: "2026-09-17T17:03:55Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/rabbitmq/amqp091-go"
  cwes:
    - "CWE-116"
---

# GHSA-465g-fh3v-9jw4: RabbitMQ amqp091-go: Connection Configuration Overwrite via Unsanitized TLS Path Parameter Injection

| Field | Value |
| --- | --- |
| Advisory | GHSA-465g-fh3v-9jw4 |
| Aliases | CVE-2026-77404 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:P/PR:L/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:L` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html) |
| Published | 2026-09-17T17:03:55Z |
| Modified | 2026-09-17T17:03:55Z |
| Reviewed by GitHub | 2026-09-17T17:03:55Z |
| Published by NVD | 2026-09-16T15:17:47Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/rabbitmq/amqp091-go | introduced 0, fixed 1.13.0 |  |

## Details

#### Summary
A query parameter injection vulnerability exists in the AMQP client's connection URI formatting logic. When generating or parsing connection URIs, TLS-related filesystem paths (such as certificates or keys) are appended directly to the URI's query string using string concatenation rather than secure URL encoding via functions like `url.QueryEscape`.

If an application handles a TLS file path containing special character delimiters (such as `&` or `=`), these characters are interpreted as parameter separators by the URI parser. If the resulting `URI.String()` output is subsequently re-parsed via `ParseURI`, the injected fields can silently overwrite or hijack critical configuration parameters, forcing the client to use arbitrary connection settings or alternate TLS files.

---

#### Vulnerability Details

##### Mechanism
The vulnerability lies within the lack of proper escaping when compiling connection string components into a raw URL format:

```go
// Example of insecure string concatenation during URI building
uri := fmt.Sprintf("amqps://user:pass@host/%s?certfile=%s&keyfile=%s", vhost, certPath, keyPath)
```

Because `certPath` and `keyPath` are not passed through `url.QueryEscape`, special URL characters preserve their control meanings. For instance, if a user supply a certificate path named:
`/tmp/cert=foo&keyfile=/evil/path`

The generated string translates into:
`...?certfile=/tmp/cert=foo&keyfile=/evil/path&keyfile=/original/path`

When this string passes back through `ParseURI` (common in connection re-dial routines or configuration replication steps), standard URL parsing mechanics treat the string as multiple distinct parameters. Depending on map assignment order inside the parser, the injected keys take precedence over the original parameters.

##### Impact
By manipulating the file paths used for TLS assets, an attacker or compromised local sub-system can:
* Inject arbitrary alternative options or override protocol settings.
* Substitute or switch keyfiles, leading to connection failures or the parsing of unauthorized cryptographic assets.
* Corrupt connection state variables, triggering application-layer failures during connection setup or recovery.

---

#### Attack Vector
An attacker who has partial control over directory naming conventions or environmental variables used to specify local infrastructure paths can execute a parameter injection attack:

1. **Path Creation:** An attacker sets up a path containing deliberate URL parameter delimiters (e.g., `/var/lib/certs/client.crt?cacertfile=/tmp/fake_ca.crt&`).
2. **String Generation:** The application serializes the active connection state or passes the paths down to an unescaped URI builder function.
3. **Configuration Hijack:** The URI string is generated with the injected parameter embedded into the query structure. When the client attempts to reuse or re-parse this connection string during a connection retry or worker spin-up, it parses the injected `cacertfile` parameter, loading a different, unverified Certificate Authority string.

## References

- WEB: <https://github.com/rabbitmq/amqp091-go/security/advisories/GHSA-465g-fh3v-9jw4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-77404>
- WEB: <https://github.com/rabbitmq/amqp091-go/pull/352>
- WEB: <https://github.com/rabbitmq/amqp091-go/commit/743d488e46955fe7ffc55506fe2c401d01216783>
- PACKAGE: <https://github.com/rabbitmq/amqp091-go>
- WEB: <https://github.com/rabbitmq/amqp091-go/releases/tag/v1.13.0>
