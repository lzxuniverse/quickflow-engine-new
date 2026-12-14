# Shared flow clarity defaults - 2026-12-14

## ENGINE

- `src/diagram.tsx`: default compact secondary nodes; explicit hero treatment and frame-driven focus; normalized optional artwork slot; plain node names without pedestals/label leaders; centered envelope and compact ID; thin continuous routes with inset arrows, cyan leading pulse, dark state badges and subdued ownership boundaries; dark stacked comparison panel with episode-supplied identity heading. Existing public node/connector/state APIs remain available. Default generic artwork has no hotel names, webhook topology or logo assets.
- `src/style2/tokens.ts`, `src/style2/layout.ts`: shared visual tokens, 2.5px idle routes / 3px trace, 16px pulse lead, 30px labels, compact depth, no-pedestal artwork bounds and below-icon label anchors.
- `src/style2/presentation.tsx`: promoted dark glass RaisedCard with light text, wrapping, subtle bevel/backplate and active-step emphasis. CompletePrompt inherits the default instead of requiring a local duplicate.
- `src/style2/index.ts`: normal new-video entry re-exports the production scene/components/tokens/helpers. Existing direct imports inherit the same implementations.
- `src/style2/DefaultsExample.tsx`, `src/index.tsx`: independent Engine-labs / QuickFlowDefaults example through the normal API. No qf2 imports, assets, content, custom styling or override stylesheet. Only the focal node explicitly chooses hero; source and service omit treatment to exercise defaults. No other episode source files were manually edited.
- `src/style2/defaults.test.tsx`, `package.json`: two focused shared-default contract checks included in the existing npm run check workflow.
- `AGENTS.md`, `docs/VISUAL_DNA.md`: canonical implemented policy and entry-point instructions updated in place, replacing superseded plate/pedestal/white-card requirements. Brand navy, accents, fonts, scene heading/footer regions and mechanical transition conventions remain intact.
- `scripts/shared-defaults-preview-check.mjs`, `docs/shared-defaults-check.json`: deterministic live Studio evidence for the generic normal-API consumer.

The shared code does not import episode code/assets or contain qf2-specific overrides. The independent example imports only Remotion and the shared scene entry. Shared changes are independently usable without the qf2 migration.

## EPISODE

`src/qf2/Qf2.tsx` now uses shared Connector, RoutePulse, Packet, OutcomeBadge, ComparisonPanel, RaisedCard and CompletePrompt. Removed the duplicated qf2-local FlowPrimitives and GlassPresentation implementations and the qf2-scoped boundary/leader CSS. `ReferenceArtwork.tsx` now contains only hotel/reservation/source identity shapes, captions and illustrative logos, passed through the shared IsoNode artwork slot; the engine owns its sizing, focus, labels and port rendering. HMAC explicitly chooses hero. Senders, freshness and PMS inherit compact defaults and retain episode-controlled attention/cues. The comparison heading Webhook remains episode content rather than an engine default. Existing qf2 composition ID, 1920x1080 resolution, 30fps, 23,190 frames, script, topology, narration, scene order, cues and SRT sidecar are preserved. The preceding approved route-geometry changes in model.ts remain episode-owned.

Updated `src/qf2/flow-preview-check.mjs` to inspect shared plain-label markup after migration. `docs/qf2/flow-preview-check.json` records the actual checks.

## Checks completed

- `npm run check` once: TypeScript plus 7 existing qf2 checks and 2 focused ENGINE checks, all 9 passed. Existing checks include narration source hashes, final timeline, decision/movement cues and English SRT content/timing.
- `node src/qf2/flow-preview-check.mjs`: passed the three Hook states and five related scene samples. Added the explicit arrival-frame sample with `--arrival-only`, without repeating the other samples. Evidence checks one A/B instance, centers on visible routes at sampled Hook states, port attachments within 0.01px, one rejection marker where expected, finite geometry and no plain-node-label overlap.
- `node scripts/shared-defaults-preview-check.mjs` once: passed generic QuickFlowDefaults at frames 60 and 120. Source/service inherit compact treatment; focal node is hero; 3 plain labels; 0 label plates/leaders; 2 dark glass cards with white text; 2.5px routes / 1.25px boundary; attached endpoints within 0.01px; one packet; cyan pulse while moving and absent after settling; 0 override style elements and 0 episode markup. The direct entry-source checks confirm no episode imports in the normal API/example.
- `git diff --check`: clean.

No screenshot inspection, subjective visual review, media render/export, listening audit, publishing, upload or automatic review loop. DOM/geometry checks do not establish aesthetic quality or small-preview readability; owner visual approval remains separate.

## Studio QC locations

- qf2 packet arrival: 00:08.333, frame 250. Inbound travel: 00:05.000, frame 150.
- qf2 accept/reject: 00:28.100, frame 843.
- qf2 downstream handoff: 00:32.133, frame 964.
- qf2 context/signing/comparison/freshness/dedupe: 00:53.533 / 04:43.733 / 06:40.800 / 09:29.633 / 10:00.067.
- QuickFlowDefaults normal-entry example: 00:02.000 (frame 60) and 00:04.000 (frame 120).

Studio: http://localhost:3000/qf2 and http://localhost:3000/QuickFlowDefaults.

## Split and integration order

No commits or merges created. Review ENGINE files and its independent evidence as one shared patch first. Then review the qf2 migration and its episode evidence as an EPISODE patch, which depends on that ENGINE API. Prior uncommitted qf2 layout work is preserved; do not move a mixed branch into main wholesale. Shared defaults are implemented in wt-cx/cx and have not been integrated into main or AG's separate worktree. After reviewed ENGINE integration, update each clean agent branch from main through the existing workflow.
