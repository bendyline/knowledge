---
id: "ghsa-cwm5-jh59-mwxr"
title: "GHSA-cwm5-jh59-mwxr: Twisted: Unauthenticated Remote Denial of Service in the Twisted conch Telnet Transport via an Unbounded Subnegotiation Buffer"
aliases:
  - "GHSA-cwm5-jh59-mwxr"
  - "CVE-2026-115778"
order: 79738976
ghsa:
  id: "GHSA-cwm5-jh59-mwxr"
  severity: "HIGH"
  published: "2026-10-23T20:45:26Z"
  modified: "2026-10-23T20:45:26Z"
  ecosystems:
    - "PyPI"
  packages:
    - "Twisted"
  cwes:
    - "CWE-400"
    - "CWE-770"
---

# GHSA-cwm5-jh59-mwxr: Twisted: Unauthenticated Remote Denial of Service in the Twisted conch Telnet Transport via an Unbounded Subnegotiation Buffer

| Field | Value |
| --- | --- |
| Advisory | GHSA-cwm5-jh59-mwxr |
| Aliases | CVE-2026-115778 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-23T20:45:26Z |
| Modified | 2026-10-23T20:45:26Z |
| Reviewed by GitHub | 2026-10-23T20:45:26Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | Twisted | introduced 0, fixed 26.10.0rc1 | \<= 26.4.0 |

## Details

#### Summary

An allocation-without-limits vulnerability (CWE-770) in the Twisted conch telnet transport lets any unauthenticated remote peer exhaust server memory over a single connection. When the peer opens a telnet subnegotiation with `IAC SB` and then streams bytes without ever sending the `IAC SE` terminator, every byte is appended to a per-connection buffer that has no maximum length. The buffer persists across reads and is released only on the terminator the attacker withholds, so it grows without bound until the process is killed.

#### Details

The option-negotiation state machine in `Telnet.dataReceived` enters the `subnegotiation` state on `IAC SB` and sets an empty command list. In that state every non-`IAC` byte is appended to the list with no length check:

```python
# src/twisted/conch/telnet.py  (Telnet.dataReceived)
elif self.state == "subnegotiation":
    if b == IAC:
        self.state = "subnegotiation-escaped"
    else:
        self.commands.append(b)      # unbounded: no len(self.commands) check
```

`self.commands` is an instance attribute that persists across `dataReceived` calls and is deleted only when `IAC SE` completes the subnegotiation. Negotiation runs at the transport layer before authentication, and the bytes are consumed inside `dataReceived` before any application callback, so an application cannot impose a bound. Twisted caps other parser buffers, for example `NetstringReceiver.MAX_LENGTH`, but not this one.

Affected product: Twisted, `twisted.conch.telnet` transport
Affected versions: confirmed against 26.4.0

#### PoC

On any endpoint that exposes the Twisted telnet transport, such as the Twisted manhole telnet service, open one connection and send the two bytes `IAC SB` (`0xFF 0xFA`), then stream any non-`0xFF` bytes continuously and never send the `IAC SE` terminator (`0xFF 0xF0`). No credentials are required, because option negotiation runs before authentication.

Every byte is appended to the per-connection subnegotiation buffer with no maximum, and the buffer is released only by the terminator the attacker withholds, so it grows for the life of the connection. Because each byte is retained as a separate element the memory consumed is several times the traffic sent, so a modest-bandwidth peer, or several such connections, drives the process to memory exhaustion.

#### Impact

This is an unauthenticated remote denial of service (CWE-770, CWE-400) by memory exhaustion. A single connection grows an in-memory buffer without bound at a cost proportional to the bytes sent, amplified by per-byte object overhead, until the operating system kills the server and every service it hosts. There is no confidentiality or integrity impact and no code execution. The affected surface is any deployment that exposes a Twisted telnet or manhole transport to untrusted peers.

## References

- WEB: <https://github.com/twisted/twisted/security/advisories/GHSA-cwm5-jh59-mwxr>
- WEB: <https://github.com/twisted/twisted/pull/12750>
- WEB: <https://github.com/twisted/twisted/commit/073ba878c6c07d569cb61abc5ae76d46eff1b529>
- WEB: <https://github.com/twisted/twisted/commit/5d91cc66a3591faba758a80a1479e0103602facc>
- PACKAGE: <https://github.com/twisted/twisted>
- WEB: <https://github.com/twisted/twisted/releases/tag/twisted-26.10.0rc1>
