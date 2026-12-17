---
id: "ghsa-55x7-cxhh-m8j3"
title: "GHSA-55x7-cxhh-m8j3: DevGuard: Path traversal in in-toto supply-chain link upload allows authenticated project members to write arbitrary files on the DevGuard server"
aliases:
  - "GHSA-55x7-cxhh-m8j3"
  - "CVE-2026-63480"
order: 79738788
ghsa:
  id: "GHSA-55x7-cxhh-m8j3"
  severity: "HIGH"
  published: "2026-12-11T00:20:38Z"
  modified: "2026-12-11T00:20:39Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/l3montree-dev/devguard"
  cwes:
    - "CWE-22"
    - "CWE-23"
    - "CWE-73"
---

# GHSA-55x7-cxhh-m8j3: DevGuard: Path traversal in in-toto supply-chain link upload allows authenticated project members to write arbitrary files on the DevGuard server

| Field | Value |
| --- | --- |
| Advisory | GHSA-55x7-cxhh-m8j3 |
| Aliases | CVE-2026-63480 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html), [CWE-23](https://cwe.mitre.org/data/definitions/23.html), [CWE-73](https://cwe.mitre.org/data/definitions/73.html) |
| Published | 2026-12-11T00:20:38Z |
| Modified | 2026-12-11T00:20:39Z |
| Reviewed by GitHub | 2026-12-11T00:20:38Z |
| Published by NVD | 2026-12-09T16:16:49Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/l3montree-dev/devguard | introduced 0, fixed 1.8.0 | \<= 1.7.3 |

## Details

##### Summary
 
The in-toto supply-chain attestation endpoint accepts a free-form `filename` field that is stored verbatim and later used to write files to disk without sanitization, enabling any authenticated project member to write attacker-controlled bytes to an arbitrary path writable by the DevGuard process.
 
**Endpoint:**
````
POST /api/v1/organizations/{org}/projects/{project}/assets/{asset}/in-toto/
````
 
##### Root cause
 
The request DTO (`dtos.CreateInTotoLinkRequest`) includes a `filename` string that the controller (`controllers/intoto_controller.go`, `Create`) stores verbatim into `models.InTotoLink.Filename` with no sanitization. The in-toto signature verification (`metadata.VerifySignature`) covers only the `payload`, not `filename`, so the filename is fully attacker-controlled after upload.
 
When the supply chain is verified (`services/intoto_service.go`, `VerifySupplyChain` — invoked synchronously from `Create` whenever `supplyChainOutputDigest` is non-empty, and from `GET /api/v1/verify-supply-chain/`), the service reconstructs link files on disk via `createDirWithLinkFiles()`:
 
```go
linkDir, _ := os.MkdirTemp("", "links")
for _, link := range supplyChainLinks {
    err = os.WriteFile(fmt.Sprintf("%s/%s", linkDir, link.Filename), []byte(link.Payload), 0600)
}
```
 
There is no `filepath.Base`, `filepath.Clean`, `..` rejection, or containment check anywhere in the path — in the service, controller, repository, or model.
 
##### Impact
 
A `filename` such as `../../../../../../../../tmp/x` escapes the temporary directory and writes attacker-controlled bytes to any absolute path writable by the DevGuard process user, including:
- `/etc/cron.d/` — scheduled code execution
- `~/.ssh/authorized_keys` — SSH backdoor
- The application's working directory — config or binary overwrite
 
If the attacker writes to a path that triggers code execution (cron job, service unit, overwritten binary), this escalates to **remote code execution**. The conservative CVSS score below assumes file-write primitives only.
 
**Zip Slip secondary vector:** The same stored `filename` is emitted verbatim as a `zip.FileHeader.Name` by the download handler (`controllers/intoto_controller.go`, `Read`), producing a Zip Slip–style archive that traverses out of any extraction directory on consumers that extract it.
 
##### Proof of Concept
 
Upload an in-toto link with a traversal filename:
 
```json
{
  "filename": "../../../../../../../../tmp/devguard_pwned",
  "payload": "<validly-signed-payload>",
  "supplyChainOutputDigest": "<non-empty>"
}
```
 
The server writes `/tmp/devguard_pwned` with the attacker's bytes during the synchronous verification step in `Create`. Full steps are in `POC.md §2` of the accompanying audit bundle.
 
##### Suggested Fix
 
Sanitize at the trust boundary in `InTotoController.Create`:
```go
filename = filepath.Base(req.Filename)
if filename == "" || filename == "." {
    return errors.New("invalid filename")
}
```
##### Credits
- Thai Son Dinh from VinSOC Labs (R&D)

## References

- WEB: <https://github.com/l3montree-dev/devguard/security/advisories/GHSA-55x7-cxhh-m8j3>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63480>
- WEB: <https://github.com/l3montree-dev/devguard/commit/c65e76fc94339eabe8842fb3f4d628665b89b608>
- PACKAGE: <https://github.com/l3montree-dev/devguard>
- WEB: <https://github.com/l3montree-dev/devguard/releases/tag/v1.8.0>
