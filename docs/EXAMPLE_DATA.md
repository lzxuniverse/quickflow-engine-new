# Example data ownership

**Room 101** in [config/examples.json](../config/examples.json) is a historical/legacy example fixture used by `qf3` and existing unit tests. It is **not** a mandatory domain or illustrative-value requirement for new productions: each new video uses the domain, scenarios, actors, and illustrative values supplied in its own `INPUT.zip`. Never migrate older videos or override a new `INPUT.zip`'s creative values with this fixture.

The current INPUT.zip and chapter JSON own the video's illustrative values, labels, payloads and spoken forms. Keep them consistent within that video. A domain may be reused or changed independently of previous videos; neither is required. Never infer values or creative decisions from production IDs, series membership or historical packages. Preserve intentional continuity only when explicitly supplied in the current package. Keep domain data outside diagram, typography and motion renderers.

[config/examples.json](../config/examples.json) remains the source for the legacy fixture only. Existing explicit TypeScript consumers import `bookingExample` from `src/examples`; Python consumers read it through `example_config`. Preserve those APIs and values for compatibility; new productions do not need to consume or change them.

| Role | Legacy fixture form |
| --- | --- |
| Entity | Hotel Room |
| Room identifier | string `"101"` |
| Display | Room 101 |
| Voice | Room one-oh-one; TTS text `room one oh one` |
| Payload | `"room_number": "101"` |
| Alphanumeric illustration | 101A, spoken `one oh one A` |

Derive labels and payload values from the current video's creative data. Its chapter JSON and readable script mirror must agree with each other before narration generation, including trigger phrases; they do not need to match the legacy fixture. Room identifiers, dates, availability outcomes and transaction IDs are video-specific. Never silently change real external data or migrate existing videos to demonstrate instruction compliance.

## Revising a narrated example

Update the current video's working creative sources, displayed copy and payloads together. Preserve the original input archive and historical checkpoints. Refresh only changed standalone narration with the fixed channel voice and measured WordBoundary metadata; unchanged audio retains its verified bytes. Preserve existing scene windows when speech and causal motion fit, otherwise extend only necessary windows and synchronize downstream offsets without accelerating speech or packets.

The existing qf3 adapter supports `--refresh-scenes ID ...` with explicit `--replace-spoken-text OLD=NEW` and `--replace-caption-text OLD=NEW` mappings. Every spoken change must be declared; matching word counts alone do not authorize unrelated copy changes or reuse of its translations. It stages and caches audio under ignored `out`, verifies unchanged assets, then resolves existing semantic caption boundaries against measured old/new words. This mode requires matching script/word token topology; a word-count change fails with a request for explicit new semantic groups rather than copying translations by cue index. The production revision snapshot remains available for repeatable assembly; stale timeline, source or caption checkpoints cannot overwrite newer edits. Original TTS/script hashes and affected timeline/cue metadata are refreshed together.

Use shared scene-refresh and caption-delivery helpers to retain translations at measured semantic boundaries, update the configured full language set and Studio review data, and synchronize hashes and publication metadata. Preserve unchanged translation wording. Keep the roadmap's three-second post-audio hold, closing sequence, one-pass workflow, sound and receive contracts. Existing deterministic checks and affected Studio moments are sufficient; no new input schema, production stage, visual QA loop, media export or automatic Git operation.
