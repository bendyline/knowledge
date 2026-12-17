---
id: "eol-red-hat-jboss-eap"
title: "Red Hat JBoss Enterprise Application Platform end-of-life and support dates"
aliases:
  - "Red Hat JBoss Enterprise Application Platform"
  - "red-hat-jboss-eap"
  - "jboss-eap"
  - "jboss"
eol:
  product: "red-hat-jboss-eap"
  category: "server-app"
---

# Red Hat JBoss Enterprise Application Platform end-of-life and support dates

> [Red Hat JBoss Enterprise Application Platform](https://www.redhat.com/technologies/jboss-middleware/application-platform)
> (or JBoss EAP) is a subscription-based Java EE-based application server runtime platform used for
> building, deploying, and hosting highly-transactional Java applications and services. It is
> developed and maintained by Red Hat as part as their Enterprise Middleware portfolio of software.
> It is based on the open source [WildFly application server](https://www.wildfly.org/).

{: .warning }

> JBoss EAP 7 received 7 years of Full Support. Given this exceptionally long Full Support phase,
> it is expected to receive only 2 years of Maintenance Support.

Latest Red Hat JBoss EAP releases are following the long-life product life cycle with 7 years of
support divided in two phases. The first phase, called Full Support, lasts 4 years with
enhancements, bug and security fixes. The second phase, called Maintenance Support, lasts 3
years with bug and security fixes only.

Additional support is available by subscribing to Extended Life Support (ELS). This phase is
divided in two parts: ELS 1 and ELS 2. Critical bug and security fixes are only provided during the
ELS 1 phase.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Full Support | Maintenance Support | Extended Life Support 1 | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 8 | 2024-02-05 | 2028-02-05 | 2031-02-05 | 2033-02-05 | 8.1.9 | 2026-10-28 |  |
| 7 | 2016-05-01 | 2023-12-31 | 2025-06-30 | 2030-12-31 | 7.4.25 | 2026-08-11 |  |
| 6 | 2012-06-01 | 2016-06-30 | 2019-06-30 | 2022-06-30 | 6.4.24 | 2022-06-30 |  |
| 5 | 2009-11-01 | 2013-11-30 | 2016-11-30 | 2019-11-30 | 5.2.0 | 2013-01-25 | <https://web.archive.org/web/20230821184117/https://access.redhat.com/documentation/en-us/jboss_enterprise_application_platform/5/html/release_notes_5.2.0/index> |
| 4.3 | 2008-01-01 | 2011-01-31 | 2013-01-31 | 2016-11-30 | 4.3.0 CP10 | 2013-02-11 | <https://access.redhat.com/errata/RHSA-2013:0249> |
| 4.2 | 2007-06-01 | 2010-06-30 | 2012-06-30 | 2015-06-30 | 4.2.0.CP09 | 2010-04-26 | <https://web.archive.org/web/20240225123551/https://listman.redhat.com/archives/rhsa-announce/2010-April/000713.html> |

Changelog link template: `https://access.redhat.com/documentation/en-us/red_hat_jboss_enterprise_application_platform/{{'__LATEST__'|split:'.'|slice:0,2|join:'.'}}`

## Product details

- **addedAt**: 2023-11-08
- **category**: server-app
- **tags**: red-hat java-runtime
- **iconSlug**: redhat
- **permalink**: /redhat-jboss-eap
- **versionCommand**: \$JBOSS_HOME/bin/standalone.sh --version
- **releasePolicyLink**: <https://access.redhat.com/support/policy/updates/jboss_notes>
- **eoasColumn**: Full Support
- **eolColumn**: Maintenance Support
- **eoesColumn**: Extended Life Support 1

### Alternate urls

- /jboss-eap
- /jboss
- /red-hat-jboss-eap

### Auto

- **methods**:
  - version_table: <https://downloads.redhat.com/redhat/jboss/eap/>; header_selector: `tr:nth-of-type(1)`; name_column: Name; **regex**: `^(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)\/$`; date_column: Last modified
  - json_releases: <https://access.redhat.com/product-life-cycles/api/v1/products?name=Red%20Hat%20JBoss%20Enterprise%20Application%20Platform>; **selector**: `$.data[0].versions[*]`
    - **fields**:
      - **releaseCycle**:
        - **selector**: `$.name`
        - **regex**: `^(?P<value>\d+(?:\.\d+)?)(?:\.x)?$`
        - **template**: `{{value}}`
      - **releaseDate**: \$.phases\[?(@.name == 'General availability')\].date
      - **eoas**: \$.phases\[?(@.name == 'Full support')\].date
      - **eol**: \$.phases\[?(@.name == 'Maintenance support')\].date
      - **eoes**: \$.phases\[?(@.name == 'Extended life cycle support (ELS) 1')\].date
