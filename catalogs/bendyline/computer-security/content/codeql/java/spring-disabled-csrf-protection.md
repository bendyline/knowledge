---
id: "codeql-java-spring-disabled-csrf-protection"
title: "Disabled Spring CSRF protection (Java and Kotlin)"
aliases:
  - "java/spring-disabled-csrf-protection"
  - "CWE-352"
codeql:
  id: "java/spring-disabled-csrf-protection"
  language: "java"
  kind: "problem"
  severity: "error"
  securitySeverity: 8.8
  precision: "high"
  cwes:
    - "CWE-352"
---

# Disabled Spring CSRF protection

Disabling CSRF protection makes the application vulnerable to a Cross-Site Request Forgery (CSRF) attack.

| Field | Value |
| --- | --- |
| Query | `java/spring-disabled-csrf-protection` |
| Language | Java and Kotlin |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 8.8 |
| Precision | high |
| Weaknesses | [CWE-352](https://cwe.mitre.org/data/definitions/352.html) |
| Tags | `security` |

## Overview

Cross-site request forgery (CSRF) is a type of vulnerability in which an attacker is able to force a user to carry out an action that the user did not intend.

The attacker tricks an authenticated user into submitting a request to the web application. Typically, this request will result in a state change on the server, such as changing the user's password. The request can be initiated when the user visits a site controlled by the attacker. If the web application relies only on cookies for authentication, or on other credentials that are automatically included in the request, then this request will appear as legitimate to the server.

## Recommendation

When you use Spring, Cross-Site Request Forgery (CSRF) protection is enabled by default. Spring's recommendation is to use CSRF protection for any request that could be processed by a browser client by normal users.

## Example

The following example shows the Spring Java configuration with CSRF protection disabled. This type of configuration should only be used if you are creating a service that is used only by non-browser clients.

```java
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;

@EnableWebSecurity
@Configuration
public class WebSecurityConfig extends WebSecurityConfigurerAdapter {
  @Override
  protected void configure(HttpSecurity http) throws Exception {
    http
      .csrf(csrf ->
        // BAD - CSRF protection shouldn't be disabled
        csrf.disable() 
      );
  }
}
```

## References

- OWASP: [Cross Site Request Forgery (CSRF)](https://www.owasp.org/index.php/Cross-Site_Request_Forgery_%28CSRF%29).
- Spring Security Reference: [Cross Site Request Forgery (CSRF)](https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html).
