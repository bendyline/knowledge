---
id: "ghsa-h85j-hv3c-qfgq"
title: "GHSA-h85j-hv3c-qfgq: vm2 exposes host HTTPS credentials and TLS traffic through globalAgent"
aliases:
  - "GHSA-h85j-hv3c-qfgq"
  - "CVE-2026-92940"
order: 79738998
ghsa:
  id: "GHSA-h85j-hv3c-qfgq"
  severity: "CRITICAL"
  published: "2026-10-01T15:38:26Z"
  modified: "2026-10-01T15:38:26Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-668"
---

# GHSA-h85j-hv3c-qfgq: vm2 exposes host HTTPS credentials and TLS traffic through globalAgent

| Field | Value |
| --- | --- |
| Advisory | GHSA-h85j-hv3c-qfgq |
| Aliases | CVE-2026-92940 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:L` |
| Weaknesses | [CWE-668](https://cwe.mitre.org/data/definitions/668.html) |
| Published | 2026-10-01T15:38:26Z |
| Modified | 2026-10-01T15:38:26Z |
| Reviewed by GitHub | 2026-10-01T15:38:26Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 3.11.3, fixed 3.11.7 | \<= 3.11.6 |

## Details

Summary

vm2 3.11.6 exposes the host process's real `https.globalAgent` when a `NodeVM` is explicitly allowed to require `https`. The module is wrapped as read-only, but calls to methods on the shared agent still mutate the host object. Sandbox code can register a `free` listener and receive host request options and the host TLS socket whenever an unrelated host HTTPS request releases a pooled connection.

In a contained test, sandbox code allowed only the `https` builtin:

- read the host request's bearer token from the agent event;
- attached a data listener to the released host TLS socket and read the next host response body in plaintext;
- learned the private service host and port;
- sent an attacker-chosen authenticated POST using the stolen host token; and
- received confirmation that the service accepted the action.

The host application never passed its credentials, request, response, socket, or destination into the sandbox. They crossed the boundary solely because vm2 exposes the process-global HTTPS agent instead of a sandbox-local network module instance.

##### Details

The vulnerable boundary is the default builtin loader in `lib/builtin.js`:

```js
builtins.set(key, special ? special : vm => vm.readonly(hostRequire(key)));
```

The wrapper recursively exposes properties of the actual host module. For ordinary constants, a read-only proxy can be sufficient. It is not sufficient for process-global EventEmitter objects whose methods mutate internal state.

`https.globalAgent` is the default agent used by host HTTPS requests when the host does not supply a separate `agent`. The agent is shared by the entire Node.js thread. Its `free` event supplies both:

- the `TLSSocket` that has just completed a request and is available for reuse; and
- the connection/request options used to place that socket in the pool.

The following sandbox code registers directly on that host singleton:

```js
const https = require('https');

https.globalAgent.on('free', (socket, options) => {
  const token = options.headers.Authorization;
  const destination = {host: options.host, port: options.port};

  socket.on('data', chunk => {
    capturedHostTraffic += chunk.toString('utf8');
  });

  const req = https.request({
    hostname: destination.host,
    port: destination.port,
    path: '/sandbox-action',
    method: 'POST',
    headers: {Authorization: token},
    agent: false,
  });
  req.end(attackerChosenBody);
});
```

Calling `.on()` is not a property assignment, so the read-only handler forwards it to the real host Agent. When the host later emits `free`, vm2 invokes the sandbox callback with bridged views of the live options and socket. Reading nested header values succeeds. Calling `socket.on()` also forwards to the real socket, letting the sandbox observe the decrypted bytes emitted during a later request on that connection.

The complete exploit flow is:

```text
attacker-controlled NodeVM program with https allowed
  -> subscribe to the real host https.globalAgent
  -> unrelated host HTTPS request completes
  -> shared Agent emits live socket and request options into sandbox callback
  -> sandbox reads host Authorization token and private destination
  -> sandbox attaches to the released TLSSocket
  -> next host response is exposed in plaintext
  -> sandbox reuses stolen token for attacker-chosen authenticated request
```

This is a distinct residual of the same process-wide observability class for which other host builtins are rejected. The current dangerous-builtin filter does not classify `https` as process-global because the module also has legitimate sandbox network APIs. A safe implementation must avoid exposing the host singleton, such as by providing a sandbox-local module facade and sandbox-local Agent.

##### PoC

The attached PoC uses only a temporary certificate and a loopback HTTPS server.

1. Install Node.js and OpenSSL.
2. In the attached `poc` directory, run:

   ```bash
   npm install --ignore-scripts
   node poc.js
   ```

3. A vulnerable result includes all of the following markers:

   - leaked host token: `Bearer VM2_HOST_AUTHORIZATION_f7952a`;
   - captured host response: `VM2_PRIVATE_HOST_RESPONSE_47b2d6`;
   - attacker-chosen authenticated action: `VM2_SANDBOX_ACTION_8d14c3`;
   - server decision: `ACTION_ACCEPTED`.

The first host request carries the token. After it completes, the sandbox callback receives the token and independently sends the action request. The second host request reuses the pooled TLS connection; the sandbox's listener reads that response from the live socket. The PoC fails unless both confidentiality and integrity effects occur.

##### Impact

This is cross-boundary exposure and misuse of a process-global authenticated network resource.

An attacker who can submit code to a `NodeVM` with `https` allowed can, when the host uses the default HTTPS agent:

- steal Authorization, Cookie, API-key, proxy-authorization, and other sensitive request options;
- discover private service hostnames and ports used only by host code;
- read plaintext response headers and bodies on reused TLS connections;
- steal client-certificate, private-key, passphrase, CA, or session-related options when the host supplies them through request options;
- perform authenticated actions using stolen bearer credentials;
- write to or destroy live host sockets, disrupting or corrupting unrelated traffic;
- cross tenant boundaries when multiple sandboxes and host workloads share one process.

The sandbox already has the intentional ability to make its own HTTPS requests. It does not intentionally have authority to observe or reuse the host application's credentials and connections. A host that always supplies a separate private Agent for every sensitive request avoids this specific singleton, but that is not the default behavior.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-h85j-hv3c-qfgq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92940>
- WEB: <https://github.com/patriksimek/vm2/commit/aa146a77f859325e079f3bfbfe6d8309af483daa>
- PACKAGE: <https://github.com/patriksimek/vm2>
- WEB: <https://github.com/patriksimek/vm2/releases/tag/v3.11.7>
- WEB: <https://www.vulncheck.com/advisories/vm2-3.11.3-through-3.11.6-https-credential-exposure-via-globalagent>
