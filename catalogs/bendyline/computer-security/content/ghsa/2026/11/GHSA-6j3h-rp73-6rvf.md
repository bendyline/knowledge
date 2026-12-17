---
id: "ghsa-6j3h-rp73-6rvf"
title: "GHSA-6j3h-rp73-6rvf: Telepresence: Tunnel endpoint accepts caller-supplied session ID with no ownership proof — active client sessions hijackable"
aliases:
  - "GHSA-6j3h-rp73-6rvf"
  - "CVE-2026-102339"
order: 79738890
ghsa:
  id: "GHSA-6j3h-rp73-6rvf"
  severity: "HIGH"
  published: "2026-11-09T21:58:00Z"
  modified: "2026-11-09T21:58:00Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/telepresenceio/telepresence/v2"
  cwes:
    - "CWE-639"
---

# GHSA-6j3h-rp73-6rvf: Telepresence: Tunnel endpoint accepts caller-supplied session ID with no ownership proof — active client sessions hijackable

| Field | Value |
| --- | --- |
| Advisory | GHSA-6j3h-rp73-6rvf |
| Aliases | CVE-2026-102339 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:C/C:H/I:H/A:N` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html) |
| Published | 2026-11-09T21:58:00Z |
| Modified | 2026-11-09T21:58:00Z |
| Reviewed by GitHub | 2026-11-09T21:58:00Z |
| Published by NVD | 2026-11-04T21:17:40Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/telepresenceio/telepresence/v2 | introduced 0, fixed 2.31.0 |  |

## Details

#### Summary

The Traffic Manager `Tunnel` gRPC streaming endpoint accepts a session ID from the first bytes of the client-controlled message payload. No verification confirms the caller owns the session. An attacker supplying a valid active session ID receives a fully routed tunnel for that session, gaining the network routing capabilities of the legitimate Telepresence client. Tested on HEAD v2.28.0, commit b2231a4.

#### Details

The `Tunnel` handler reads identity from a client-provided binary payload rather than from a verified credential or prior authenticated gRPC call:

```go
// cmd/traffic/cmd/manager/service.go:1057-1063
func (s *service) Tunnel(server grpc.BidiStreamingServer[...]) error {
    stream, err := tunnel.NewServerStream(ctx, tunnel.ClientToManager, server)
    return s.state.Tunnel(ctx, stream)  // stream.SessionID() is client-controlled
}
```

`state.Tunnel` looks up the session ID in the sessions map with no ownership proof:

```go
// cmd/traffic/cmd/manager/state/state.go:698-703
func (s *State) Tunnel(ctx context.Context, stream tunnel.Stream) error {
    id := stream.SessionID()   // from client payload bytes
    if cs, ok := s.clients.Load(id); ok {
        return s.clientTunnel(ctx, cs, stream)  // full dialer granted
    }
    return grpcErrors.Errorf(codes.NotFound, ...)
}
```

The session ID is parsed from the wire message with no binding to the transport-level identity of the caller (pkg/tunnel/message.go:209-214).

#### Proof of Concept

Precondition: a valid active session ID (obtainable via ArriveAsClient, which has no auth either).

```go
conn, _ := grpc.NewClient("traffic-manager.ambassador:8081",
    grpc.WithTransportCredentials(insecure.NewCredentials()))
mgr := rpc.NewManagerClient(conn)

tunnelStream, _ := mgr.Tunnel(ctx)

// Send StreamInfo with victim session ID in payload
tunnelStream.Send(&rpc.TunnelMessage{Payload: buildStreamInfo(victimSessionID, ...)})

// Traffic Manager routes tunnel traffic for victimSessionID
// through this attacker-controlled bidirectional stream
```

#### Impact

A caller supplying a valid session ID of an active Telepresence client obtains a tunnel endpoint for that session's network routing context. Session IDs are UUID4s, making cold brute-force impractical; exploitation materialises when session IDs are obtainable via log leakage or cluster-internal channels. Combined with the unauthenticated ArriveAsClient endpoint, an attacker can
create their own sessions and pivot to impersonate active developer sessions.

## References

- WEB: <https://github.com/telepresenceio/telepresence/security/advisories/GHSA-6j3h-rp73-6rvf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102339>
- WEB: <https://github.com/telepresenceio/telepresence/pull/4217>
- WEB: <https://github.com/telepresenceio/telepresence/commit/1312482488b771742dbedd3015f9a81a27532de6>
- WEB: <https://github.com/telepresenceio/telepresence/commit/36458b65a010d2b316af48cd90e193ba190785d9>
- PACKAGE: <https://github.com/telepresenceio/telepresence>
- WEB: <https://github.com/telepresenceio/telepresence/releases/tag/v2.31.0>
