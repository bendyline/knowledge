---
id: "misp-eedb23e9-49f4-45ad-90b6-9ff3e9d7e2b6"
title: "JavaGhost"
aliases:
  - "JavaGhost"
misp:
  cluster: "threat-actor"
  uuid: "eedb23e9-49f4-45ad-90b6-9ff3e9d7e2b6"
---

# JavaGhost

JavaGhost is a threat actor group that has targeted cloud environments, particularly AWS, for phishing campaigns without engaging in data theft for extortion. They exploit overly permissive IAM permissions and utilize long-term access keys to gain initial access, employing the GetFederationToken API to acquire temporary credentials for console access. JavaGhost has demonstrated advanced evasion techniques, avoiding common detection methods by not using the GetCallerIdentity API call. Their activities generate detectable logging footprints in CloudTrail, allowing organizations to identify and respond to their tactics.

| Field | Value |
| --- | --- |
| Name attributed by | `JavaGhost:e9491d3b-2174-47d6-8a15-ecec552d16ae` |
| UUID | eedb23e9-49f4-45ad-90b6-9ff3e9d7e2b6 |
| Galaxy cluster | threat-actor |

## References

- <https://unit42.paloaltonetworks.com/javaghost-cloud-phishing/>
