---
id: "codeql-rb-regexp-injection"
title: "Regular expression injection (Ruby)"
aliases:
  - "rb/regexp-injection"
  - "CWE-1333"
  - "CWE-400"
codeql:
  id: "rb/regexp-injection"
  language: "ruby"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-1333"
    - "CWE-400"
---

# Regular expression injection

User input should not be used in regular expressions without first being escaped. Otherwise, a malicious user may be able to inject an expression that could require exponential time on certain inputs.

| Field | Value |
| --- | --- |
| Query | `rb/regexp-injection` |
| Language | Ruby |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html), [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Tags | `security` |

## Overview

Constructing a regular expression with unsanitized user input is dangerous, since a malicious user may be able to modify the meaning of the expression. In particular, such a user may be able to provide a regular expression fragment that takes exponential time in the worst case, and use that to perform a Denial of Service attack.

## Recommendation

Before embedding user input into a regular expression, use a sanitization function such as `Regexp.escape` to escape meta-characters that have special meaning.

## Example

The following examples construct regular expressions from an HTTP request parameter without sanitizing it first:

```ruby
class UsersController < ActionController::Base
  def first_example
    # BAD: Unsanitized user input is used to construct a regular expression
    regex = /#{ params[:key] }/
  end

  def second_example
    # BAD: Unsanitized user input is used to construct a regular expression
    regex = Regexp.new(params[:key])
  end
end
```

Instead, the request parameter should be sanitized first. This ensures that the user cannot insert characters that have special meanings in regular expressions.

```ruby
class UsersController < ActionController::Base
  def example
    # GOOD: User input is sanitized before constructing the regular expression
    regex = Regexp.new(Regex.escape(params[:key]))
  end
end
```

## References

- OWASP: [Regular expression Denial of Service - ReDoS](https://community.owasp.org/attacks/Regular_expression_Denial_of_Service_-_ReDoS).
- Wikipedia: [ReDoS](https://en.wikipedia.org/wiki/ReDoS).
- Ruby: [Regexp.escape](https://ruby-doc.org/core-3.0.2/Regexp.html#method-c-escape).
