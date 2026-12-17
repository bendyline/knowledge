---
id: "codeql-cpp-twice-locked"
title: "Mutex locked twice (C and C++)"
aliases:
  - "cpp/twice-locked"
  - "CWE-764"
  - "CWE-833"
codeql:
  id: "cpp/twice-locked"
  language: "cpp"
  kind: "problem"
  severity: "error"
  securitySeverity: 5
  precision: "low"
  cwes:
    - "CWE-764"
    - "CWE-833"
---

# Mutex locked twice

Calling the lock method of a mutex twice in succession might cause a deadlock.

| Field | Value |
| --- | --- |
| Query | `cpp/twice-locked` |
| Language | C and C++ |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 5.0 |
| Precision | low |
| Weaknesses | [CWE-764](https://cwe.mitre.org/data/definitions/764.html), [CWE-833](https://cwe.mitre.org/data/definitions/833.html) |
| Tags | `security` |

## Overview

Mutexes come in two flavors: recursive and non-recursive. For example, the C++ mutex library provides both `std::mutex` and `std::recursive_mutex`. A non-recursive mutex cannot be locked until it has been unlocked by its previous owner, even if it is already owned by the current thread. Deadlock is often caused by a thread attempting to lock the same mutex twice, usually in a recursive algorithm.

## Recommendation

If a recursive method needs to acquire a lock, then split it into two methods. The first method is public and is responsible for locking and unlocking the mutex. It delegates the rest of the work to a second private method. The second method does not need to lock or unlock the mutex because that is done by the first method.

## Example

In this example, the method `f` is recursive, so it causes a deadlock by attempting to lock the mutex twice.

```cpp
class C {
  std::mutex mutex;
public:
  // BAD: recursion causes deadlock.
  int f(int n) {
    mutex.lock();
    int result = (n == 0) ? 1 : n*f(n-1);
    mutex.unlock();
    return result;
  }
};
```

In this second example, the recursion is delegated to an internal method so the mutex is only locked once.

```cpp
class C {
  std::mutex mutex;
  int f_impl(int n) {
    return (n == 0) ? 1 : n*f_impl(n-1);
  }
public:
  // GOOD: recursion is delegated to f_impl.
  int f(int n) {
    mutex.lock();
    int result = f_impl(n);
    mutex.unlock();
    return result;
  }
};
```

## References
