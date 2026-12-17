---
id: "codeql-rb-clear-text-logging-sensitive-data"
title: "Clear-text logging of sensitive information (Ruby)"
aliases:
  - "rb/clear-text-logging-sensitive-data"
  - "CWE-312"
  - "CWE-359"
  - "CWE-532"
codeql:
  id: "rb/clear-text-logging-sensitive-data"
  language: "ruby"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-312"
    - "CWE-359"
    - "CWE-532"
---

# Clear-text logging of sensitive information

Logging sensitive information without encryption or hashing can expose it to an attacker.

| Field | Value |
| --- | --- |
| Query | `rb/clear-text-logging-sensitive-data` |
| Language | Ruby |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-312](https://cwe.mitre.org/data/definitions/312.html), [CWE-359](https://cwe.mitre.org/data/definitions/359.html), [CWE-532](https://cwe.mitre.org/data/definitions/532.html) |
| Tags | `security` |

## Overview

Sensitive information that is stored unencrypted is accessible to an attacker who gains access to the storage.

## Recommendation

Ensure that sensitive information is always encrypted before being stored.

In general, decrypt sensitive information only at the point where it is necessary for it to be used in cleartext.

Be aware that external processes often store the `standard out` and `standard error` streams of the application, causing logged sensitive information to be stored as well.

## Example

The following example code logs user credentials (in this case, their password) to `standard out` in plaintext:

```ruby
require 'Logger'

class UserSession
  @@logger = Logger.new STDOUT

  def login(username, password)
    # ...
    @@logger.info "login with password: #{password})"
  end
end
```

Instead, the credentials should be masked or redacted before logging:

```ruby
require 'Logger'

class UserSession
  @@logger = Logger.new STDOUT

  def login(username, password)
    # ...
    password_escaped = password.sub(/.*/, "[redacted]")
    @@logger.info "login with password: #{password_escaped})"
  end
end
```

## References

- M. Dowd, J. McDonald and J. Schuhm, *The Art of Software Security Assessment*, 1st Edition, Chapter 2 - 'Common Vulnerabilities of Encryption', p. 43. Addison Wesley, 2006.
- M. Howard and D. LeBlanc, *Writing Secure Code*, 2nd Edition, Chapter 9 - 'Protecting Secret Data', p. 299. Microsoft, 2002.
