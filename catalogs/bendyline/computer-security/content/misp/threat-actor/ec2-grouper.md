---
id: "misp-7f7b20e7-e704-4b47-b230-b5d232493fce"
title: "EC2 Grouper"
aliases:
  - "EC2 Grouper"
misp:
  cluster: "threat-actor"
  uuid: "7f7b20e7-e704-4b47-b230-b5d232493fce"
---

# EC2 Grouper

EC2 Grouper is a prolific threat actor known for leveraging AWS tools for PowerShell to conduct automated attacks in cloud environments. They typically utilize the CreateSecurityGroup API to establish remote access and exhibit a consistent security group naming convention. Credential acquisition is believed to stem from compromised cloud access keys, often sourced from public code repositories. Notably, their activities do not include calls to AuthorizeSecurityGroupIngress, suggesting a selective approach to escalation.

| Field | Value |
| --- | --- |
| Name attributed by | EC2 Grouper\:bfafdca5-3171-4953-86ab-c74f44822fd3 |
| UUID | 7f7b20e7-e704-4b47-b230-b5d232493fce |
| Galaxy cluster | threat-actor |

## References

- <https://www.fortinet.com/blog/threat-research/catching-ec2-grouper-no-indicators-required>
