---
id: "ghsa-3jp2-3mrg-2vxc"
title: "GHSA-3jp2-3mrg-2vxc: OAuthLib: Bearer token can be retrieved as long as client knows a valid client ID for device workflow"
aliases:
  - "GHSA-3jp2-3mrg-2vxc"
  - "CVE-2026-49272"
order: 79738972
ghsa:
  id: "GHSA-3jp2-3mrg-2vxc"
  severity: "HIGH"
  published: "2026-10-27T13:30:17Z"
  modified: "2026-11-05T20:58:32Z"
  ecosystems:
    - "PyPI"
  packages:
    - "oauthlib"
  cwes:
    - "CWE-287"
---

# GHSA-3jp2-3mrg-2vxc: OAuthLib: Bearer token can be retrieved as long as client knows a valid client ID for device workflow

| Field | Value |
| --- | --- |
| Advisory | GHSA-3jp2-3mrg-2vxc |
| Aliases | CVE-2026-49272 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:L/I:H/A:N` |
| Weaknesses | [CWE-287](https://cwe.mitre.org/data/definitions/287.html) |
| Published | 2026-10-27T13:30:17Z |
| Modified | 2026-11-05T20:58:32Z |
| Reviewed by GitHub | 2026-10-27T13:30:17Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | oauthlib | introduced 3.3.0, fixed 4.0.1 |  |

## Details

##### Summary
A call to the token endpoint with a grant type of `"urn:ietf:params:oauth:grant-type:device_code"` and a bogus `device_code` is able to get a bearer token as long as they know a valid client ID enabled for the device workflow.

##### Details

[Section 3.4 of the RFC 8628 spec](https://datatracker.ietf.org/doc/html/rfc8628#section-3.4) says that the token endpoint should take in `device_code` as a required parameter.`DeviceCodeGrant.validate_token_request` does not perform any validation of `device_code`. `DeviceCodeGrant.validate_token_request` should be validating that `device_code` was passed in as a parameter and that it is valid, similar to how `AuthorizationCodeGrant.validate_token_request` does the checks [here](https://github.com/oauthlib/oauthlib/blob/a015b446622f2b925517501fe484c10eff7a83c0/oauthlib/oauth2/rfc6749/grant_types/authorization_code.py#L446) and [here](https://github.com/oauthlib/oauthlib/blob/a015b446622f2b925517501fe484c10eff7a83c0/oauthlib/oauth2/rfc6749/grant_types/authorization_code.py#L483).

I would like to propose a new method be added to `RequestValidator` called `validate_device_code` that is similar to the `validate_code` method and is called inside of `DeviceCodeGrant.validate_token_request`.

##### PoC
Create an implementation of `RequestValidation.authenticate_client` that returns `True` if the client's `client_type` is `"public"`. You would find yourself in this scenario because there's another issue with `DeviceCodeGrant.validate_token_request` where it doesn't properly handle public clients (see https://github.com/oauthlib/oauthlib/issues/919).

Create a client that has a `client_type` of `"public"` and set it's `grant_type` to `"urn:ietf:params:oauth:grant-type:device_code"`.

With this implementation of `RequestValidation.authenticate_client` done, use that validator for your token endpoint. Call the token endpoint with a body of 
```
{
  "client_id": <ID of the public client you made>,
  "grant_type": "urn:ietf:params:oauth:grant-type:device_code",
  "device_code": <anything you want since it's not validated>
}
```

You now have a bearer token for the client without a valid `device_code`.


##### Impact
Anyone using the RFC 8628 device workflow in oauthlib that doesn't realize the `device_code` parameter is not being validated.

## References

- WEB: <https://github.com/oauthlib/oauthlib/security/advisories/GHSA-3jp2-3mrg-2vxc>
- WEB: <https://github.com/oauthlib/oauthlib/pull/954>
- WEB: <https://github.com/oauthlib/oauthlib/commit/77a5f1c8ce00da2b0b8c5f6e9cc129920085f114>
- PACKAGE: <https://github.com/oauthlib/oauthlib>
- WEB: <https://github.com/oauthlib/oauthlib/releases/tag/v4.0.1>
