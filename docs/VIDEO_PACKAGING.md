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
- Search YouTube for 3–5 high-performing / viral videos on the exact same topic (or closest adjacent mechanism).
- Extract:
  - Exact verified video title, channel name, observed view count, and URL.
  - Dominant search keyword phrasing viewers already use.
  - Winning framing angle (simple explainer, comparison `vs`, failure/verification, or real-world workflow).
- Never invent video titles, view counts, or URLs. If live search results cannot be retrieved, state explicitly that the viral benchmark layer is unverified.

### 2. YouTube SEO & Algorithm Standards
- Place the primary keyword near the front of `Video Title` (ideally within the first 40 characters).
- Target **`Video Title` length: 35–65 characters** (readable on mobile without truncation; stays well inside the 100-character publishing ceiling).
- **Zero-Overlap Rule (`1 + 1 = 3`):** Do not repeat substantive content words between `Video Title` and `Thumbnail Text` (excluding short stop words/articles/prepositions). Let each layer contribute distinct information.

### 3. Cognitive Psychology (Global Tech + Non-Tech)
- **1-Jargon Cap:** Allow at most **1 technical term/acronym** across the combined `Video Title` + `Thumbnail Text` pair.
  - Place that term in `Video Title` for Search and Tech trust.
  - Keep `Thumbnail Text` at **0 technical jargon** (exception: `A VS B` comparison videos where naming both sides is the core contrast).
- **Plain International English:** Use direct, concrete verbs (`Checks`, `Stops`, `Breaks`, `Connects`, `Uses`, `Knows`). Avoid slang, idioms, puns, and culture-specific metaphors so global/ESL audiences grasp meaning immediately.
- **Contrast & Curiosity Gap over Clickbait:** Highlight a real contrast (real vs. fake, guessing vs. checking, chat vs. real action, old vs. new) or a hidden mechanism. Never use sensational hype words (`Insane`, `Mind-blowing`, `Dead`, `Secret`, `Destroyed`).

## 3 Reusable Packaging Templates

Pick the single template matching the episode's core question:

| Episode Type | `Video Title` Formula (35–65 chars) | `Thumbnail Text` Formula (2–5 words, <=22 chars) | Example |
| :--- | :--- | :--- | :--- |
| **1. Mechanism / Architecture Flow** | `How [Keyword] [Simple Action] [Real Outcome]` or `[Keyword] Explained: How [System] [Simple Action]` | `[CONTRAST / CURIOSITY QUESTION]` or `[EVERYDAY OUTCOME]` | Title: `MCP Explained: How AI Uses Real Tools`<br>Text: `DID AI ACTUALLY CHECK?` |
| **2. Comparison / Trade-off (`VS`)** | `[Keyword A] vs [Keyword B]: Why [Old Approach] Fails [Outcome]` | `[A] VS [B]` or `WHY [OLD] ISN'T ENOUGH` | Title: `MCP vs API: Why Traditional APIs Fail AI Agents`<br>Text: `WHY APIS AREN'T ENOUGH` |
| **3. Verification / Failure / Security** | `How [System] Knows [Thing] Is Real ([Keyword])` or `Why [System] Breaks When [Situation]` | `[REAL OR FAKE?]` or `HOW IT STOPS [RISK]` | Title: `How a Server Knows a Webhook Is Real`<br>Text: `FAKE OR REAL?` |

## 4-Gate Pass/Fail Checklist

The selected pair must pass all 4 gates before delivery (revise immediately on any `FAIL`):

1. **Length:** `Video Title` is 35–65 chars (hard cap `<= 100`); `Thumbnail Text` is 2–5 uppercase words and `<= 22` chars (inside the 2–6 word thumbnail limit in `CREATIVE_PLAYBOOK.md`).
2. **Jargon Cap:** `Video Title` contains at most 1 technical term; `Thumbnail Text` contains 0 technical jargon (except `A VS B`).
3. **Zero Overlap (`1 + 1 = 3`):** Covering `Video Title`, `Thumbnail Text` still sparks curiosity; covering `Thumbnail Text`, `Video Title` still states the topic and primary SEO keyword clearly.
4. **Technical Honesty & Hook Alignment:** Free of sensational hype; directly matches the video's central question and `CH00` opening hook (first ~15 seconds).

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
