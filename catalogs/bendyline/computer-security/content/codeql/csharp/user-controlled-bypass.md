---
id: "codeql-cs-user-controlled-bypass"
title: "User-controlled bypass of sensitive method (C#)"
aliases:
  - "cs/user-controlled-bypass"
  - "CWE-807"
  - "CWE-247"
  - "CWE-350"
codeql:
  id: "cs/user-controlled-bypass"
  language: "csharp"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "high"
  cwes:
    - "CWE-807"
    - "CWE-247"
    - "CWE-350"
---

# User-controlled bypass of sensitive method

User-controlled bypassing of sensitive methods may allow attackers to avoid passing through authentication systems.

| Field | Value |
| --- | --- |
| Query | `cs/user-controlled-bypass` |
| Language | C# |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | high |
| Weaknesses | [CWE-807](https://cwe.mitre.org/data/definitions/807.html), [CWE-247](https://cwe.mitre.org/data/definitions/247.html), [CWE-350](https://cwe.mitre.org/data/definitions/350.html) |
| Tags | `security` |

## Overview

Many C# constructs enable code statements to be executed conditionally, for example, `if` statements and `for` statements. If the statements contain important authentication or login code, and user-controlled data determines whether or not the code is executed, an attacker may be able to bypass security systems.

## Recommendation

Never decide whether to authenticate a user based on data that may be controlled by that user. If necessary, ensure that the data is validated extensively when it is input before any authentication checks are performed.

It is still possible to have a system that "remembers" users, thus not requiring the user to login on every interaction. For example, personalization settings can be applied without authentication because this is not sensitive information. However, users should be allowed to take sensitive actions only when they have been fully authenticated.

## Example

This example shows two ways of deciding whether to authenticate a user. The first way shows a decision that is based on the value of a cookie. Cookies can be easily controlled by the user, and so this allows a user to become authenticated without providing valid credentials. The second, more secure way shows a decision that is based on looking up the user in a security database.

```csharp
public boolean doLogin(HttpCookie adminCookie, String user, String password)
{

    // BAD: login is executed only if the value of 'adminCookie' is 'false',
    // but 'adminCookie' is controlled by the user
    if (adminCookie.Value == "false")
        return login(user, password);

    return true;
}

public boolean doLogin(HttpCookie adminCookie, String user, String password)
{
    // GOOD: use server-side information based on the credentials to decide
    // whether user has privileges
    bool isAdmin = queryDbForAdminStatus(user, password);
    if (!isAdmin)
        return login(user, password);

    return true;
}
```

## References
