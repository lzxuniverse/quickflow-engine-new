# qf2 defensive source notes

## Real-world role examples added to the diagram

The labeled chips are illustrative product-name/monogram examples, not official logo reproductions or an assertion that those products implement the fictional signing contract. OTA/booking examples are Booking.com, Airbnb and [Coliving.com](https://coliving.com/help/hosts/getting-started-as-a-host/what-hosting-on-colivingcom-looks-like). PMS examples are [Cloudbeds](https://www.cloudbeds.com/property-management-system/) and [Mangobeds](https://www.mangobeds.com/en/features). Coliving.com focuses on flexible medium/long stays; its inclusion illustrates a booking-platform role, not support for the fictional two-night transaction. The fictional agency/hotel story remains provider-neutral.

Reviewed 2026-12-12. The OTA/hotel workflow, Maya, booking BK-204, event evt-204 and the v1 signing contract are fictional teaching examples. None of these sources defines a universal OTA/PMS protocol.

| Authoritative source | Claim checked / episode use |
| --- | --- |
| [RFC 2104 — HMAC](https://www.rfc-editor.org/info/rfc2104/) | HMAC combines a shared key with a hash for message authentication. Both local key copies must be protected. qf2 uses HMAC-SHA256, not the RFC's historical MD5 example. HMAC is not payload encryption. |
| [GitHub — validating webhook deliveries](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries) | Sender signature, receiver local recomputation and safe comparison; verification before further processing. GitHub's header is an example, not the fictional episode header contract. |
| [Stripe — receive webhook events](https://docs.stripe.com/webhooks) | Raw body preservation, signature verification, timestamp-based replay mitigation and duplicate-event handling. Actual provider contracts determine the implementation. |
| [Stripe — manage webhook endpoints](https://docs.stripe.com/events/manage-webhook-endpoints) | Diagnosis of signature errors and byte changes; retries and operational handling. Delivery failure does not authorize bypassing verification. |
| [Node.js — timingSafeEqual](https://nodejs.org/api/crypto.html#cryptotimingsafeequala-b) | Inputs must have equal byte lengths; surrounding code is not automatically timing safe. Prefer provider SDK verification or supported cryptographic APIs. |
| [GitHub — webhook best practices](https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks) | Delivery identity and repeated-delivery handling are distinct from checking the message authentication value. |

## Illustrative contract shown on screen

Use UTF-8 timestamp text, one literal dot byte, then the original received body bytes as the signed input. Compute HMAC-SHA256 using a separately provisioned shared secret K. The signature and timestamp accompany the raw body; K never travels in the delivery. Symbolic signature marks stand for full values, not shortened production verification.

First verify this signed input. Then evaluate the authenticated timestamp against the receiver clock and agreed past/future tolerance. No tolerance value is presented as universal. Provider contracts may use another construction or omit a signed timestamp; the companion prompt requires inspection rather than inventing support.

Timestamp freshness does not prevent all replays inside the accepted window. Deduplication uses authenticated, provider-defined event identity; idempotent business processing coordinates durable work and effects. Concurrent retries and crashes require the application's established transaction/queue design. The final booking decision still checks property, dates and event validity.

## Editorial boundaries

The title's “real” means authentic under a particular shared-key contract, not proof of a human identity, authorization for every booking operation, confidentiality, freshness, or protection after key compromise. A matching signature permits the next validation step; it never confirms a reservation. Missing, malformed or mismatched signatures stop before booking mutations. The video and implementation prompt address defensive work in the viewer's own application only.
