# Canonical fictional example data

The owner-selected booking example is **Room 101**. This is an editorial continuity choice, not a statistical claim about worldwide room numbering or memorability. Apply it to fictional hotel/booking-system examples in future productions and the current revised video; do not migrate older videos or rewrite real external room identifiers.

The single source of truth is [config/examples.json](../config/examples.json). TypeScript consumers import the readonly `bookingExample` from `src/examples`; Python production tools read the same file through `example_config`. Keep this domain data outside diagram, typography and motion renderers.

| Role | Canonical form |
| --- | --- |
| Entity | Hotel Room |
| Room identifier | string `"101"` |
| Display | Room 101 |
| Voice | Room one-oh-one; TTS text `room one oh one` |
| Payload | `"room_number": "101"` |
| Alphanumeric illustration | 101A, spoken `one oh one A` |

Derive labels and payload values from the shared configuration. Creative chapter JSON and its readable script mirror must agree with it before narration generation, including trigger phrases. Do not add an episode-specific canonical room setting or silently change real data. Domain-specific dates, availability outcomes and transaction IDs remain episode content.

## Revising a narrated example

Update the current video's working creative sources, displayed copy and payloads together. Preserve the original input archive and historical checkpoints. Refresh only changed standalone narration with the fixed channel voice and measured WordBoundary metadata; unchanged audio retains its verified bytes. Preserve existing scene windows when speech and causal motion fit, otherwise extend only necessary windows and synchronize downstream offsets without accelerating speech or packets.

The existing qf3 adapter supports `--refresh-scenes ID ...` with explicit `--replace-spoken-text OLD=NEW` and `--replace-caption-text OLD=NEW` mappings. Every spoken change must be declared; matching word counts alone do not authorize unrelated copy changes or reuse of its translations. It stages and caches audio under ignored `out`, verifies unchanged assets, then resolves existing semantic caption boundaries against measured old/new words. This mode requires matching script/word token topology; a word-count change fails with a request for explicit new semantic groups rather than copying translations by cue index. The production revision snapshot remains available for repeatable assembly; stale timeline, source or caption checkpoints cannot overwrite newer edits. Original TTS/script hashes and affected timeline/cue metadata are refreshed together.

Use shared scene-refresh and caption-delivery helpers to retain translations at measured semantic boundaries, update the configured full language set and Studio review data, and synchronize hashes and publication metadata. Preserve unchanged translation wording. Keep the roadmap's three-second post-audio hold, closing sequence, one-pass workflow, sound and receive contracts. Existing deterministic checks and affected Studio moments are sufficient; no new input schema, production stage, visual QA loop, media export or automatic Git operation.
