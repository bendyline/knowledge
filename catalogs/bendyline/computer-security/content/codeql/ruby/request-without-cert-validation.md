---
id: "codeql-rb-request-without-cert-validation"
title: "Request without certificate validation (Ruby)"
aliases:
  - "rb/request-without-cert-validation"
  - "CWE-295"
codeql:
  id: "rb/request-without-cert-validation"
  language: "ruby"
  kind: "problem"
  severity: "warning"
  securitySeverity: 7.5
  precision: "medium"
  cwes:
    - "CWE-295"
---

# Request without certificate validation

Making a request without certificate validation can allow man-in-the-middle attacks.

| Field | Value |
| --- | --- |
| Query | `rb/request-without-cert-validation` |
| Language | Ruby |
| Kind | problem |
| Severity | warning |
| Security severity (CVSS-style) | 7.5 |
| Precision | medium |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Tags | `security` |

## Overview

Certificate validation is the standard authentication method of a secure TLS connection. Without it, there is no guarantee about who the other party of a TLS connection is, making man-in-the-middle attacks more likely to occur.

When testing software that uses TLS connections, it may be useful to disable the certificate validation temporarily. But disabling it in production environments is strongly discouraged, unless an alternative method of authentication is used.

## Recommendation

Do not disable certificate validation for TLS connections.

## Example

The following example shows an HTTPS connection that makes a GET request to a remote server. But the connection is not secure since the `verify_mode` option of the connection is set to `OpenSSL::SSL::VERIFY_NONE`. As a consequence, anyone can impersonate the remote server.

```ruby
require "net/https"
require "uri"

uri = URI.parse "https://example.com/"
http = Net::HTTP.new uri.host, uri.port
http.use_ssl = true
http.verify_mode = OpenSSL::SSL::VERIFY_NONE
request = Net::HTTP::Get.new uri.request_uri
puts http.request(request).body
```

To make the connection secure, the `verify_mode` option should have its default value, or be explicitly set to `OpenSSL::SSL::VERIFY_PEER`.

## References

- Wikipedia: [Transport Layer Security (TLS)](https://en.wikipedia.org/wiki/Transport_Layer_Security)
- Wikipedia: [Man-in-the-middle attack](https://en.wikipedia.org/wiki/Man-in-the-middle_attack)
- Ruby-doc: [Net:\:HTTP](https://ruby-doc.org/stdlib-3.0.2/libdoc/net/http/rdoc/Net/HTTP.html)
