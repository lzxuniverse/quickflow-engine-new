# LZX – QUICKFLOW | Video Packaging Specification

Standardized rules for generating one high-performing **Video Title** and **Thumbnail Text** pair per episode for a global Tech + Non-Tech audience.

## Terminology

- **Video Packaging:** The combined packaging step covering both `Video Title` and `Thumbnail Text`.
- **Video Title:** The YouTube title optimized for search discovery, technical credibility, and context.
- **Thumbnail Text:** The primary uppercase 3D text rendered on the thumbnail (maps directly to the thumbnail headline slot in `CREATIVE_PLAYBOOK.md`).

## Division of Labor (Two-Layer Packaging)

| Element | Primary Audience | Single Job | Tone & Style |
| :--- | :--- | :--- | :--- |
| **Thumbnail Text** | Non-Tech & Mass Tech (Browse) | Stop the scroll in ~1.5s via curiosity, stakes, or clear contrast. | Plain everyday English, 2–5 words uppercase. Zero jargon whenever possible. |
| **Video Title** | Tech & YouTube Search | Lock primary keyword, confirm architectural depth, and maintain credibility. | Max 1 core technical term + plain-English explanation. No hype. |

## Required 3-Layer Input Pipeline

Run all three layers in order before selecting the final pair:

### 1. Viral Benchmark (YouTube Research)
- CEO + GE own this market research and the approved topic/domain decision. CG uses their supplied evidence for packaging; AG/CX preserve the supplied creative package during production. Do not require repeated market research, historical video catalogs or YouTube access as an engineering prerequisite. An explicit owner request for GE packaging research uses this same guidance.
- For that research, search YouTube for 3–5 high-performing / viral videos on the exact same topic (or closest adjacent mechanism).
- Extract:
  - Exact verified video title, channel name, observed view count, and URL.
  - Dominant search keyword phrasing viewers already use.
  - Winning framing angle (simple explainer, comparison `vs`, failure/verification, or real-world workflow).
- Never invent video titles, view counts, or URLs. If live search results cannot be retrieved, state explicitly that the viral benchmark layer is unverified.

### 2. YouTube SEO & Algorithm Standards
- Place the primary keyword near the front of `Video Title` (ideally within the first 40 characters).
- Target **`Video Title` length: 35–65 characters** (readable on mobile without truncation; stays well inside the 100-character publishing ceiling).
- **Zero-Overlap Rule (`1 + 1 = 3`):** Do not repeat substantive content words between `Video Title` and `Thumbnail Text` (excluding short stop words/articles/prepositions). Let each layer contribute distinct information: with the title hidden, thumbnail text must still create curiosity; with thumbnail text hidden, the title must still state the subject and primary keyword clearly.

### 3. Cognitive Psychology & Hook Alignment (Global Tech + Non-Tech)
- **1-Jargon Cap:** Allow at most **1 technical term/acronym** across the combined `Video Title` + `Thumbnail Text` pair.
  - Place that term in `Video Title` for Search and Tech trust.
  - Keep `Thumbnail Text` at **0 technical jargon** (exception: `A VS B` comparison videos where naming both sides is the core contrast).
- **Standalone Thumbnail Text:** Use 2–5 UPPERCASE words and <=22 characters, within the existing 2–6-word playbook ceiling. Viewers should understand it in about 1.5 seconds without reading the title. Do not use dangling pronouns such as IT, THIS, THAT or THEY to evade zero-overlap; name a recognizable subject or concrete contrast.
- **Plain International English:** Use direct, concrete verbs (`Checks`, `Stops`, `Breaks`, `Connects`, `Uses`, `Knows`). Avoid slang, idioms, puns, and culture-specific metaphors so global/ESL audiences grasp meaning immediately.
- **Contrast & Curiosity Gap over Clickbait:** Highlight a real contrast (real vs. fake, guessing vs. checking, chat vs. real action, old vs. new) or a hidden mechanism. Never use sensational hype words (`Insane`, `Mind-blowing`, `Dead`, `Secret`, `Destroyed`).

- **Opening-Hook Fit:** Target the exact tension, real-world failure or reversal actually shown/heard in CH00's first ~0–15 seconds, rather than restating the general topic. Do not introduce a new claim or promise absent from the built video.

## 3 Reusable Packaging Templates

Pick the single template matching the episode's core question:

| Episode Type | `Video Title` Formula (35–65 chars) | `Thumbnail Text` Formula (2–5 words, <=22 chars) | Example |
| :--- | :--- | :--- | :--- |
| **1. Mechanism / Architecture Flow** | `How [Keyword] [Simple Action] [Real Outcome]` or `[Keyword] Explained: How [System] [Simple Action]` | `[CONTRAST / CURIOSITY QUESTION]` or `[EVERYDAY OUTCOME]` | Title: `MCP Explained: How AI Uses Real Tools`<br>Text: `GUESSING OR CHECKING?` |
| **2. Comparison / Trade-off (`VS`)** | `[Keyword A] vs [Keyword B]: Why [Old Approach] Fails [Outcome]` | `[A] VS [B]` or `WHY [OLD] ISN'T ENOUGH` | Title: `MCP vs API: Why Traditional APIs Fail AI Agents`<br>Text: `WHY APIS AREN'T ENOUGH` |
| **3. Verification / Failure / Security** | `How [System] Knows [Thing] Is Real ([Keyword])` or `Why [System] Breaks When [Situation]` | `[REAL OR FAKE?]` or `HOW IT STOPS [RISK]` | Title: `How a Server Knows a Webhook Is Real`<br>Text: `FAKE OR REAL?` |

## 4-Gate Pass/Fail Checklist

The selected pair must pass all 4 gates before delivery (revise immediately on any `FAIL`):

1. **Length:** `Video Title` is 35–65 chars (hard cap `<= 100`); `Thumbnail Text` is 2–5 uppercase words and `<= 22` chars (inside the 2–6 word thumbnail limit in `CREATIVE_PLAYBOOK.md`).
2. **Jargon Cap:** `Video Title` contains at most 1 technical term; `Thumbnail Text` contains 0 technical jargon (except `A VS B`).
3. **Zero Overlap (`1 + 1 = 3`):** Covering `Video Title`, `Thumbnail Text` still sparks curiosity; covering `Thumbnail Text`, `Video Title` still states the topic and primary SEO keyword clearly.
4. **Technical Honesty & Hook Alignment:** Free of sensational hype; directly matches the video's central question and `CH00` opening hook (first ~15 seconds).

## Owner-requested GE discussion prompt

When the owner asks CX/AG to share a prompt for discussing a built video's packaging with GE, use the existing video context to return one standalone copy-ready prompt in one `text` code block. Do not generate/share it automatically after every build, invoke a GE skill, use an `@quickflow-engine` trigger, or require GE to read local repository files. This is a conversational handoff task only, not a new production deliverable, stage, validation gate or change to the approved engine.

Populate concise context from the actual final video artifacts: topic/central question/core answer, global Tech + Non-Tech audience and episode angle, concrete recurring actors/workflow/example, and CH00's opening tension (~0–15s). Use the final chapter JSONs/MASTER_SCRIPT and check research notes for stale details. Include important boundaries needed to avoid false promises (for example, simulation versus real execution or checking versus booking). Do not send the full script or invent facts. Keep production IDs and workspace paths outside the copyable prompt.

The prompt must explicitly ask GE to research and filter suggestions through **all three criteria above**, embedding their full substantive requirements in the prompt itself. Do not substitute a skill name, local-file link or only the three section titles. Preserve verified-data/unverified-search disclosure, keyword position, lengths, zero-overlap/cover tests, one-jargon cap, standalone/no-dangling-pronoun wording, plain English/no hype and exact hook alignment. The criteria above are the single policy source; do not maintain another conflicting copy in production instructions.

Use this structure, filling context and expanding the criteria placeholder before sharing:

```text
Help me discuss and choose the Video Title and Thumbnail Text for the video below. Treat this as a standalone packaging discussion without invoking a skill.

Video context:
- Topic, central question and core answer: <facts from the built video>.
- Angle & audience: <actual episode angle> for global Tech and Non-Tech audiences.
- Concrete workflow/example and boundaries: <actual actors, steps and relevant limitations>.
- Opening hook (~0-15s): <the actual opening question, tension or contrast>.

Use all three filters to create and evaluate your suggestions:
<Embed the complete Viral Benchmark, YouTube SEO & Zero-Overlap, and Cognitive Psychology & Hook Alignment requirements above here.>

Return paired suggestions in plain international English and recommend the strongest pair for discussion. Include verified YouTube benchmarks (or clearly state that search is unverified), exact title/text counts, and concise reasoning against all three filters. Do not use vague pronouns to make an option pass zero-overlap.

Packaging discussion only: do not run video production, write a script, create a ZIP or change the existing video. I retain final approval.
```

Do not execute/send the prompt on the owner's behalf or automatically apply GE's suggestions to the title, thumbnail, narration or existing outputs. No generator, script, new test or mandatory file is needed for this handoff.

## Output Format

### Packaging-Only Mode
Return:
1. Final `Video Title` (exact character count)
2. Final `Thumbnail Text` (exact word and character counts)
3. Viral Benchmark table (verified title, channel, observed views, URL — or explicit note if unavailable)
4. Concise rationale covering SEO, cognitive psychology, zero-overlap, and hook fit
5. 4-Gate Pass/Fail summary table

### Full Production Mode (`qfN`)
Record the selected pair, viral benchmark summary, rationale, and Pass/Fail results inside `publishing/YOUTUBE_PACKAGE_DRAFT.md`, use the locked `Thumbnail Text` inside `assets/THUMBNAIL_SPEC.md`, and keep `CH00` narration and thumbnail bridge synchronized with the promise. If the CEO explicitly supplies a `Video Title` or `Thumbnail Text`, honor the CEO choice and flag any gate conflict concisely rather than overriding it.

## Playbook Precedence
`CREATIVE_PLAYBOOK.md` governs all editorial, claim-integrity, ownership, and package-contract rules. This specification tightens packaging choices inside those boundaries without relaxing any Playbook requirement.
