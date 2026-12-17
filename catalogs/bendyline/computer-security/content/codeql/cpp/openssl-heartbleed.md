---
id: "codeql-cpp-openssl-heartbleed"
title: "Use of a version of OpenSSL with Heartbleed (C and C++)"
aliases:
  - "cpp/openssl-heartbleed"
  - "CWE-327"
  - "CWE-788"
codeql:
  id: "cpp/openssl-heartbleed"
  language: "cpp"
  kind: "problem"
  severity: "error"
  securitySeverity: 7.5
  precision: "very-high"
  cwes:
    - "CWE-327"
    - "CWE-788"
---

# Use of a version of OpenSSL with Heartbleed

Using an old version of OpenSSL can allow remote attackers to retrieve portions of memory.

| Field | Value |
| --- | --- |
| Query | `cpp/openssl-heartbleed` |
| Language | C and C++ |
| Kind | problem |
| Severity | error |
| Security severity (CVSS-style) | 7.5 |
| Precision | very-high |
| Weaknesses | [CWE-327](https://cwe.mitre.org/data/definitions/327.html), [CWE-788](https://cwe.mitre.org/data/definitions/788.html) |
| Tags | `security` |

## Overview

Earlier versions of the popular OpenSSL library suffer from a buffer overflow in its "heartbeat" code. Because of the location of the problematic code, this vulnerability is often called "Heartbleed".

Software that includes a copy of OpenSSL should be sure to use a current version of the library. If it uses an older version, it will be vulnerable to any network site it connects with.

## Recommendation

Upgrade to the latest version of OpenSSL. This problem was fixed in version 1.0.1g.

## Example

The following code is present in earlier versions of OpenSSL. The `payload` variable is the number of bytes that should be copied from the request back into the response. The call to `memcpy` does this copy. The problem is that `payload` is supplied as part of the remote request, and there is no code that checks the size of it. If the caller supplies a very large value, then the `memcpy` call will copy memory that is outside the request packet.

```c
int
tls1_process_heartbeat(SSL *s)
    {
    unsigned char *p = &s->s3->rrec.data[0], *pl;
    unsigned short hbtype;
    unsigned int payload;
 
    /* ... */
 
    hbtype = *p++;
    n2s(p, payload);
    pl = p;
 
    /* ... */
 
    if (hbtype == TLS1_HB_REQUEST)
            {
            /* ... */
            memcpy(bp, pl, payload);  // BAD: overflow here
            /* ... */
            }
 
 
    /* ... */
 
    }
```

## References

- Common Vulnerabilities and Exposures: [CVE-2014-0160](https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2014-0160).
- OpenSSL News: [OpenSSL Security Advisory \[07 Apr 2014\]](https://www.openssl.org/news/secadv_20140407.txt).
