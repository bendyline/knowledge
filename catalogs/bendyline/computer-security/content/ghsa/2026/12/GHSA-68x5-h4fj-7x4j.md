---
id: "ghsa-68x5-h4fj-7x4j"
title: "GHSA-68x5-h4fj-7x4j: Syliud PayPal Plugin: Access token leak and SSRF via unauthenticated PayPal refund webhook"
aliases:
  - "GHSA-68x5-h4fj-7x4j"
  - "CVE-2026-97388"
order: 79738791
ghsa:
  id: "GHSA-68x5-h4fj-7x4j"
  severity: "HIGH"
  published: "2026-12-08T21:19:35Z"
  modified: "2026-12-08T21:19:36Z"
  ecosystems:
    - "Packagist"
  packages:
    - "sylius/paypal-plugin"
  cwes:
    - "CWE-345"
    - "CWE-522"
    - "CWE-862"
    - "CWE-918"
---

# GHSA-68x5-h4fj-7x4j: Syliud PayPal Plugin: Access token leak and SSRF via unauthenticated PayPal refund webhook

| Field | Value |
| --- | --- |
| Advisory | GHSA-68x5-h4fj-7x4j |
| Aliases | CVE-2026-97388 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:L/A:N` |
| Weaknesses | [CWE-345](https://cwe.mitre.org/data/definitions/345.html), [CWE-522](https://cwe.mitre.org/data/definitions/522.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-12-08T21:19:35Z |
| Modified | 2026-12-08T21:19:36Z |
| Reviewed by GitHub | 2026-12-08T21:19:35Z |
| Published by NVD | 2026-12-07T18:18:06Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | sylius/paypal-plugin | introduced 0, fixed 1.7.9 |  |
| Packagist | sylius/paypal-plugin | introduced 2.0.0, fixed 2.0.11 |  |

## Details

##### Impact

An unauthenticated attacker could leak a store's PayPal OAuth 2.0 access token and use the server as an SSRF proxy.

The refund webhook endpoint (`POST /paypal-webhook/api/`, route `sylius_paypal_webhook_refund_order`) did not verify that requests actually originated from PayPal. It read the refund resource URL straight from the request body (`resource.links[rel="up"].href`) and, while fetching that resource, attached the merchant's PayPal access token as an `Authorization: Bearer` header to a request sent to that URL. Because the URL came from the unauthenticated request body, an attacker could point it at a server they control and capture the token from the incoming `Authorization` header.

With the leaked token an attacker can call the PayPal REST API on the merchant's behalf (e.g. inspect transactions, issue or manipulate refunds) for as long as the token is valid, and can also induce the server to send authenticated requests to arbitrary URLs (SSRF).

The same unverified request also drives a state change. After fetching the resource, the endpoint read the PayPal order id from the returned body and used it to look up a matching local payment, then applied the refund transition to that payment. Because the response came from the attacker-controlled URL, that order id was attacker-supplied as well, so by returning a PayPal order id that matches an existing payment an attacker could cause the corresponding local payment to be marked as refunded. Applying that transition does more than flip a local flag: it makes the plugin issue a real refund through PayPal's API using the merchant's own credentials, returning the captured funds to the payer and causing a direct financial loss to the merchant. 

Anyone running the plugin with the PayPal refund webhook in use is affected.

##### Patches

The issue is fixed in versions: v1.7.9, v2.0.11 and above.

##### Workarounds

If you cannot update the plugin immediately, create a patched copy of the affected class in your application's `src/` directory and override the Sylius service definition to use it.

###### Step 1. Create the decorator class `src/PayPal/HostValidatingGenericApi.php`

```php
<?php

declare(strict_types=1);

namespace App\PayPal;

use Sylius\PayPalPlugin\Api\GenericApiInterface;
use Sylius\PayPalPlugin\Exception\PayPalWrongDataException;

final readonly class HostValidatingGenericApi implements GenericApiInterface
{
    public function __construct(
        private GenericApiInterface $inner,
        private string $baseUrl,
    ) {
    }

    public function get(string $token, string $url): array
    {
        $this->assertPayPalHost($url);

        return $this->inner->get($token, $url);
    }

    private function assertPayPalHost(string $url): void
    {
        $allowedHost = strtolower((string) parse_url($this->baseUrl, \PHP_URL_HOST));
        if ('' === $allowedHost) {
            throw new \RuntimeException(sprintf(
                'No PayPal API base URL host is configured in %s; refusing to attach the access token to any outbound request.',
                self::class,
            ));
        }

        $allowedHosts = [$allowedHost];
        if (str_starts_with($allowedHost, 'api.')) {
            $allowedHosts[] = 'api-m.' . substr($allowedHost, 4);
        } elseif (str_starts_with($allowedHost, 'api-m.')) {
            $allowedHosts[] = 'api.' . substr($allowedHost, 6);
        }

        $parts = parse_url($url);
        if ($parts === false || ($parts['scheme'] ?? null) !== 'https' || !isset($parts['host'])) {
            throw new PayPalWrongDataException();
        }

        $host = rtrim(strtolower($parts['host']), '.');
        if (!in_array($host, $allowedHosts, true)) {
            throw new PayPalWrongDataException();
        }
    }
}
```

###### Step 2. Register the Sylius service `config/services.yaml`

```yaml
services:
    App\PayPal\HostValidatingGenericApi:
        decorates: sylius_paypal.api.generic
        arguments:
            $inner: '@.inner'
            $baseUrl: '%sylius_paypal.api_base_url%'
```

###### Step 3. Clear the cache

```bash
bin/console cache:clear
```

##### For more information

If you have any questions or comments about this advisory:
* Open an issue in [Sylius issues](https://github.com/Sylius/Sylius/issues)
* Email us at security@sylius.com

## References

- WEB: <https://github.com/Sylius/PayPalPlugin/security/advisories/GHSA-68x5-h4fj-7x4j>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-97388>
- WEB: <https://github.com/Sylius/PayPalPlugin/pull/666>
- WEB: <https://github.com/Sylius/PayPalPlugin/pull/670>
- WEB: <https://github.com/Sylius/PayPalPlugin/commit/25e4989e7ad2360a0aa534f80ac93e6555d933b5>
- WEB: <https://github.com/Sylius/PayPalPlugin/commit/d27f6b6b11b64b358bf8123817fcb666d781dfd2>
- PACKAGE: <https://github.com/Sylius/PayPalPlugin>
- WEB: <https://github.com/Sylius/PayPalPlugin/releases/tag/v1.7.9>
- WEB: <https://github.com/Sylius/PayPalPlugin/releases/tag/v2.0.11>
