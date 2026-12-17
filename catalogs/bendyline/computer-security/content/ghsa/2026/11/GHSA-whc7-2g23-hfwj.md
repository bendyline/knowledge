---
id: "ghsa-whc7-2g23-hfwj"
title: "GHSA-whc7-2g23-hfwj: TastyIgniter: Mollie payment confirmation does not verify payment-to-order binding or amount, allowing order status forgery"
aliases:
  - "GHSA-whc7-2g23-hfwj"
  - "CVE-2026-134021"
order: 79738869
ghsa:
  id: "GHSA-whc7-2g23-hfwj"
  severity: "HIGH"
  published: "2026-11-30T20:48:51Z"
  modified: "2026-11-30T20:48:51Z"
  ecosystems:
    - "Packagist"
  packages:
    - "tastyigniter/ti-ext-payregister"
  cwes:
    - "CWE-345"
---

# GHSA-whc7-2g23-hfwj: TastyIgniter: Mollie payment confirmation does not verify payment-to-order binding or amount, allowing order status forgery

| Field | Value |
| --- | --- |
| Advisory | GHSA-whc7-2g23-hfwj |
| Aliases | CVE-2026-134021 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N` |
| Weaknesses | [CWE-345](https://cwe.mitre.org/data/definitions/345.html) |
| Published | 2026-11-30T20:48:51Z |
| Modified | 2026-11-30T20:48:51Z |
| Reviewed by GitHub | 2026-11-30T20:48:51Z |
| Published by NVD | 2026-11-23T23:17:04Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | tastyigniter/ti-ext-payregister | introduced 0, fixed 4.3.1 |  |

## Details

##### Summary
The Mollie payment gateway's server-to-server payment confirmation endpoint marks an order as paid based solely on whether a Mollie payment ID is "paid," without verifying that the payment actually belongs to that order or that its amount matches the order total. This allows a customer to mark an order as fully paid without paying its actual price.

##### Details
`processNotifyUrl()` in `src/Payments/Mollie.php` (around lines 158-194) looks up the order by a URL hash and, independently, fetches a Mollie payment object using a client-supplied `id` request parameter:

    $order = $this->createOrderModel()->whereHash($hash)->first();
    $payment = $this->createClient()->payments->get(request()->input('id', ''));
    if ($payment->isPaid()) {
        $order->updateOrderStatus($paymentMethod->order_status, ...);
        $order->markAsPaymentProcessed();
    }

No check is performed that `$payment`'s own order metadata references `$order`, and no check that `$payment->amount` matches `$order->order_total`. The notify route is intentionally unauthenticated (required for Mollie's servers to reach it) and CSRF-exempt (`VerifyCsrfToken::except(['ti_payregister/*'])` in `src/Extension.php`).

By contrast, in the same codebase, both `Stripe::verifyPaymentIntentForOrder()` (`src/Payments/Stripe.php`) and `PaypalExpress::processReturnUrl()` (`src/Payments/PaypalExpress.php`) correctly check both the order reference and the amount before marking an order paid.

##### PoC
1. As an ordinary customer, place Order A (a minimal-cost item) and pay it via Mollie — obtain the resulting Mollie payment `id` (visible from the checkout redirect / notify traffic for that order).
2. Place Order B (a higher-value order) via the normal storefront checkout and select Mollie, but do not complete payment.
3. Send a request to Order B's notify URL, supplying Order A's already-paid Mollie payment `id` as the `id` parameter instead of a genuine payment for Order B.
4. `processNotifyUrl()` fetches Order A's payment from Mollie (a real, valid, paid transaction, so `isPaid()` returns true) and marks Order B as paid, even though Order B's actual price was never charged.

No per-payment-ID consumption tracking was found that would prevent the same paid payment ID from being reused across multiple orders' notify URLs.

##### Impact
Any customer who can place two orders through the normal storefront can get an order marked "paid" without paying its actual amount — direct, repeatable revenue loss for the merchant. No special privileges or hash-guessing are required.

## References

- WEB: <https://github.com/rconfig/rconfig/security/advisories/GHSA-p5q7-2wwp-q42f>
- WEB: <https://github.com/tastyigniter/TastyIgniter/security/advisories/GHSA-whc7-2g23-hfwj>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-134021>
- WEB: <https://github.com/tastyigniter/ti-ext-payregister/pull/66>
- WEB: <https://github.com/tastyigniter/ti-ext-payregister/commit/14fa38d24fdeebbcc25876e902d7c631a2e1f4cf>
- PACKAGE: <https://github.com/tastyigniter/TastyIgniter>
- WEB: <https://github.com/tastyigniter/ti-ext-payregister/releases/tag/v4.3.1>
