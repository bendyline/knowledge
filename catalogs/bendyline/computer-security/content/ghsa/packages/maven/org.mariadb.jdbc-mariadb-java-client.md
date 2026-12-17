---
id: "ghsa-package-maven-org.mariadb.jdbc-mariadb-java-client"
title: "org.mariadb.jdbc:mariadb-java-client"
aliases:
  - "Maven/org.mariadb.jdbc:mariadb-java-client"
  - "org.mariadb.jdbc:mariadb-java-client (Maven)"
  - "pkg:maven/org.mariadb.jdbc/mariadb-java-client"
  - "mariadb-java-client"
ghsaPackage:
  ecosystem: "Maven"
  name: "org.mariadb.jdbc:mariadb-java-client"
  advisories: 31
  moderate: 24
  low: 7
  latest: "2026-10-30"
---

# org.mariadb.jdbc\:mariadb-java-client

Security advisories reviewed by GitHub for the Maven package org.mariadb.jdbc\:mariadb-java-client: 31 advisories (24 moderate, 7 low), most recently published 2026-10-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=org.mariadb.jdbc%3Amariadb-java-client>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-h599-m3w5-9m7x](https://github.com/advisories/GHSA-h599-m3w5-9m7x) (CVE-2026-119276) | MODERATE | MariaDB Connector/J: Rogue server can drive large heap allocations from server-declared lengths in OK packets | introduced 3.0.0, fixed 3.3.7 | 3.3.7 | 2026-10-30 |
| [GHSA-h599-m3w5-9m7x](https://github.com/advisories/GHSA-h599-m3w5-9m7x) (CVE-2026-119276) | MODERATE | MariaDB Connector/J: Rogue server can drive large heap allocations from server-declared lengths in OK packets | introduced 3.4.0, fixed 3.4.5 | 3.4.5 | 2026-10-30 |
| [GHSA-h599-m3w5-9m7x](https://github.com/advisories/GHSA-h599-m3w5-9m7x) (CVE-2026-119276) | MODERATE | MariaDB Connector/J: Rogue server can drive large heap allocations from server-declared lengths in OK packets | introduced 3.5.0, fixed 3.5.11 | 3.5.11 | 2026-10-30 |
| [GHSA-797x-p4mc-jwpm](https://github.com/advisories/GHSA-797x-p4mc-jwpm) (CVE-2026-119279) | MODERATE | MariaDB Connector/J: Length-encoded integers larger than Integer.MAX_VALUE were truncated before being used as lengths | introduced 3.0.0, fixed 3.3.7 | 3.3.7 | 2026-10-30 |
| [GHSA-797x-p4mc-jwpm](https://github.com/advisories/GHSA-797x-p4mc-jwpm) (CVE-2026-119279) | MODERATE | MariaDB Connector/J: Length-encoded integers larger than Integer.MAX_VALUE were truncated before being used as lengths | introduced 3.4.0, fixed 3.4.5 | 3.4.5 | 2026-10-30 |
| [GHSA-797x-p4mc-jwpm](https://github.com/advisories/GHSA-797x-p4mc-jwpm) (CVE-2026-119279) | MODERATE | MariaDB Connector/J: Length-encoded integers larger than Integer.MAX_VALUE were truncated before being used as lengths | introduced 3.5.0, fixed 3.5.10 | 3.5.10 | 2026-10-30 |
| [GHSA-4jq2-8v3c-97w8](https://github.com/advisories/GHSA-4jq2-8v3c-97w8) (CVE-2026-119280) | LOW | MariaDB Connector/J: XA recover() trusted server-supplied gtrid and bqual lengths | introduced 3.0.0, fixed 3.3.7 | 3.3.7 | 2026-10-30 |
| [GHSA-4jq2-8v3c-97w8](https://github.com/advisories/GHSA-4jq2-8v3c-97w8) (CVE-2026-119280) | LOW | MariaDB Connector/J: XA recover() trusted server-supplied gtrid and bqual lengths | introduced 3.4.0, fixed 3.4.5 | 3.4.5 | 2026-10-30 |
| [GHSA-4jq2-8v3c-97w8](https://github.com/advisories/GHSA-4jq2-8v3c-97w8) (CVE-2026-119280) | LOW | MariaDB Connector/J: XA recover() trusted server-supplied gtrid and bqual lengths | introduced 3.5.0, fixed 3.5.11 | 3.5.11 | 2026-10-30 |
| [GHSA-fhx5-2xqw-2cgm](https://github.com/advisories/GHSA-fhx5-2xqw-2cgm) (CVE-2026-119210) | MODERATE | MariaDB Connector/J: LOAD DATA LOCAL INFILE file check could be satisfied by text inside quoted identifiers, letting a malicious server read client files | introduced 3.0.0, fixed 3.3.7 | 3.3.7 | 2026-10-30 |
| [GHSA-fhx5-2xqw-2cgm](https://github.com/advisories/GHSA-fhx5-2xqw-2cgm) (CVE-2026-119210) | MODERATE | MariaDB Connector/J: LOAD DATA LOCAL INFILE file check could be satisfied by text inside quoted identifiers, letting a malicious server read client files | introduced 3.4.0, fixed 3.4.5 | 3.4.5 | 2026-10-30 |
| [GHSA-fhx5-2xqw-2cgm](https://github.com/advisories/GHSA-fhx5-2xqw-2cgm) (CVE-2026-119210) | MODERATE | MariaDB Connector/J: LOAD DATA LOCAL INFILE file check could be satisfied by text inside quoted identifiers, letting a malicious server read client files | introduced 3.5.0, fixed 3.5.11 | 3.5.11 | 2026-10-30 |
| [GHSA-grfq-r75j-rw9x](https://github.com/advisories/GHSA-grfq-r75j-rw9x) (CVE-2026-119281) | MODERATE | MariaDB Connector/J: Server could switch character_set_results away from UTF-8 without the client noticing | introduced 3.0.0, fixed 3.3.7 | 3.3.7 | 2026-10-30 |
| [GHSA-grfq-r75j-rw9x](https://github.com/advisories/GHSA-grfq-r75j-rw9x) (CVE-2026-119281) | MODERATE | MariaDB Connector/J: Server could switch character_set_results away from UTF-8 without the client noticing | introduced 3.4.0, fixed 3.4.5 | 3.4.5 | 2026-10-30 |
| [GHSA-grfq-r75j-rw9x](https://github.com/advisories/GHSA-grfq-r75j-rw9x) (CVE-2026-119281) | MODERATE | MariaDB Connector/J: Server could switch character_set_results away from UTF-8 without the client noticing | introduced 3.5.0, fixed 3.5.11 | 3.5.11 | 2026-10-30 |
| [GHSA-wxmm-q36w-r9xj](https://github.com/advisories/GHSA-wxmm-q36w-r9xj) (CVE-2026-61700) | LOW | MariaDB Connector/J does not enforce allowLocalInfile=false on server-initiated LOCAL INFILE requests | introduced 0, fixed 2.7.14 | 2.7.14 | 2026-09-17 |
| [GHSA-wxmm-q36w-r9xj](https://github.com/advisories/GHSA-wxmm-q36w-r9xj) (CVE-2026-61700) | LOW | MariaDB Connector/J does not enforce allowLocalInfile=false on server-initiated LOCAL INFILE requests | introduced 3.0.0, fixed 3.3.5 | 3.3.5 | 2026-09-17 |
| [GHSA-wxmm-q36w-r9xj](https://github.com/advisories/GHSA-wxmm-q36w-r9xj) (CVE-2026-61700) | LOW | MariaDB Connector/J does not enforce allowLocalInfile=false on server-initiated LOCAL INFILE requests | introduced 3.4.0, fixed 3.4.3 | 3.4.3 | 2026-09-17 |
| [GHSA-wxmm-q36w-r9xj](https://github.com/advisories/GHSA-wxmm-q36w-r9xj) (CVE-2026-61700) | LOW | MariaDB Connector/J does not enforce allowLocalInfile=false on server-initiated LOCAL INFILE requests | introduced 3.5.0, fixed 3.5.9 | 3.5.9 | 2026-09-17 |
| [GHSA-xvr9-35cr-46v9](https://github.com/advisories/GHSA-xvr9-35cr-46v9) (CVE-2026-55858) | MODERATE | org.mariadb.jdbc\:mariadb-java-client has Inappropriate Encoding for Output Context | introduced 0, fixed 2.7.14 | 2.7.14 | 2026-08-28 |
| [GHSA-xvr9-35cr-46v9](https://github.com/advisories/GHSA-xvr9-35cr-46v9) (CVE-2026-55858) | MODERATE | org.mariadb.jdbc\:mariadb-java-client has Inappropriate Encoding for Output Context | introduced 3.0.0, fixed 3.3.5 | 3.3.5 | 2026-08-28 |
| [GHSA-xvr9-35cr-46v9](https://github.com/advisories/GHSA-xvr9-35cr-46v9) (CVE-2026-55858) | MODERATE | org.mariadb.jdbc\:mariadb-java-client has Inappropriate Encoding for Output Context | introduced 3.4.0, fixed 3.4.3 | 3.4.3 | 2026-08-28 |
| [GHSA-xvr9-35cr-46v9](https://github.com/advisories/GHSA-xvr9-35cr-46v9) (CVE-2026-55858) | MODERATE | org.mariadb.jdbc\:mariadb-java-client has Inappropriate Encoding for Output Context | introduced 3.5.0, fixed 3.5.9 | 3.5.9 | 2026-08-28 |
| [GHSA-qxvw-fvwx-5cp7](https://github.com/advisories/GHSA-qxvw-fvwx-5cp7) (CVE-2026-55857) | MODERATE | org.mariadb.jdbc\:mariadb-java-client has Cleartext Transmission of Sensitive Information and Insufficiently Protected Credentials | introduced 0, fixed 2.7.14 | 2.7.14 | 2026-08-28 |
| [GHSA-qxvw-fvwx-5cp7](https://github.com/advisories/GHSA-qxvw-fvwx-5cp7) (CVE-2026-55857) | MODERATE | org.mariadb.jdbc\:mariadb-java-client has Cleartext Transmission of Sensitive Information and Insufficiently Protected Credentials | introduced 3.0.0, fixed 3.3.5 | 3.3.5 | 2026-08-28 |
| [GHSA-qxvw-fvwx-5cp7](https://github.com/advisories/GHSA-qxvw-fvwx-5cp7) (CVE-2026-55857) | MODERATE | org.mariadb.jdbc\:mariadb-java-client has Cleartext Transmission of Sensitive Information and Insufficiently Protected Credentials | introduced 3.4.0, fixed 3.4.3 | 3.4.3 | 2026-08-28 |
| [GHSA-qxvw-fvwx-5cp7](https://github.com/advisories/GHSA-qxvw-fvwx-5cp7) (CVE-2026-55857) | MODERATE | org.mariadb.jdbc\:mariadb-java-client has Cleartext Transmission of Sensitive Information and Insufficiently Protected Credentials | introduced 3.5.0, fixed 3.5.9 | 3.5.9 | 2026-08-28 |
| [GHSA-g9jj-cgmh-9f38](https://github.com/advisories/GHSA-g9jj-cgmh-9f38) (CVE-2026-55856) | MODERATE | MariaDB has cleartext password disclosure to a MITM on the initial-handshake | introduced 0, fixed 2.7.14 | 2.7.14 | 2026-08-28 |
| [GHSA-g9jj-cgmh-9f38](https://github.com/advisories/GHSA-g9jj-cgmh-9f38) (CVE-2026-55856) | MODERATE | MariaDB has cleartext password disclosure to a MITM on the initial-handshake | introduced 3.0.0, fixed 3.3.5 | 3.3.5 | 2026-08-28 |
| [GHSA-g9jj-cgmh-9f38](https://github.com/advisories/GHSA-g9jj-cgmh-9f38) (CVE-2026-55856) | MODERATE | MariaDB has cleartext password disclosure to a MITM on the initial-handshake | introduced 3.4.0, fixed 3.4.3 | 3.4.3 | 2026-08-28 |
| [GHSA-g9jj-cgmh-9f38](https://github.com/advisories/GHSA-g9jj-cgmh-9f38) (CVE-2026-55856) | MODERATE | MariaDB has cleartext password disclosure to a MITM on the initial-handshake | introduced 3.5.0, fixed 3.5.9 | 3.5.9 | 2026-08-28 |
