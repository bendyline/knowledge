---
id: "codeql-rust-command-line-injection"
title: "Uncontrolled command line (Rust)"
aliases:
  - "rust/command-line-injection"
  - "CWE-78"
  - "CWE-88"
codeql:
  id: "rust/command-line-injection"
  language: "rust"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 9.8
  precision: "high"
  cwes:
    - "CWE-78"
    - "CWE-88"
---

# Uncontrolled command line

Using externally controlled strings in a command line may allow a malicious user to change the meaning of the command.

| Field | Value |
| --- | --- |
| Query | `rust/command-line-injection` |
| Language | Rust |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.8 |
| Precision | high |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html), [CWE-88](https://cwe.mitre.org/data/definitions/88.html) |
| Tags | `security` |

## Overview

If a system command is built from user-provided data without sufficient sanitization, a user may be able to run malicious commands. An attacker can craft input to change the meaning of the command, potentially gaining control of the system.

## Recommendation

If possible, use hard-coded string literals for commands. If the command must be built from user-provided data, do not pass user input directly to shell commands. Instead, use APIs that accept command arguments as separate parameters (such as `std::process::Command` with individual `.arg()` calls for each argument), which avoids shell interpretation of special characters. If shell execution is necessary, validate and sanitize user input against an allowlist of permitted values.

## Example

In the following example, a command is constructed directly from user-controlled input obtained via an HTTP request. An attacker could supply a malicious value to execute arbitrary commands.

```rust
use std::process::Command;

fn handle_request(user_input: &str) {
    // BAD: user input is passed directly to a shell command
    Command::new("sh")
        .arg("-c")
        .arg(user_input)
        .output()
        .expect("failed to execute");
}
```

A safer approach uses a fixed command with validated arguments, or avoids shell interpretation entirely:

```rust
use std::process::Command;

fn handle_request(filename: &str) {
    // GOOD: user input is checked against an allowlist before passing into a shell command
    let allowed_names = ["report.pdf", "summary.txt", "data.csv"];
    if allowed_names.contains(&filename) {
        Command::new("cat")
            .arg(filename)
            .output()
            .expect("failed to execute");
    }
}
```

## References

- OWASP: [Command Injection](https://owasp.org/www-community/attacks/Command_Injection).
- Wikipedia: [Shell injection](https://en.wikipedia.org/wiki/Code_injection#Shell_injection).
