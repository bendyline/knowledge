---
id: "codeql-rust-ctor-initialization"
title: "Bad 'ctor' initialization (Rust)"
aliases:
  - "rust/ctor-initialization"
  - "CWE-696"
  - "CWE-665"
codeql:
  id: "rust/ctor-initialization"
  language: "rust"
  kind: "path-problem"
  severity: "error"
  precision: "high"
  cwes:
    - "CWE-696"
    - "CWE-665"
---

# Bad 'ctor' initialization

Calling functions in the Rust std library from a ctor or dtor function is not safe.

| Field | Value |
| --- | --- |
| Query | `rust/ctor-initialization` |
| Language | Rust |
| Kind | path-problem |
| Severity | error |
| Precision | high |
| Weaknesses | [CWE-696](https://cwe.mitre.org/data/definitions/696.html), [CWE-665](https://cwe.mitre.org/data/definitions/665.html) |
| Tags | `reliability`, `correctness` |

## Overview

Calling functions and methods in the Rust `std` library from a `#[ctor]` or `#[dtor]` function is not safe. This is because the `std` library only guarantees stability and portability between the beginning and the end of `main`, whereas `#[ctor]` functions are called before `main`, and `#[dtor]` functions are called after it.

## Recommendation

Do not call any part of the `std` library from a `#[ctor]` or `#[dtor]` function. Instead either:

- Move the code to a different location, such as inside your program's `main` function.
- Rewrite the code using an alternative library.

## Example

In the following example, a `#[ctor]` function uses the `println!` macro which calls `std` library functions. This may cause unexpected behavior at runtime.

```rust
#[ctor::ctor]
fn bad_example() {
    println!("Hello, world!"); // BAD: the println! macro calls std library functions
}
```

The issue can be fixed by replacing `println!` with something that does not rely on the `std` library. In the fixed code below, we used the `libc_println!` macro from the `libc-print` library:

```rust
#[ctor::ctor]
fn good_example() {
    libc_print::libc_println!("Hello, world!"); // GOOD: libc-print does not use the std library
}
```

## References

- GitHub: [rust-ctor - Warnings](https://github.com/mmastrac/rust-ctor?tab=readme-ov-file#warnings).
- Rust Programming Language: [Crate std - Use before and after main()](https://doc.rust-lang.org/std/#use-before-and-after-main).
