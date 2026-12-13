# How Systems Know a Webhook Is Real

Two plausible booking notifications reach a hotel. One passes the signature check; the other stops. Follow an illustrative travel-agency-to-hotel workflow to see how HMAC-SHA256 connects the original signed bytes to a secret held locally by both systems.

Learn why signature verification comes before booking changes, why reserialized JSON can break verification, and why replay protection and idempotent duplicate processing have separate jobs. Passing a signature check never confirms a reservation.

All booking data and the signing contract shown are fictional. Real OTA/PMS providers may use different protocols; follow your provider's actual documentation.

## Chapters

00:00 Two messages. One decision.
00:45 A booking becomes a notification
02:18 Follow message A
04:13 The signature check, unpacked
08:12 Valid does not mean new
10:39 Check before you act

## Build It With AI

Goal: verify your webhook before business side effects, then retain normal booking validation.

Copy the complete standalone English prompt below into your AI coding agent:

~~~text
Implement defensive webhook signature verification in my application's existing webhook workflow before any booking or other business side effects.

First inspect the current handler, middleware/body parser, provider documentation, signature contract, verification libraries, tests, persistence and retry conventions. Report the relevant workflow and reuse its established patterns. Do not assume the fictional OTA/PMS protocol from this video is my provider's protocol.

Use the project's established provider verification SDK or supported cryptographic APIs. If the actual contract uses HMAC-SHA256, recompute the expected value from the exact agreed signed bytes and the locally configured shared secret, then validate and compare according to that contract. Preserve the original raw body when required; do not verify reserialized JSON. Validate signature version, encoding and length and use supported constant-time comparison where needed. Never accept a signing key supplied by the incoming request. Do not log secrets or sensitive payloads.

Scope changes to the relevant handler, configuration and local tests. Preserve unrelated behavior and existing business validation. Keep failed verification before every business mutation. A verified event must still pass normal booking validation; it must not automatically confirm a reservation.

Inspect the provider's replay and retry guarantees. If a timestamp is part of the authenticated input, verify it before enforcing documented freshness tolerance, including future skew. Do not trust an unsigned timestamp. Handle valid duplicate deliveries using the provider's documented event identity and the project's durable transaction or queue pattern; make repeated processing idempotent and account for concurrent deliveries and crashes without losing recoverable work. Do not invent signed timestamps or event guarantees the provider lacks.

Acceptance criteria: missing, malformed, altered or mismatched signatures never reach booking mutations; a correctly signed message reaches ordinary booking validation and can still fail that validation; supported duplicate deliveries never cause a second business effect. Add and run local tests for valid, invalid and missing signatures, altered raw bytes, invalid business data, and stale/future timestamps or duplicate/concurrent deliveries where applicable to the provider contract. Use fixtures and local mocks rather than live booking changes. Report files changed, tests actually run, remaining limitations and any blocking provider information.
~~~

## Sources

- RFC 2104: https://www.rfc-editor.org/info/rfc2104/
- GitHub webhook validation: https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries
- Stripe webhooks: https://docs.stripe.com/webhooks
- Stripe endpoint handling: https://docs.stripe.com/events/manage-webhook-endpoints
- Node.js timing-safe comparison: https://nodejs.org/api/crypto.html#cryptotimingsafeequala-b
- GitHub webhook best practices: https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks
