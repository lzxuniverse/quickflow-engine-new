# LZX – QUICKFLOW

Active episode: **qf2 — How Systems Know a Webhook Is Real**. One narrated composition, 1920 × 1080, 30 fps, 23,190 frames (**12:53**). Superseded webhook prototypes remain on disk, unregistered. The independent Style2MotionLab remains under Engine-labs.

## Shared workspace and video branches

GE = Gemini chatbot and CG = ChatGPT chatbot handle research and independent QC. AG = Antigravity and CX = CodeX (extension in Cursor) build Remotion videos together in the shared workspace. CX replaces CU; AG replaces AN. The canonical roles, shared-workspace override, handoff and `main` integration rules are in [AGENTS.md](AGENTS.md#agent-roles-and-shared-working-directory).

- Shared working directory: `E:\Media\quickflow-engine-new`.
- Approved engine and Visual DNA source of truth: branch `main`.
- Active video branch for webhook episode 2: branch `qf2`.

AG and CX take turns in `E:\Media\quickflow-engine-new` on the assigned video or task branch (only one agent edits the checkout at a time; no separate routine worktrees or permanent agent branches). An episode handoff does not authorize merging or pushing to `main`. On first use, run `npm ci` in `E:\Media\quickflow-engine-new`, then open Studio:

~~~powershell
npm run dev -- --port=3000
~~~

Preview: http://localhost:3000/qf2. Play and unmute for narration. No composition export is authorized.

## Episode and handoff

- [Review handoff and checks](docs/qf2/HANDOFF.md)
- [Chapter Outline](docs/qf2/OUTLINE.md)
- [Script with final scene and speech cues](docs/qf2/SCRIPT.md)
- [YouTube description, final chapters and complete Build It With AI prompt](docs/qf2/YOUTUBE_DESCRIPTION.md)
- [Authoritative source notes and illustrative protocol](docs/qf2/SOURCES.md)

The episode lives in src/qf2. Its script, measured timeline and captions stay separate from shared Style 2 geometry, materials and routing. No real guest data or signing secrets are used.

## Narration and captions

The fixed English narrator is Edge TTS **en-US-GuyNeural**, shared in config/audio.json and exposed by src/audio/config.ts. There is no fallback voice. qf2 has 32 standalone MP3 source assets in public/audio/qf2 and 220 standalone English SRT cues derived from measured word boundaries with script punctuation restored. Download [qf2.en.srt](docs/qf2/qf2.en.srt) for manual upload; the default Studio picture has no narration subtitle overlay.

The existing Python Edge TTS / FFmpeg workflow is reused by scripts/generate-qf2.py. Install its client dependency only if needed with python -m pip install -r scripts/requirements-audio.txt. Standalone narration generation, when requested:

~~~powershell
npm run audio:generate
~~~

This generates or reuses standalone source audio, updates measured cues, and delivers the separate English SRT. To regenerate only SRT text from existing final narration metadata without generating audio, run python scripts/generate-qf2.py --captions-only. It never invokes a Remotion export. Studio startup and routine checks do not generate media.

## Non-exporting checks

~~~powershell
npm run check
node scripts/production-preview-check.mjs
~~~

The first command checks TypeScript and active qf2 readiness tests. The second requires Studio on port 3000 and installed Chrome; QUICKFLOW_CHROME_PATH can select Chrome. It checks representative live cue frames, absence of a subtitle overlay, deterministic seeks and unmuted audio signal. It does not capture screenshots or assess subjective listening/visual quality. scripts/preview-check.mjs forwards to that same active target. Earlier prototype-only scripts and historical handoffs are not current production check instructions.

Read [AGENTS.md](AGENTS.md), [Visual DNA and production rules](docs/VISUAL_DNA.md) and [QuickFlow Episode Format](docs/EPISODE_FORMAT.md). Official naming has one canonical definition in Visual DNA; every video retains one active composition.

## NEVER AUTO RENDER

Source changes, non-exporting checks and Studio preview do not authorize composition video, audio, still or frame-sequence export. A render requires a separate explicit owner request naming the composition. No publishing or uploads.
