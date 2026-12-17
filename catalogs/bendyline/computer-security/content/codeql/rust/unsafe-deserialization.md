---
id: "codeql-rust-unsafe-deserialization"
title: "Deserialization of user-controlled data (Rust)"
aliases:
  - "rust/unsafe-deserialization"
  - "CWE-502"
codeql:
  id: "rust/unsafe-deserialization"
  language: "rust"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 9.8
  precision: "high"
  cwes:
    - "CWE-502"
---

# Deserialization of user-controlled data

Deserializing user-controlled data without validation can cause a denial of service and, in some cases, arbitrary code execution. code execution, denial of service, or other harmful effects.

| Field | Value |
| --- | --- |
| Query | `rust/unsafe-deserialization` |
| Language | Rust |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.8 |
| Precision | high |
| Weaknesses | [CWE-502](https://cwe.mitre.org/data/definitions/502.html) |
| Tags | `security` |

## Overview

Deserializing untrusted data without validation can allow an attacker to cause denial of service, consume excessive resources, or in some cases execute arbitrary code. Rust's memory safety mitigates some risks, but deserializing untrusted data with libraries like`serde`, `bincode`, or `rmp-serde` can still lead to panics, excessive memory allocation, or logic bugs. This is especially true when trait objects or polymorphic types are involved.

## Recommendation

Avoid deserializing untrusted data with formats that allow unbounded allocation or polymorphic dispatch. Where possible, prefer formats with schema validation, such as Protocol Buffers, when processing untrusted input. If you do use `serde`, consider:

- Validating input size before deserialization.
- Using `#[serde(deny_unknown_fields)]` to reject unexpected data.
- Avoiding `#[typetag]` or trait object deserialization with untrusted input.
- Using bounded containers (e.g., limiting `Vec` length via custom deserializers).

## Example

In the following example, data from an HTTP request is directly deserialized without any validation. An attacker could send a crafted payload that causes excessive memory allocation or other unintended behavior.

```rust
use serde::Deserialize;

#[derive(Deserialize)]
struct UserData {
    name: String,
    items: Vec<String>,
}

fn handle_request(body: &[u8]) -> UserData {
    // BAD: deserializing user-controlled data without size validation
    serde_json::from_slice(body).unwrap()
}
```

A safer approach validates the input size and uses strict deserialization settings:

```rust
use serde::Deserialize;

const MAX_BODY_SIZE: usize = 1024 * 1024; // 1 MB limit

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct UserData {
    name: String,
    #[serde(deserialize_with = "bounded_vec")]
    items: Vec<String>,
}

fn bounded_vec<'de, D>(deserializer: D) -> Result<Vec<String>, D::Error>
where
    D: serde::Deserializer<'de>,
{
    let v = Vec::<String>::deserialize(deserializer)?;
    if v.len() > 100 {
        return Err(serde::de::Error::custom("too many items"));
    }
    Ok(v)
}

fn handle_request(body: &[u8]) -> Result<UserData, String> {
    // GOOD: validate input size before deserialization, use bounded containers
    if body.len() > MAX_BODY_SIZE {
        return Err("payload too large".to_string());
    }
    serde_json::from_slice(body).map_err(|e| e.to_string())
}
```

## References

- OWASP: [Deserialization of untrusted data](https://community.owasp.org/vulnerabilities/Deserialization_of_untrusted_data).
