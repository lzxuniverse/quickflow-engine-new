# qf2 Script and measured scene cues

Canonical source: src/qf2/script.json. Audio and caption timing: src/qf2/timeline.generated.json; hash-bound acoustic word alignment: src/qf2/audio.alignment.json. Voice: shared en-US-GuyNeural, +0% rate. Chapters may contain multiple visual beats. Narration captions are delivered in qf2.en.srt for manual YouTube upload; the production picture has no narration overlay. Diagram content and layout remain unchanged.

Each scene has a 12-frame visual lead and a 15-frame hold after its measured source audio ends. Source files contain natural speech pauses. All times below are final timeline positions, not outline estimates.

## 00:00 | two-messages

Chapter: Hook  
Heading: Two messages. Both look plausible.  
Visual layout: overview  
On-screen context: Illustrative integration · fictional booking data  
On-screen details: A · Travel agency; B · Separate source; Both unverified on arrival  
Window: 00:00.00 to 00:21.27; narration 20.976s.

Narration: Two messages arrive at a hotel's booking system. Both look like ordinary notifications from a travel agency. Both mention a room, a guest, and a booking reference. But a convincing message is not proof. If the hotel acts on appearance alone, someone else's request could become a change to a real reservation.

Visual direction: Keep OTA, verifier and PMS together. Neutral A/B enter separate visible routes; receiver decisions precede A movement and B stop. Green means signature-verified, not booking-confirmed.

Measured cues: send 00:00.18, arrival 00:08.10.

## 00:21 | hook-payoff

Chapter: Hook  
Heading: One continues. One stops.  
Visual layout: overview  
On-screen context: Passing this check does not confirm a booking  
On-screen details: A → Booking validation; B → Stop at verifier  
Window: 00:21.27 to 00:45.06; narration 22.368s.

Narration: Watch the decision at the entry point. A passes the signature check. B is rejected. Only A moves toward booking validation. Nothing has been confirmed by this gate. How does the hotel know which message to trust? The answer is a check that connects the message to a secret the systems already share.

Visual direction: Keep OTA, verifier and PMS together. Neutral A/B enter separate visible routes; receiver decisions precede A movement and B stop. Green means signature-verified, not booking-confirmed.

Measured cues: match 00:25.14, mismatch 00:28.03, move 00:30.04.

## 00:45 | guest-books

Chapter: The Real-World Setup  
Heading: Start with a guest, not a server.  
Visual layout: context  
On-screen context: Illustrative OTA → hotel PMS workflow  
On-screen details: Guest chooses a room; Agency records a booking event; Hotel receives a notification  
Window: 00:45.06 to 01:08.02; narration 21.936s.

Narration: Start with Maya, a fictional guest booking two nights through an online travel agency. The agency records the event in its own system. The hotel uses a separate property management system, or PMS, to manage its operations. These systems need to exchange information, but they do not share one database or one moment of execution.

Visual direction: Connect the guest booking event to agency notification and hotel reception without equating notification with reservation confirmation.

Measured cues: send 00:51.06.

## 01:08 | notification

Chapter: The Real-World Setup  
Heading: A webhook is a notification.  
Visual layout: context  
On-screen context: Delivery is not the business decision  
On-screen details: booking.created; Fictional reference · BK-204; Notification ≠ confirmed reservation  
Window: 01:08.02 to 01:29.24; narration 20.808s.

Narration: Instead of making the hotel repeatedly ask whether anything changed, the agency sends a notification when the event happens. That notification is called a webhook. Here, it says booking created, with the fictional reference B K two zero four. The receiving hotel still has work to do before applying the message to its own records.

Visual direction: Connect the guest booking event to agency notification and hotel reception without equating notification with reservation confirmation.

Measured cues: send 01:12.06, arrival 01:24.03.

## 01:29 | contract

Chapter: The Real-World Setup  
Heading: Agree on a contract first.  
Visual layout: envelope  
On-screen context: Illustrative protocol · not a universal OTA/PMS standard  
On-screen details: Body: event + booking details; Headers: timestamp + signature; Secret: provisioned separately  
Window: 01:29.24 to 01:53.10; narration 22.632s.

Narration: This is an illustrative integration, not a claim about every travel agency or hotel product. Real providers define their own delivery contracts. Our example agrees on a message format, a signing rule, and a shared secret provisioned separately. The signature travels with each delivery. The secret does not travel with the notification.

Visual direction: Separate delivery contents from local-only secrets and show an explicit A identity.

Measured cues: send 01:46.09.

## 01:53 | two-questions

Chapter: The Real-World Setup  
Heading: Two different questions.  
Visual layout: validation  
On-screen context: Authenticity and business validity have different jobs  
On-screen details: 1 · Is this message authentic?; 2 · Is this booking change valid?; The verifier answers question 1  
Window: 01:53.10 to 02:18.24; narration 24.552s.

Narration: Keep two questions separate. First, is this message authentic under our signing contract? Second, does the requested booking change make sense for the hotel? A genuine notification might contain an unknown property, invalid dates, or an unsupported event. Signature verification is an entry check. It is not permission to skip normal booking validation.

Visual direction: Show successive checks with distinct purposes. No signature step changes a booking.

Measured cues: move 02:00.17.

## 02:18 | follow-a

Chapter: Follow the Flow  
Heading: Follow the same message A.  
Visual layout: route  
On-screen context: Stable identity · A represents one fictional notification  
On-screen details: A · BK-204; Agency output → Hotel entry; Still unverified  
Window: 02:18.24 to 02:39.22; narration 20.016s.

Narration: Now follow message A. It starts at the agency's output port and travels along the visible route to the hotel. The letter A stays attached so we can track this one notification. When it reaches the hotel entry, the port reacts. Arrival means the bytes were received, not that the hotel trusts them.

Visual direction: Track packet A or B with a short path highlight; react at the receiving port only on arrival. Both stay neutral before verification.

Measured cues: send 02:21.20, arrival 02:31.07.

## 02:39 | envelope-a

Chapter: Follow the Flow  
Heading: Open the envelope, keep the bytes.  
Visual layout: envelope  
On-screen context: Fictional payload · no real guest information  
On-screen details: Event ID · evt-204; Booking · BK-204 / 2 nights; Signature · received separately  
Window: 02:39.22 to 03:04.14; narration 23.832s.

Narration: Think of the delivery as an envelope with distinct parts. The body contains the event identifier and booking details. The request also carries a signature value and, in this example, a delivery timestamp. We can inspect those parts without treating their contents as trusted instructions. In particular, a familiar booking reference cannot authenticate the message.

Visual direction: Separate delivery contents from local-only secrets and show an explicit A identity.

Measured cues: send 02:44.06.

## 03:04 | separate-b

Chapter: Follow the Flow  
Heading: A second source reaches the same gate.  
Visual layout: route  
On-screen context: A and B remain neutral until the receiver decides  
On-screen details: A · Agency route; B · Separate route; Same verification boundary  
Window: 03:04.14 to 03:26.29; narration 21.600s.

Narration: A second message, B, approaches from a separate source. It may claim to describe the same booking. The routes join at the same hotel boundary, and both messages face the same verification rule. We keep both packets neutral here. A sender's claim, a source label, or a plausible payload is not the receiver's decision.

Visual direction: Track packet A or B with a short path highlight; react at the receiving port only on arrival. Both stay neutral before verification.

Measured cues: send 03:05.02, arrival 03:12.09.

## 03:26 | before-effects

Chapter: Follow the Flow  
Heading: No booking changes before the check.  
Visual layout: validation  
On-screen context: The trust boundary is before business side effects  
On-screen details: Receive bytes; Verify signature; Then evaluate booking rules  
Window: 03:26.29 to 03:50.13; narration 22.536s.

Narration: The order matters. Receive the request, preserve the bytes needed for verification, and run the signature check before any booking mutation. Do not create a provisional reservation and promise to check later. If the request fails authentication, the business action must never have happened. That boundary is what the gate in our diagram represents.

Visual direction: Show successive checks with distinct purposes. No signature step changes a booking.

Measured cues: move 03:34.12.

## 03:50 | travel-and-store

Chapter: Follow the Flow  
Heading: What travels? What stays local?  
Visual layout: envelope  
On-screen context: The shared secret stays inside each system  
On-screen details: Travels: body + timestamp + signature; Local only: sender secret K; Local only: receiver secret K  
Window: 03:50.13 to 04:13.29; narration 22.608s.

Narration: Before we open the mechanism, notice what crosses the connector. The notification body and its signature cross the network. Each system keeps its own local copy of the same shared secret. The receiver does not ask the incoming message to supply that secret. Otherwise, an untrusted sender could choose the very key used to judge its own request.

Visual direction: Separate delivery contents from local-only secrets and show an explicit A identity.

Measured cues: send 03:57.13.

## 04:13 | hmac-name

Chapter: Under the Hood  
Heading: HMAC-SHA256 makes a keyed check.  
Visual layout: sign  
On-screen context: Message authentication · not encryption  
On-screen details: Agreed signed bytes; Local shared secret K; HMAC-SHA256 → signature  
Window: 04:13.29 to 04:36.07; narration 21.360s.

Narration: The mechanism is called H M A C, a message authentication code built with a shared secret and a hash function. Our example uses SHA two fifty six. You do not need to invent the cryptography. The important relationship is that the agreed message bytes and the secret together produce a value the receiver can independently calculate.

Visual direction: Show agreed bytes entering HMAC-SHA256, local secret inside the system, and the signature result. Distinguish sender signing from receiver recomputation.

Measured cues: process 04:31.11.

## 04:36 | sender-signs

Chapter: Under the Hood  
Heading: The sender computes the signature.  
Visual layout: sign  
On-screen context: Secret K stays in the agency system  
On-screen details: Sender: HMAC-SHA256(K, signed bytes); Output: signature value; Attach signature; keep K local  
Window: 04:36.07 to 04:58.19; narration 21.480s.

Narration: On the sending side, the agency takes the agreed signed bytes and its local secret. It computes a signature, then attaches that result to the delivery. The secret remains inside the agency system. The packet carries the result of using the key, not the key itself. That difference is essential to the trust relationship.

Visual direction: Show agreed bytes entering HMAC-SHA256, local secret inside the system, and the signature result. Distinguish sender signing from receiver recomputation.

Measured cues: process 04:42.02, send 04:43.18.

## 04:58 | signed-input

Chapter: Under the Hood  
Heading: Define the signed input exactly.  
Visual layout: bytes  
On-screen context: Illustrative v1 contract · UTF-8 timestamp + dot + raw body  
On-screen details: signed bytes = timestamp + '.' + raw body; Signature header = HMAC-SHA256(K, signed bytes); Timestamp is covered by the signature  
Window: 04:58.19 to 05:22.13; narration 22.872s.

Narration: For this illustrative version one contract, the signed input is the timestamp text, a dot separator, and the original body bytes. Both sides must agree on that exact construction, including encoding. The timestamp is therefore covered by the signature too. This is our example contract; an actual integration must follow its provider's documented rule instead.

Visual direction: Use readable raw input and rewritten JSON or explicit signed-input construction; highlight byte differences.

Measured cues: process 05:02.12.

## 05:22 | original-bytes

Chapter: Under the Hood  
Heading: Equivalent JSON can have different bytes.  
Visual layout: bytes  
On-screen context: Verify the agreed raw input before reserializing  
On-screen details: Original: {"nights":2,"ref":"BK-204"}; Rewritten: {"ref":"BK-204", "nights":2}; Same meaning · different byte sequence  
Window: 05:22.13 to 05:44.25; narration 21.480s.

Narration: Here is an easy implementation mistake. Two JSON objects can mean the same thing while using different bytes. A parser might change whitespace or the order of fields when it writes the object back out. If the contract signs the raw body, that rewritten JSON is not the signed input. Preserve the original bytes for verification.

Visual direction: Use readable raw input and rewritten JSON or explicit signed-input construction; highlight byte differences.

Measured cues: process 05:28.26.

## 05:44 | receiver-recomputes

Chapter: Under the Hood  
Heading: The hotel recomputes expected.  
Visual layout: sign  
On-screen context: Receiver uses its own local secret · never a supplied key  
On-screen details: Received signed bytes; Hotel's local copy of K; Expected = HMAC-SHA256(K, signed bytes)  
Window: 05:44.25 to 06:07.20; narration 21.912s.

Narration: At the hotel, the verifier uses the received original body, the agreed timestamp representation, and the hotel's own copy of the shared secret. It computes the expected signature locally. Nothing asks the agency to reveal its secret during this delivery. The two sides can reach the same result because they began with the same key and signed bytes.

Visual direction: Show agreed bytes entering HMAC-SHA256, local secret inside the system, and the signature result. Distinguish sender signing from receiver recomputation.

Measured cues: process 05:54.00.

## 06:07 | compare-a

Chapter: Under the Hood  
Heading: A: received matches expected.  
Visual layout: compare  
On-screen context: Symbolic marks represent full signature values  
On-screen details: Received and Expected are separate values; Compare before moving the packet; A matches → Verified  
Window: 06:07.20 to 06:32.12; narration 23.808s.

Narration: Now compare the received signature with the expected signature. These short marks stand in for full values; they are not real credentials. For A, both sides agree. A matches. The verifier can mark this message verified. That result says the signed input passed the shared secret check. It does not say that a room has been booked.

Visual direction: Verifier and Received/Expected panel share a close-up. Emphasize the active row, reveal the result at its spoken cue, keep packets docked.

Measured cues: process 06:08.08, match 06:19.22.

## 06:32 | compare-b

Chapter: Under the Hood  
Heading: B: received does not match expected.  
Visual layout: compare  
On-screen context: B is decided at the receiver, not on the incoming route  
On-screen details: B's differing mark is highlighted; Mismatch → Rejected; Stop before booking changes  
Window: 06:32.12 to 06:56.25; narration 23.520s.

Narration: Apply the same procedure to B. The received signature differs from the expected value computed at the hotel. B does not match. The receiver rejects it and stops processing before booking changes. We do not need to guess whether a field was modified, the wrong key was used, or the sender was unauthorized. A failed check is enough to stop.

Visual direction: Verifier and Received/Expected panel share a close-up. Emphasize the active row, reveal the result at its spoken cue, keep packets docked.

Measured cues: process 06:33.14, mismatch 06:40.24.

## 06:56 | safe-compare

Chapter: Under the Hood  
Heading: Use a supported verification routine.  
Visual layout: compare  
On-screen context: Validate format and length; compare safely  
On-screen details: Provider SDK or established crypto API; Expected encoding + supported version; Constant-time comparison where required  
Window: 06:56.25 to 07:24.03; narration 26.352s.

Narration: In application code, use the provider's verification library or supported cryptographic APIs. Validate the signature format and decode it correctly. Where you compare values yourself, use the platform's constant time comparison with the required length checks. A safe comparison routine does not automatically make every surrounding line safe. Keep the whole verification path consistent with the contract.

Visual direction: Verifier and Received/Expected panel share a close-up. Emphasize the active row, reveal the result at its spoken cue, keep packets docked.

Measured cues: process 07:10.16.

## 07:24 | what-it-proves

Chapter: Under the Hood  
Heading: Authenticates. Detects changes. Does not encrypt.  
Visual layout: envelope  
On-screen context: A holder of K can create signatures · protect both copies  
On-screen details: Integrity of the signed input; Authentication under the shared-key contract; No confidentiality or freshness by HMAC alone  
Window: 07:24.03 to 07:48.02; narration 23.064s.

Narration: Be precise about what this proves. H M A C authenticates the signed message under the shared key relationship and detects modification of that input. It does not encrypt the booking details. Anyone holding the secret can produce valid signatures, so key protection matters. And a matching signature alone cannot tell us when a delivery was received before.

Visual direction: Separate delivery contents from local-only secrets and show an explicit A identity.

Measured cues: process 07:34.16.

## 07:48 | verified-next

Chapter: Under the Hood  
Heading: Signature → freshness + dedupe → booking rules.
Visual layout: overview  
On-screen context: Signature success is not reservation confirmation  
On-screen details: A moves to the receiving port; B remains stopped at the verifier; Booking rules still apply  
Window: 07:48.02 to 08:12.02; narration 23.088s.

Narration: With the comparison complete, A moves to booking validation. The receiving port lights up when the packet arrives. B stays at the verifier's stop point. The hotel can now evaluate the verified event against its business rules. A notification about a real event can still be unsuitable for the requested change, so this next node remains a separate decision.

Visual direction: Keep OTA, verifier and PMS together. Neutral A/B enter separate visible routes; receiver decisions precede A movement and B stop. Green means signature-verified, not booking-confirmed.

Measured cues: move 07:50.08, arrival 07:54.04, mismatch 07:56.07.

## 08:12 | failure-detail

Chapter: When Things Go Wrong  
Heading: A small body change breaks the comparison.  
Visual layout: compare  
On-screen context: Fictional edit: nights 2 → 3 · old signature retained  
On-screen details: Received body changed; Received signature stayed the same; Expected changes → mismatch  
Window: 08:12.02 to 08:36.11; narration 23.400s.

Narration: Imagine the body originally said two nights, but the delivered body now says three. The old signature is still attached. The receiver recomputes over the bytes it actually received, so the expected value changes. The comparison fails. The useful outcome is not a warning after a booking update. It is that the booking update never runs.

Visual direction: Verifier and Received/Expected panel share a close-up. Emphasize the active row, reveal the result at its spoken cue, keep packets docked.

Measured cues: process 08:16.04, mismatch 08:26.26.

## 08:36 | missing-and-debug

Chapter: When Things Go Wrong  
Heading: Missing is not a special permission.  
Visual layout: compare  
On-screen context: Reject missing, malformed or mismatched signatures  
On-screen details: Missing signature → stop; Check configuration without exposing secrets; Do not bypass the gate to fix delivery  
Window: 08:36.11 to 09:01.02; narration 23.784s.

Narration: A missing or malformed signature also stops the request. During integration, a mismatch may be a configuration error rather than an attack. Check the configured endpoint secret, byte handling, and provider contract in a controlled test. Do not fix an error by disabling verification in the production path, and do not put secrets or sensitive booking payloads into diagnostic logs.

Visual direction: Verifier and Received/Expected panel share a close-up. Emphasize the active row, reveal the result at its spoken cue, keep packets docked.

Measured cues: mismatch 08:38.28.

## 09:01 | replay

Chapter: When Things Go Wrong  
Heading: A valid signature can arrive again.  
Visual layout: freshness  
On-screen context: Signature validity does not establish freshness  
On-screen details: Original A · valid signature; Old A replay · same valid signature; Freshness is a separate check  
Window: 09:01.02 to 09:23.13; narration 21.456s.

Narration: Now consider a different problem. Someone sends an old signed delivery again without changing any signed bytes. The signature can still match. H M A C has no memory of previous deliveries and does not establish freshness by itself. We need a distinct freshness rule, not a different color for the same signature comparison.

Visual direction: Show a valid old delivery and a separate clock check on the authenticated timestamp. Do not merge freshness with HMAC or deduplication.

Measured cues: process 09:05.06, match 09:09.09.

## 09:23 | timestamp

Chapter: When Things Go Wrong  
Heading: Check the authenticated timestamp separately.  
Visual layout: freshness  
On-screen context: Illustrative tolerance · follow the actual provider contract  
On-screen details: Signature covers timestamp + raw body; Then compare signed time to receiver clock; Too old or too far ahead → stop  
Window: 09:23.13 to 09:48.00; narration 23.640s.

Narration: In our example, first verify the signature covering the timestamp and body. Then compare that authenticated timestamp with the receiver's clock using the agreed tolerance. A delivery outside that window is too old, or too far in the future. Changing the timestamp to now would change the signed input and require a new valid signature. Clock management is part of this policy.

Visual direction: Show a valid old delivery and a separate clock check on the authenticated timestamp. Do not merge freshness with HMAC or deduplication.

Measured cues: process 09:28.29, mismatch 09:35.01.

## 09:48 | duplicate

Chapter: When Things Go Wrong  
Heading: Fresh can still mean already processed.  
Visual layout: dedupe  
On-screen context: Deduplication and idempotency protect business effects  
On-screen details: Valid + fresh delivery; Event evt-204 already handled; No second booking mutation  
Window: 09:48.00 to 10:14.03; narration 25.200s.

Narration: Freshness is not deduplication. A legitimate retry can arrive within the allowed window after the first delivery already succeeded. Use the provider's documented event identity to recognize repeated work. Idempotent business processing makes that repetition safe. In our example, event two zero four must not create two booking mutations simply because the network delivered it twice.

Visual direction: Show valid/fresh retry, durable event record and prevented second mutation. Coordinate work claims with effects.

Measured cues: process 09:55.13, duplicate 10:00.02.

## 10:14 | atomic-and-order

Chapter: When Things Go Wrong  
Heading: Make the business effect safe to repeat.  
Visual layout: dedupe  
On-screen context: Coordinate deduplication with durable processing  
On-screen details: Verify → Freshness → Deduplicate; Coordinate event claim + business effect; Validate booking rules before mutation  
Window: 10:14.03 to 10:39.17; narration 24.552s.

Narration: Be careful with the gap between marking an event processed and changing the booking. A crash in that gap can lose work, and simultaneous retries can race. Coordinate deduplication with durable processing using the application's established transaction or queue pattern. The order is deliberate: authenticate, apply freshness policy, handle repeated work, and still validate the booking change itself.

Visual direction: Show valid/fresh retry, durable event record and prevented second mutation. Coordinate work claims with effects.

Measured cues: process 10:21.18, duplicate 10:34.20.

## 10:39 | recap

Chapter: Takeaways  
Heading: Return to the two messages.  
Visual layout: overview  
On-screen context: One verified path · one clear stop point  
On-screen details: A · Signature → Freshness + dedupe → Booking validation; B · Rejected at verifier; Check the message before acting on it
Window: 10:39.17 to 11:03.29; narration 23.496s.

Narration: Return to the two plausible messages. The hotel does not trust A because of its appearance. It checks the signature against the expected value computed from the agreed bytes and local secret. A matches. B fails. A moves toward booking validation, while B stops at the gate. That is the answer to the question we started with.

Visual direction: Keep OTA, verifier and PMS together. Neutral A/B enter separate visible routes; receiver decisions precede A movement and B stop. Green means signature-verified, not booking-confirmed.

Measured cues: match 10:52.19, mismatch 10:54.10, move 10:56.02.

## 11:03 | layers

Chapter: Takeaways  
Heading: Different checks answer different questions.  
Visual layout: validation  
On-screen context: Authentic ≠ fresh ≠ new ≠ valid booking  
On-screen details: Signature: authentic signed input?; Freshness / dedupe: old or repeated?; Business rules: valid booking change?  
Window: 11:03.29 to 11:32.02; narration 27.192s.

Narration: Remember the layers. The signature asks whether this signed message is authentic under the shared key contract. Freshness asks whether its authenticated time is acceptable. Deduplication and idempotency address repeated processing. Booking validation asks whether this change is valid for the hotel. Passing one layer never erases the purpose of the next. Check a message before acting on it.

Visual direction: Show successive checks with distinct purposes. No signature step changes a booking.

Measured cues: process 11:04.17.

## 11:32 | build-goal

Chapter: Takeaways  
Heading: Build It With AI  
Visual layout: implementation  
On-screen context: Adapt verification to your provider contract.
On-screen details: Goal: verify your webhook before side effects; Inspect your handler + provider contract first; Use established libraries and project conventions  
Window: 11:32.02 to 11:58.06; narration 25.224s.

Narration: You can apply this to your own application with an A I coding agent. The goal is a webhook handler that verifies before business side effects. Ask the agent to inspect your existing handler and provider contract first. Use the project's established verification library or supported cryptographic APIs. The complete copyable prompt is in the description, ready to adapt to your codebase.

Visual direction: Show the implementation goal, acceptance checks and instruction to copy the complete prompt from the description.

Measured cues: process 11:37.18.

## 11:58 | build-tests

Chapter: Takeaways  
Heading: Make the boundary testable.  
Visual layout: implementation  
On-screen context: Failed verification must never reach booking mutations  
On-screen details: Test valid, invalid and missing signatures; Test altered bytes, stale time and duplicates; Verified messages still need booking validation  
Window: 11:58.06 to 12:27.12; narration 28.272s.

Narration: The prompt asks for local tests that prove the boundary. A valid message can reach normal booking validation. An invalid or missing signature cannot reach booking mutations. Add altered byte tests and, where the provider contract supports them, stale timestamp and duplicate delivery tests. Make repeated deliveries safe without quietly discarding recoverable work. Report the verification results, not just the code changes.

Visual direction: Show the implementation goal, acceptance checks and instruction to copy the complete prompt from the description.

Measured cues: process 11:59.25.

## 12:27 | closing

Chapter: Takeaways  
Heading: Check before you act.  
Visual layout: overview  
On-screen context: Signature verification opens the next check. It does not confirm a booking.  
On-screen details: Keep signed bytes intact; Keep the shared secret local; Let verified messages reach normal validation  
Window: 12:27.12 to 12:53.00; narration 24.672s.

Narration: Keep the principle simple. Preserve what was signed. Keep the shared secret local. Verify before you act, then give freshness, repeated delivery, and business validation their own jobs. That is how a small check at a system boundary can protect a much larger workflow. The signature opens the next check. It never confirms a booking on its own.

Visual direction: Keep OTA, verifier and PMS together. Neutral A/B enter separate visible routes; receiver decisions precede A movement and B stop. Green means signature-verified, not booking-confirmed.

Measured cues: match 12:35.05, move 12:47.11.
