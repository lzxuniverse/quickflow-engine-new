# QuickFlow Canonical Typography v1.0 — Single Source of Truth

## Authority and preserved assets

The owner-approved integration source is `QuickFlow-Canonical-Typography-v1.0.zip`, SHA-256 `44d5f89584313074c4f4caf6cd8186f2165ee53f07e966cd8de655655182817c`. Its INTEGRATION_PROMPT.md and README.md were read and followed, subject to repository production restrictions. This document supersedes the older vector reconstruction and earlier plain-only display headline instructions for applicable brand display text. The original ZIP remains intact.

The package is an original manual reconstruction, not a recovered/identified font and not a promise of 100% pixel identity to its raster references. It includes the original 44 glyphs plus four centrally added technical symbols (48 total): A–Z, 0–9, space and `- . ? ! / : + _ , → ≠`. Lowercase normalizes to uppercase; en/em dashes normalize to hyphen. Font contours and glyph/material refinements must be made centrally, never copied into episodes.

The approved channel artwork remains `public/images/LZX - Quickflow metallic techno lettering.png` through shared ChannelName. Its source bytes, alpha, colors, viewport and placement are unchanged. Corner consumers use the [shared open channel underline](VISUAL_DNA.md#channel-underline--owner-correction-20-december-2026), with a single opening line reveal and traveling highlight; hero/plain consumers retain their original presentation. There is no enclosing plate; the underline never changes logo pixels or scene-title typography. Existing canonical-channel-name.png, canonical-logo.png, canonical-tagline.png and the Intro tagline implementation are preserved. Generated wordmark/specimen assets from this package are references only; owner approval is required before replacing any approved brand asset.

## Central implementation

| Location | Responsibility |
| --- | --- |
| `src/style2/canonical/glyphs.mjs` | The package polygon master used at runtime |
| `src/style2/canonical/typography.mjs` | Package tokens, normalization, explicit-line shaping, metallic/flat/mono SVG renderer |
| `src/style2/canonical/CanonicalTypography.tsx` | Memoized inline SVG React adapter with isolated resource IDs |
| `src/style2/canonical/CanonicalHeadline.tsx` and `layout.ts` | Existing engine API facade, shared safe-zone fitting, uniform scale, whole-label readable fallback and wrapper entrances |
| `src/style2/canonical/glyphs.ts` and `tokens.ts` | Legacy API views derived from the package master/tokens, not independent geometry/materials |
| `public/fonts/QuickFlowDisplay-Regular.ttf` | Flat TTF regenerated from the supplied contours with shared optical spacing/GPOS, registered as canonicalDisplayFont; SVG display does not depend on font installation |
| `scripts/canonical-typography/` | Adapted package glyph/font generator and standalone specimen tool |
| `public/images/typography-v1/` | Supplied reference images and specimens, not replacements for production brand assets |

The old renderer and hand-authored legacy glyph library have been replaced. Do not create another display font, renderer, per-video glyph table or material palette. Legacy font files may remain historical assets; new production must not use them. The TTF is flat geometry only; metallic effects are supplied by the one SVG renderer. Do not use its limited character set as a CSS fallback font for paragraphs or localized copy.

The renderer retains the package geometry/material defaults with the owner-approved readability correction: 100-unit cap height, engine-refined 8-unit minimum letter clearance and 72-unit word space, 126-unit line advance, 9-unit padding, #D946EF → #7563FF → #22D3EE whole-line gradient, 2.6-unit bevel and 1.2-right/6-down extrusion. Each explicit line is independently centered and gets the complete gradient. Treatments are metallic, flat and mono. The legacy metrics API exposes derived 1000-unit values for compatibility; it supplies no second set of contours or renderer.

## Engine usage and hierarchy

Import through the existing `src/style2/index.ts` entry point:

```tsx
import {CanonicalTypography, CanonicalHeadline} from '../style2';

// Inside an SVG; explicit lines, package proportions, no automatic wrapping.
<CanonicalTypography text={'CONNECT CURSOR\nTO CLOUD MCP'} width={1550} />

// Existing safe-zone scene API, with fixed 40px cap height and shared fitting.
<CanonicalHeadline text="TOOL DISCOVERY" x={72} y={96}
  fontSize={40} fit="fixed" maxWidth={1760} maxHeight={140}
  align="left" treatment="flat" />
```

CanonicalTypography accepts numeric width, optional x/y, treatment and opacity. Its height derives from the package aspect ratio. It emits inline SVG instead of the supplied HTML img adapter so existing SVG scene trees need no foreignObject, image decoding, installed font or external network resource. Resource IDs are isolated per instance. Generated material markup is memoized by text/treatment; frame changes animate wrapper position, reveal, opacity or uniform scale.

CanonicalHeadline retains existing text/lines, position, fit, region and wrapper animation props and adds treatment plus `fallback="readable" | "error"`. It derives measurements from package layout. Normal scene headlines stay at the shared 40px fixed size in the reserved lane; no per-scene shrinking or font overrides. The existing compatibility facade can select balanced word-boundary lines to fit a safe region; explicit line breaks are preferred for authored hero lettering. The package renderer itself never wraps. Alignment selects the block's position; lines retain package centering. Legacy specularSweep is no longer a separate material effect: only the supplied renderer treatment is used.

Shared roles:

- SceneCanvas headlines (qf2, qf3, DefaultsExample and Roadmap) use flat display; Style2MotionLab uses the same shared renderer.
- OpeningEmphasis and the main OutroThanks headline use metallic; short supporting closing display text uses flat when supported.
- Prominent authored chapter/hero titles use this central component. Compact top-right chapter navigation, the counter and long roadmap lists retain readable typography.
- The approved channel PNG and current Intro tagline remain unchanged. EndScreen's configurable reading sentence remains ReadableHeadline.
- Body text, subtitles, source code, tables, semantic actor labels, mechanism/data panels and explanatory card copy retain approved readable text. Do not convert these into heavy display lettering or change semantic actor/state colors.

Unsupported characters are never dropped. CanonicalTypography and the pure renderer fail explicitly. CanonicalHeadline routes the entire original label to existing ReadableHeadline by default and marks it `data-canonical-fallback="unsupported-glyph"`; `fallback="error"` makes this strict. Do not substitute individual letters, strip punctuation, invent a glyph or silently install another font. Empty labels, invalid dimensions and supported text that cannot fit a fixed region are errors.

## Maintenance and verification

Run the existing `npm run check`. It includes package tests plus engine compatibility, current qf2/qf3 headline fit/fallback, all three treatments, material bounds, unique SVG resources, deterministic entrances, approved channel hash and TTF character-map coverage. Rebuild contours/font only when intentionally editing the central master: `python scripts/canonical-typography/build_glyphs.py` (local fontTools required). `node scripts/canonical-typography/specimen.mjs` writes standalone HTML/SVG specimens from the same renderer; it does not render a Remotion composition.

The existing CanonicalHeadlineLab remains the single owner-facing typography preview. It now shows supplied package reference, generated CONNECT CURSOR / TO CLOUD MCP, generated LZX - QUICKFLOW specimen and a representative chapter title, plus flat/mono samples. It does not replace the approved channel artwork or create episode revisions.

Remotion compatibility is checked by TypeScript and a non-media JS bundle of the existing entry point. No composition frames/stills/video are exported, no automated visual comparison/QA is run, and final visual approval remains with the owner. Package requests for canvas comparisons are deferred to that owner review under repository rules. Preserve chapter JSON contracts, narration, audio, timelines, SRT and thumbnail workflow exclusions.


## Word legibility and optical spacing — owner correction

Word boundaries must be clearly distinguishable from spacing inside a word. Do not use fixed bounding-box advances alone: shapes such as L followed by T otherwise create excessive internal white space that competes with the word break. Canonical spacing now comes from `src/style2/canonical/spacing.mjs`, shared by SVG shaping, fitting, multiline centering and the generated TTF. Normalized cap-relative values: 8-unit minimum ink clearance, 72-unit actual space between words, 40 units around a spaced hyphen, and at most 35 units of optical tightening within an alphanumeric word. Pair advances are derived from exterior glyph scanlines and cached, not from per-title offsets or replacement geometry. Punctuation keeps conservative advances.

Spaces are real layout boundaries: normalize repeated spaces and stop kerning at a word break. For example, the L–T advance is 54 units instead of the original 84, keeping the RESULTS ending together; word breaks increase from the package's original 37-unit effective gap to 72. T–S retains enough room for the actual overlapping-height ink surfaces, rather than forcing silhouettes to collide. Keep glyph contours, authored colors, material and uniform scaling unchanged. All treatments and all compositions must use the same shaper; never patch spacing in one scene, stretch text or manually position letters. Long headlines wrap at word boundaries using the existing fixed-size safe-zone policy.

The font generator calls this JavaScript spacing source and writes matching horizontal metrics and OpenType GPOS kerning (387 adjustments), preserving the supplied contours. The integrated TTF is now an engine-refined derivative (Version 1.001), not byte-identical to the original package font; the original ZIP and all approved static artwork remain intact. Supplied package reference/specimen images retain their original appearance; the existing live CanonicalHeadlineLab uses the updated renderer. Lightweight tests cover sentence word breaks, LTS regression, all alphanumeric pairs/triples for ink clearance, treatment geometry consistency, TTF GPOS presence and current composition fit. Final visual reading comfort remains for owner review; no automated visual QA or media export is added.


## Scene title scale and chapter navigation — owner correction

The shared scene-title cap height is now 40px on the 1920x1080 canvas, reduced from 54px. Use sceneDesign.headlineSize for every normal SceneCanvas kind, including the opening and roadmap; no per-scene/per-chapter sizes or automatic individual shrinking. This owner correction supersedes the earlier 54px default. Keep the canonical flat treatment, shared optical spacing and existing reserved lane. Dedicated focal hero/closing treatments remain separate from routine scene headers.

Top-right chapter titles and CHAPTER X OF N use the existing readable font and the same solid cyan #22D3EE from chapterNavigationDesign. They are compact navigation, not another hero headline; do not apply the heavy display face/gradient to them merely for uniformity. The approved channel artwork remains the brand identity, the canonical scene title states the teaching point, and the chapter label supplies orientation. Keep titles/counters legible and subordinate.


## Uniform scene headlines — technical symbol coverage

SceneCanvas always uses CanonicalHeadline with flat treatment, the central gradient and the shared 40px fixed cap height. It explicitly selects fallback="error": a new unsupported display character must be handled in the central glyph master, rather than silently switching one scene to a different font/color/size. This supersedes the earlier general whole-label automatic-fallback policy for this scene-header role only. General CanonicalHeadline use outside scene headers may still explicitly route whole labels to ReadableHeadline; body/labels/code/subtitles remain readable.

The original package lacked underscore, comma, right arrow and not-equal. They are now registered in the same contour master and regenerated into the same SVG library and flat TTF (Version 1.002), with the existing spacing/material rules. Not-equal uses one merged contour to avoid overlapping even-odd paths punching holes. Existing scene copy, including DEFINITION ≠ RESULT and CHECK ≠ RESERVATION, is preserved. Current qf2/qf3 scene headers must have complete glyph coverage. Keep the compact top-right chapter title/counter in their existing centralized readable style; do not conflate scene headline with chapter navigation or introduce scene-specific typography overrides.


## Concise canonical scene headlines — owner-approved editorial update

Keep canonical scene titles uppercase and use one short, concrete teaching phrase, usually 2–6 words. This is an editorial target, not a runtime word-count limit. Prefer concept/mechanism names over incomplete clauses, long conversational questions or abstract slogans. For example, use TOOL SELECTION rather than MODEL CHOOSES, and FROM TOOL RESULT TO AI rather than HOW DOES A REAL RESULT REACH AI?. Preserve meaningful contrasts such as BOOKED ≠ UNKNOWN and essential technical method/state identifiers. Short protocol identifiers may legitimately be one token. Do not truncate, strip punctuation or remove characters automatically.

Narration and data panels carry explanation and example values; keep those unchanged when editing only scene titles. Where the lesson is request/response matching, use REQUEST CORRELATION and RESPONSE CORRELATION while retaining actual request ID 2 in the diagram/panels/source. Write production copy in the existing scene data; shared Engine code owns uppercase normalization, glyphs, spacing, gradient, 40px fixed cap height and safe-zone wrapping. Do not switch to sentence case with an uppercase-only glyph set, shrink individual headlines or create episode-specific typography rules. Keep chapter navigation titles and editorial/source packages intact unless separately requested. This update applies to future authored headlines and the approved qf3 revisions, without a new production stage or QA gate.
