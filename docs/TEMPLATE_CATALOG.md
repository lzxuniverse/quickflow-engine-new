# Badge, text and card template catalog

Owner reference update: 2026-12-18. This catalog applies to engine consumers and future episodes. Reference images guide layout and visual treatment, not the words/instructions in the sample artwork. Keep readable Arial for annotations and card copy; generated display/closing text follows [CanonicalHeadline](CANONICAL_HEADLINE.md); channel identity uses the exact approved PNG through ChannelName with its shared open underline. All implemented frames/icons are editable SVG; assets in the reference sheets are not inserted into the video.

## Reference sheets

[Badge/text reference](references/badge-text-templates.png) · [Card/layout reference](references/card-templates.png)

![Badge and text families](references/badge-text-templates.png)

![Card and layout families](references/card-templates.png)

## Implemented badge families

Shared API: `BadgeFrame` and `BadgeTemplate` from `src/style2`. Geometry fits inside its declared x/y/width/height; it never chooses a domain label or moves the owner's anchor.

| Template | Use | Treatment |
| --- | --- | --- |
| glass | Quiet supporting identity | Low-contrast rounded glass plate |
| bracket | Protocol/message identity or data label | Four illuminated corner brackets |
| tab | Group or capability title | Header tab and opposite corner accent |
| signal | Current status, warning or error | Signal dot and segmented underline |
| tag | Decision, permission or short attached identity | Chamfered tag silhouette |
| stack | Compact multi-part/result label | Paired horizontal rails |

`Packet.badgeTemplate`, `OutcomeBadge.template`, and `SystemBoundary.titleTemplate` use these shared faces while preserving existing attachment ownership. Plain node names remain plain by default. Do not enclose every word or add competing decorative leaders beside actual workflow connections.

## Implemented card/layout families

`RaisedCard.template`: glass (supporting text), icon-row (capability/evidence), step (ordered procedure), status (outcome/warning). `RaisedCard.icon` chooses a small semantic interface icon; episode domain artwork remains episode-owned. Title wrapping accounts for icon/number space through `raisedCardMetrics(..., template)`.

`MechanismPanel.template`: fields (schema/arguments with corner frame), steps (numbered stacked rows), icon-list (stacked capability/record rows), terminal (protocol excerpt), status (explicit outcome; concise mode uses an icon header and grouped field surfaces, full-detail mode retains its accent rail). Fields still reveal at their narration cues. Template choice cannot expose results early or change the operation count.

Charts, completion rings, percentages and gauges in the card reference require actual relevant numbers and a clear unit/denominator. Do not invent statistics just to use that appearance. qf3 has no such metrics, so it uses categorical/schema/procedure/result layouts instead.

## Choosing a template

Choose by the information's role and reading order, then keep it stable during that explanation. Reuse a small family across related scenes for continuity; switch families when the teaching purpose changes. Do not randomize by frame or rotate through every design to create superficial variety. Prefer at most one dominant panel family plus supporting badges/cards in a shot.

| Content | Recommended family |
| --- | --- |
| Short message identity / protocol | bracket badge |
| Group heading / tool identity | tab or tag badge |
| State / permission / error | signal or tag badge; status card |
| Capability description / record | icon-row card; icon-list panel |
| Inputs and required fields | fields panel |
| Question → confirmation / ordered workflow | steps panel; step summary cards |
| tools/call or structured result | terminal panel |
| Two alternative outcomes | Two status panels with separate semantic headings |

The qf3 consumer plan is `src/qf3/template-plan.ts`: discovery uses fields/icon-list/steps, calls use terminal/steps, hotel records use calendar icon rows, results use terminal/status, errors use status, and the closing workflow recap uses numbered step cards. Colors distinguish protocol/data, successful execution and warnings, while body text remains readable off-white. Layout variants preserve current camera bounds, cue timing, chapter-latched state and caption behavior.

## Example

```tsx
<OutcomeBadge owner="hotel" anchor={statusAnchor}
  id="hotel-state" outcome="verified" label="Available" template="signal" />
<RaisedCard x={72} y={810} width={850} template="icon-row" icon="result"
  title="Tool result" lines={['isError: false', 'available: true']} />
<MechanismPanel x={1140} y={300} width={700} height={470}
  template="terminal" eyebrow="MCP EXCERPT" title="tools/call · id: 2"
  fields={fields} note="Envelope omitted for clarity." frame={local} />
```

Reserve dimensions before choosing a variant. Check actual text wrapping with the selected template, owner/camera attachment, footer clearance, and the relevant live Studio moments. This catalog does not authorize media export or an automatic visual review loop.


Takeaway presentation: use shared `TakeawayCard` / `RaisedCard` with a readable title, one summary, padding, quiet background and complete border. A decorative dash beside loose text is not a badge or card template. Keep one takeaway visible, select the existing variant by teaching purpose, and keep its complete surface above the progress footer.


Annotation restraint (owner correction): SystemBoundary titles default to plain, centered readable text inside the existing boundary; do not nest a miniature decorative title frame inside the enclosing frame. OutcomeBadge defaults to the quiet rounded glass surface with sufficient padding. State text should read as a complete badge, without dotted underlines, micro-tabs or corner ornaments competing with it. Other catalog variants remain opt-in for a meaningful role, not mandatory decoration of every label. qf3 uses the quiet state surface throughout.


## Information card layout — owner reference 2026-12-19

The canonical [information card layout](VISUAL_DNA.md#information-card-layout--owner-reference-2026-12-19) now defines `icon-row`: separate vertically centered icon column; cyan title and off-white body aligned in the right column; quiet navy face and subtle complete border. `raisedCardMetrics` reserves the same gutter for title/body wrapping. This replaces bright gradient card outlines and title-only icon alignment. QF3 takeaways select this shared family; status panels retain meaningful semantic accents.


Card icon selection and full-stack centering follow the [card-specific meaning contract](VISUAL_DNA.md#card-specific-icon-meaning-and-balanced-alignment--owner-correction-2026-12-19). Choose `RaisedCard.icon` / `TakeawayCard.icon` for the individual card content, independently of panel/chapter selection. Shared symbols include model intelligence, integration, evidence, database, application, chat, clock, code, link and warning, alongside the existing tool/calendar/shield/result/question/data vocabulary. QF3 records these choices in each evidence card, not the chapter template plan. Explicit title/body roles preserve intended typography.


Information card horizontal balance: the shared icon-row template centers the complete measured icon + text group within the card. Title and body retain one left-aligned text edge, with a fixed icon/text gap. Measure the longest wrapped title/body line; do not pin short content to the left edge of a wide empty surface. Preserve card width/position and typography. QF3 takeaways inherit this shared calculation for all scenes, with no per-title offsets.


## Multi-column data companions

`MechanismStrip` follows the [grouped panel contract](VISUAL_DNA.md#grouped-multi-column-data-panels--owner-approved-layout): one navy surface, subtle field cells, cyan title, quiet labels and readable values. Preserve content order and measured cue reveals; omit decorative column rules, icons and numbers. QF3 adopts it for every strip, including outgoing transitions. This does not change the separate icon-row takeaway or comparison-panel templates.


Grouped MechanismStrip alignment: center the panel title and each label/value line independently inside its field surface; center the full stack vertically. Use shared metrics and actual card font advances; never compensate with episode-specific coordinates. The authoritative grouped-panel contract remains in VISUAL_DNA.md.

Grouped field cells now center each label and value line independently at the cell midpoint; the stack remains vertically centered. This supersedes shared-left-edge alignment for MechanismStrip only, following the latest Visual DNA correction.


Concise status comparisons use the [shared comparison-card contract](VISUAL_DNA.md#concise-comparison-cards--owner-ui-update-20-december-2026), not a separate episode template. Use `concise template="status"` plus a meaningful `icon` and outcome `accent`; field data and reveal cues stay in the episode. Title wrapping, body spacing and materials are centralized in `statusPanelMetrics` / `statusPanelDesign`.

Card timing follows [narration-led semantic reveals](VISUAL_DNA.md#narration-led-semantic-text-reveals--owner-update-21-december-2026): `textTiming={{frame: local, titleAt, bodyAt}}` stays compatible, but one title plus one sentence uses shared singleIdeaTiming and one later-cue fade for the entire surface, icon and text. Timed RaisedCard with one authored body entry, TakeawayCard and ResultCard inherit this; word wrapping does not split an idea. Normalize episode takeaway selection before narratedItemAt and do not add a second wrapper fade. Multi-idea cards/panels retain field.at and optional titleAt semantic groups. Derive cues from existing narration with spokenCueFrame; preserve geometry and reading time without early data, typing or arbitrary stagger. Untimed legacy calls remain static.

Journey overview cards use the existing `VideoRoadmap` and [roadmap hierarchy contract](VISUAL_DNA.md#video-roadmap-system): a dedicated brand-gradient ordinal lane, quiet vertical divider, and separate readable title/outcome group. Reuse `roadmapCardMetrics` / `roadmapCardDesign` from the engine entry point; do not adapt the generic takeaway template or add episode-local colors/offsets. Existing card/grid geometry, chapter metadata and reveal timing remain authoritative.


## Required Build It With AI chapter

Every official new/revised video uses the shared ImplementationChapter and CompletePrompt for exactly three complete programming-language variants. One full-width AI agent composer contains the whole active prompt: task header, inset multiline command input and a bottom Agent/ready/send toolbar. Controls illustrate a prepared draft, not execution. Use sparse selected-term accents rather than highlighting ordinary verbs/acronyms. Author meaningful paragraphs without changing canonical copy; shared layout measures wrapping and expands upward for longer content. Language tabs divide the entire panel width equally and the existing footer stays fixed. The explicit measured page index advances once through the three languages. Use central completePromptDesign (32px body, 44px line-height, 32px padding and 12px paragraph gaps), preserve complete copy and stable reading windows, and reject overflow rather than shrinking or clipping. The canonical UI contract is in [VISUAL_DNA.md](VISUAL_DNA.md#placement-contract). No substitute goal card, missing-language fallback or automatic looping; legacy primitive compatibility does not waive the current production rule. Canonical authoring, timing and publication requirements are in [EPISODE_FORMAT.md](EPISODE_FORMAT.md#mandatory-chapter-build-it-with-ai).
