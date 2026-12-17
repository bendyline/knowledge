---
id: "ghsa-5w5g-j6hw-6p8f"
title: "GHSA-5w5g-j6hw-6p8f: OSAC operator: Kubeconfig credential-plugin execution and SSRF in console proxy"
aliases:
  - "GHSA-5w5g-j6hw-6p8f"
  - "CVE-2026-62284"
order: 79738893
ghsa:
  id: "GHSA-5w5g-j6hw-6p8f"
  severity: "HIGH"
  published: "2026-11-06T18:12:40Z"
  modified: "2026-11-06T18:12:40Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/osac-project/osac-operator"
  cwes:
    - "CWE-94"
---

# GHSA-5w5g-j6hw-6p8f: OSAC operator: Kubeconfig credential-plugin execution and SSRF in console proxy

| Field | Value |
| --- | --- |
| Advisory | GHSA-5w5g-j6hw-6p8f |
| Aliases | CVE-2026-62284 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:H/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-11-06T18:12:40Z |
| Modified | 2026-11-06T18:12:40Z |
| Reviewed by GitHub | 2026-11-06T18:12:40Z |
| Published by NVD | 2026-10-30T20:17:11Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/osac-project/osac-operator | introduced 0, fixed 0.0.4 |  |

## Details

##### Impact

 The console-proxy's RemoteConfigResolver parses kubeconfig data from Kubernetes Secrets using clientcmd.RESTConfigFromKubeConfig without sanitizing the resulting rest.Config. A kubeconfig containing an exec
  plugin stanza (under users[].user.exec) is faithfully preserved. When rest.TransportFor later builds the HTTP transport for the upstream WebSocket connection, client-go invokes the exec plugin — spawning an
  arbitrary process as the osac-console-proxy service account.

  This allows remote code execution inside the console-proxy pod for any principal that can create or modify a Secret with the label osac.openshift.io/remote-cluster-kubeconfig: "true" in a namespace where the
  console-proxy has Secret read access (governed by its RoleBinding). A secondary vector exists via attacker-controlled clusters[].server, enabling server-side request forgery (SSRF) from within the proxy pod.

  Affected configurations: any deployment using remote or auto VM cluster mode (the default). Deployments using local mode exclusively are not affected, as they do not read kubeconfig Secrets.

##### Patches


  The fix is two lines in internal/consoleproxy/config_resolver.go, applied immediately after clientcmd.RESTConfigFromKubeConfig returns:

  config.ExecProvider = nil
  config.AuthProvider = nil

  This is patched in `0.0.4`. Users should upgrade to the first release containing this patch once available.

##### Workarounds

  - Restrict Secret creation in the namespace where the osac-console-proxy-secret-reader RoleBinding is deployed. Ensure only trusted principals (cluster admins, operator service accounts) can create or modify
  Secrets there.
  - Switch to local VM cluster mode (--vm-cluster-mode=local) if the KubeVirt VMs run on the same cluster as the proxy. This bypasses the Secret-based kubeconfig lookup entirely.
  - Use an admission webhook or OPA policy to reject Secrets containing exec: or auth-provider: stanzas in the kubeconfig data within the affected namespace.

## References

- WEB: <https://github.com/osac-project/osac-operator/security/advisories/GHSA-5w5g-j6hw-6p8f>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-62284>
- WEB: <https://github.com/osac-project/osac-operator/pull/321>
- WEB: <https://github.com/osac-project/osac-operator/commit/7e4222b6ab465fc00606c8cfed980b226820cb1b>
- WEB: <https://github.com/osac-project/osac-operator/commit/86466378aa3603253dca7fa2f59a2733af0dc092>
- PACKAGE: <https://github.com/osac-project/osac-operator>
