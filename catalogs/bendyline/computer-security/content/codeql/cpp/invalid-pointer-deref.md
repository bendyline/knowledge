---
id: "codeql-cpp-invalid-pointer-deref"
title: "Invalid pointer dereference (C and C++)"
aliases:
  - "cpp/invalid-pointer-deref"
  - "CWE-119"
  - "CWE-125"
  - "CWE-193"
  - "CWE-787"
codeql:
  id: "cpp/invalid-pointer-deref"
  language: "cpp"
  kind: "path-problem"
  severity: "error"
  securitySeverity: 9.3
  precision: "medium"
  cwes:
    - "CWE-119"
    - "CWE-125"
    - "CWE-193"
    - "CWE-787"
---

# Invalid pointer dereference

Dereferencing an out-of-bounds pointer is undefined behavior and may lead to security vulnerabilities.

| Field | Value |
| --- | --- |
| Query | `cpp/invalid-pointer-deref` |
| Language | C and C++ |
| Kind | path-problem |
| Severity | error |
| Security severity (CVSS-style) | 9.3 |
| Precision | medium |
| Weaknesses | [CWE-119](https://cwe.mitre.org/data/definitions/119.html), [CWE-125](https://cwe.mitre.org/data/definitions/125.html), [CWE-193](https://cwe.mitre.org/data/definitions/193.html), [CWE-787](https://cwe.mitre.org/data/definitions/787.html) |
| Tags | `reliability`, `security` |

## Overview

The program performs an out-of-bounds read or write operation, which can cause program instability. In addition, attackers may take advantage of the situation, and implement techniques to use this vulnerability to execute arbitrary code.

## Recommendation

Ensure that pointer dereferences are properly guarded to ensure that they cannot be used to read or write past the end of the allocation.

## Example

The first example allocates a buffer of size `size` and creates a local variable that stores the location that is one byte past the end of the allocation. This local variable is then dereferenced, which results in an out-of-bounds write. The second example subtracts one from the `end` variable before dereferencing it. This subtraction ensures that the write correctly updates the final byte of the allocation.

```cpp
void *malloc(unsigned);
unsigned get_size();
void write_data(const unsigned char*, const unsigned char*);

int main(int argc, char* argv[]) {
  unsigned size = get_size();
  
  {
    unsigned char *begin = (unsigned char*)malloc(size);
    if(!begin) return -1;

    unsigned char* end = begin + size;
    write_data(begin, end);
    *end = '\0'; // BAD: Out-of-bounds write
  }

  {
    unsigned char *begin = (unsigned char*)malloc(size);
    if(!begin) return -1;

    unsigned char* end = begin + size;
    write_data(begin, end);
    *(end - 1) = '\0'; // GOOD: writing to the last byte
  }

}
```

## References

- CERT C Coding Standard: [ARR30-C. Do not form or use out-of-bounds pointers or array subscripts](https://wiki.sei.cmu.edu/confluence/display/c/ARR30-C.+Do+not+form+or+use+out-of-bounds+pointers+or+array+subscripts).
- OWASP: [Buffer Overflow](https://owasp.org/www-community/vulnerabilities/Buffer_Overflow).
