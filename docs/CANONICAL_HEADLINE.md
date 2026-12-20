# CanonicalHeadline — LZX QUICKFLOW vector typography

## Authority and reference

The owner task and `public/images/canonical-thumbnail.jpg` are the authoritative display-type reference. This replaces the prior Arial / QuickFlow Block / QuickFlow Reference approximations for display headlines, channel names and closings. Body copy, diagram names, badges and card text remain readable Arial. No change to episode content, narration, audio, captions or timing is required.

The supplied raster was inspected at native 1672 × 941 resolution. Primary evidence is **CONNECT CURSOR / TO CLOUD MCP**: extended squared faces, heavy structural strokes, roughly 45-degree chamfers, rectangular counters, straight cap/baselines and shallow depth. The two face rows are roughly y124–228 and y255–361; these are manual estimates excluding shadows, not calibrated contour tracing. Normalization uses cap top 0 / baseline 1000. Approximate widths: C 1000, O 1100, N 1120, M 1240; structural strokes approximately 250–320 units, chamfers approximately 155 units. Final editable outline/advance data lives in glyphs.ts, rather than a font-generation script.

### Font identification and provenance

No exact source font has been established. Browser specimens of the bundled Orbitron, Russo One and Black Ops One were compared with the supplied raster: Orbitron/Russo retain different corner/counter and stroke proportions; Black Ops One has stencil breaks absent from the reference. Ethnocentric was not verified as the source and is not bundled or relied on. This is not an exhaustive search of commercial fonts.

The implementation therefore uses original SVG polygons, with no runtime font loading and no borrowed font outlines. Primary reference characters **C O N E T U R S L D M P** are marked `reference-reconstructed`; all other characters are `extrapolated` in their metrics. Neither tag means exact pixel tracing. Additional letters visible in the small header/footer are not treated as proof of the primary headline's complete source alphabet.

Supported: A–Z, 0–9, spaces, hyphen, colon, period, slash, plus, ampersand, question/exclamation marks and parentheses. Also included: comma, apostrophe, double quote, underscore, equals/not-equals, right/bidirectional arrows, bullet and #. Unicode dashes/curly quotes are explicitly normalized; lowercase becomes uppercase. Unsupported characters throw an error naming the code point. There is no silent system-font fallback.

## Files and ownership

| File | Responsibility |
| --- | --- |
| src/style2/canonical/glyphs.ts | Local outlines, advances, ink extents and provenance |
| src/style2/canonical/tokens.ts | Official gradient, proportional lighting, depth, spacing and bounded effects |
| src/style2/canonical/layout.ts | Pure measurement, optical kerning, balanced one/two-line fit and validation |
| src/style2/canonical/CanonicalHeadline.tsx | Layered SVG, unique resources and optional frame-based entrance |
| src/style2/canonical/CanonicalHeadlineLab.tsx | Owner-facing comparison and five requested sample phrases |
| src/style2/canonical/canonical.test.tsx | Technical coverage, fit, resources and deterministic/static-rest checks |

Import the stable public API from `src/style2/index.ts` (normally `../style2` from an episode folder). The component emits an SVG **g**, so place it inside the composition's existing SVG or SceneCanvas, not directly inside an HTML div.

## Usage

```tsx
import {CanonicalHeadline} from '../style2';

// Inside the existing scene SVG. x/y are the top-left of the assigned region.
<CanonicalHeadline
  text="HOW API GATEWAYS WORK"
  x={72} y={92}
  fontSize={120} maxWidth={1700} maxHeight={240}
  maxLines={2} align="left"
/>

<CanonicalHeadline
  lines={['HOW AI AGENTS', 'REALLY WORK']}
  x={80} y={200}
  fontSize={120} maxWidth={1760} maxHeight={360}
/>
```

`fontSize` means requested **cap height**, not CSS em size. Defaults: 120 cap units in scene pixels, maxWidth 1700, maxHeight fontSize × 3.1, maxLines 2, centered alignment, opacity 1. Explicit `lines` and `text` are mutually exclusive. maxLines supports 1 or 2. Empty content, invalid dimensions and unsupported glyphs are explicit errors. Very long text shrinks uniformly; rewrite the headline or enlarge its region if the resulting cap height is too small.

```tsx
<CanonicalHeadline
  text="ZERO TRUST SECURITY"
  maxWidth={1600} maxHeight={260}
  animation={{frame, from:90, duration:18, scaleFrom:0.98, specularSweep:false}}
/>
```

Animation is optional and receives the current Remotion frame explicitly. Duration must be positive; scaleFrom is in (0, 1]. Entrance offset is bounded to available vertical space. No wall-clock, random values, idle cycling or default specular sweep. At rest, markup/material matches the static component exactly. Existing SceneCanvas/Outro/Intro entrance wrappers remain in control; their consumers do not add a second entrance.

## Material and layout contract

- A single horizontal **userSpaceOnUse** face gradient spans each complete line: #D946EF at 0%, #7563FF at 50%, #22D3EE at 100%. Each line restarts the gradient. The face is one clipped rectangle, not independently painted glyphs, so glyph transforms cannot restart the gradient.
- Rendering order: bounded soft black contact shadow → shallow extrusion → dark lower surface → face gradient → vertical lighting → geometry-derived lower/upper bevel bands → restrained specular edge. The material has no broad neon halo or heavy all-around white stroke.
- Cap-relative parameters: 1% upper bevel, 1.2% lower bevel, 1.2%/2% depth vector, 5% shadow sigma, 4.5% shadow offset, 14% upper light, 10% lower shade. These are reconstruction settings, not verified original source values.
- Shadow filter support (three sigma plus offsets), extrusion and punctuation descenders are included in fitting. Glyphs and all lines use **one uniform scale**; lines are never stretched to equal width.
- Tracking 24% of cap height, word gap 100%, line gap 23.5%, bounded optical pair adjustments. Center by default; callers can choose left/right within their own safe area.
- clip paths contain direct geometry with explicit clipRule, preserving counters in Chromium. Masks derive edge bands from shifted copies of the same glyph geometry. Resources use a per-instance React useId prefix and a line suffix.
- 1080p/4K use the same local units; doubling dimensions/fontSize exactly doubles the measured result. No Three.js, runtime image generation, remote fonts or per-headline raster asset.

## Integration

SceneCanvas uses CanonicalHeadline for its title and channel wordmark. Shared OpeningEmphasis, OutroThanks and QuickFlowIntro use the same component; their original scene motion/audio are preserved. qf3's manual end-screen headline/channel also use it. EngineTypography now owns only body/annotation text; it does not fake display material with CSS. Retired prototype font assets/scripts remain historical and are not the canonical implementation.

Future videos must author headline text and a safe region, not a new font/material recipe. Keep topic-specific labels in the episode and canonical geometry/colors in this shared library. Card/body headings are not automatically converted into heavy display type.

## Studio preview and checks

Run `npm run dev` if Studio is not running, then open:

- http://localhost:3000/CanonicalHeadlineLab
- http://localhost:3000/qf3
- http://localhost:3000/OutroThanks
- http://localhost:3000/QuickFlowIntro

CanonicalHeadlineLab is an independent engine example, not another episode revision. At frames 0/90/180/270/360 it shows CONNECT CURSOR / TO CLOUD MCP, HOW AI AGENTS / REALLY WORK, API GATEWAY / ARCHITECTURE, ZERO TRUST / SECURITY and DATABASE / REPLICATION. The first page places a headline-only viewport of the original raster above the vector reconstruction. It is an inspection aid, not a thumbnail rebuild.

`npm run check` performs TypeScript and non-exporting tests. Coverage includes glyph support, every current qf3 title, stable measurement, automatic/explicit line fit, 4K scaling, bounds, unique IDs/resource references, whole-line gradients, correct clip geometry, local reference availability and deterministic/resting animation output. No media render/export is part of these checks.

## Known differences

This is a consistent reconstruction, **not a pixel-perfect reproduction** or a verified original font. Raster corner/counter dimensions, R legs, M junctions and per-occurrence spacing remain approximate. The reference's repeated letters and line spacing are not perfectly uniform; this implementation deliberately uses consistent reusable glyphs, so TO CLOUD MCP is somewhat narrower relative to CONNECT CURSOR instead of being independently stretched. Reflection detail is simplified into efficient vector bands. Enforcing the official three-stop brand gradient produces a different violet/blue transition than the raster's brighter, earlier cyan highlights. Owner approval of the appearance remains separate from the technical checks.


### Readability correction after owner screenshots (2026-12-18)
The initial reference-tight tracking merged visually with extrusion at normal Studio Fit. Current spacing overrides the original estimated 5–9% tracking for video readability: 180 units between glyphs before optical kerning and 700 units for a word gap. The minimum adjacent outline clearance after the 12-unit extrusion is 128 normalized units. A/P/R counters and E slots were opened, and material depth/edge lighting reduced. All contours are normalized to a consistent winding before even-odd filling/clipping; mixed winding caused a visibly filled A counter in Chromium's layered composition despite a negative geometric point-in-fill check. Regression tests cover clearance and contour winding. qf3 displays “INPUT SCHEMA” as an English heading; the exact API identifier inputSchema remains in explanatory content.


### Uniform scene headline size and balanced wrapping (latest owner correction)
SceneCanvas uses one shared 54px cap-height token for all scene kinds, `fit="fixed"`, a 1760×140 region, and vertically centered type in that region. qf3's manual end-screen heading uses the same cap height. Channel/closing hero typography retains its separate hierarchy. Fixed mode never shrinks an individual title: it selects a valid balanced one/two-line layout or throws an explicit error requiring copy/region correction. Generic hero examples can still use the default `fit="shrink"` mode.

Automatic wrapping now resolves equal-scale candidates by avoiding single-word orphans, respecting sentence punctuation, then minimizing line-width imbalance. HOW DOES A REAL / RESULT REACH AI? replaces the former orphan HOW / DOES A REAL RESULT REACH AI?. Latest tracking is 240 units, word space 1000 units; minimum clearance after optical kerning and extrusion is 188 units. This supersedes the previous 180/700 readability settings. Gloss strength is reduced; Q's counter/tail and W's central diagonals are clearer. Do not introduce per-scene font-size overrides to fill the width.


## Headline typography owner override — 2026-12-18
Reserve the special vector gradient CanonicalHeadline style exclusively for the channel name LZX — QUICKFLOW. Audience-facing headlines, opening statements, closing thanks, CTA and intro slogan use shared ReadableHeadline: Arial/Helvetica sans-serif, solid near-white, natural word spacing, no bevel/extrusion/gradient. Standard scene headlines retain a consistent 54px size and wrap within their reserved lane; do not vary size per chapter. This supersedes earlier requirements to apply canonical vector styling to every display heading. CanonicalHeadlineLab remains a typography development reference, not the production headline default.


Channel identity owner override: production channel names use `ChannelName`, displaying the exact owner-provided `public/images/channel-name.png` (source E:/Media/QL-Profile/cards/channel-name.png). Preserve the original pixels, alpha and aspect ratio; the component's SVG viewport excludes transparent margins only. No reconstructed font, extra blur, shadow or recoloring. Shared scene chrome, episode closing screen and QuickFlowIntro use this component. This supersedes the earlier vector channel-name requirement; ordinary headlines remain ReadableHeadline.


Headline family refinement: ReadableHeadline uses locally bundled Inter Tight ExtraBold (800), near-white, gentle positive tracking0.01em and the existing consistent54px scene size. Body/annotations retain Arial. Load the original variable font before frame readiness; do not synthesize bold, stretch glyphs, add extrusion or return to gradient headlines. Source: Google Fonts ofl/intertight; SIL OFL license bundled beside the font. ChannelName remains the owner-supplied image. This supersedes the Arial-only headline default.


## Channel identity — owner override, 20 December 2026

Production channel names use shared `ChannelName` backed by `CanonicalHeadline`, with the existing canonical glyphs, whole-line gradient, bevel, extrusion and contact shadow. This supersedes the owner-supplied PNG requirement and the earlier prohibition on material effects for the channel wordmark. Preserve the text LZX - QUICKFLOW, existing placement, widths, opening visibility timing and consumer animation. Scene chrome, QuickFlowIntro and EndScreen inherit this one component; any other visible channel wordmark must reuse it. Keep the original PNG asset preserved as historical artwork. The lab's supplied raster is a style reference; the canonical vector is a reconstruction, not a pixel-exact match or verified source font. Ordinary audience headlines remain ReadableHeadline with the existing Inter Tight typography, soft cyan color and consistent sizing.


## Channel artwork — latest owner override, 20 December 2026

Production ChannelName uses the exact owner-supplied `public/images/LZX - Quickflow metallic techno lettering.png`, replacing the vector wordmark requirement. Original PNG: 2169x725, SHA-256 `162c95d566ef231f2c7cc8d5d0ef15102c39d1241239d47f5941b5346614e3b4`, identical to the supplied Downloads file. Keep original bytes, alpha, colors and proportional geometry; do not redraw glyphs, recolor, apply extra gradients/shadows/glow or alter the asset. Central artwork dimensions and framing live in channelArtwork in src/style2/tokens.ts; ChannelName uses the SVG viewport `75 250 2020 240` to frame the lettering and its authored effects while leaving the full source file intact. The source contains extremely faint outer alpha specks; do not use those specks to size the visible wordmark. Corner opacity is 1 to retain authored colors; preserve existing visibility timing and consumer entrance animations. Scene chrome, roadmap, QuickFlowIntro and EndScreen inherit the shared component, with their existing widths. Headline typography, narration, scene timing, captions and publishing timestamps remain unchanged. CanonicalHeadlineLab remains a development/reference composition, not the production channel renderer. This supersedes prior PNG/vector channel instructions; owner Studio review remains final and no media export is authorized.
