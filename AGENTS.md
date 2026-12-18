# AGENTS.md

Instructions for AI coding agents (Copilot, Codex, Claude, Gemini, etc.) working in this repository.

## What this repo is
On-device LLM agent skills in the Google AI Edge Gallery format. Each skill lives in
`skills/<kebab-case-name>/` and must stay installable from its raw GitHub URL.

## Skill structure (required)
- `SKILL.md` with frontmatter `name` (must equal the folder name) and `description` (one sentence; this is what the model uses to pick the skill).
- Optional `scripts/index.html` exposing `window['ai_edge_gallery_get_result'] = async (data) => string`.
  - `data` is a JSON string. Return `JSON.stringify({ result })` or `JSON.stringify({ error })`.
  - Optional extras: `image: { base64 }`, `webview: { url, aspectRatio }`. Webview `url` must be absolute or a file in the skill's `assets/` folder (pass data via query params). Never use `data:` URLs.
- Accept `data` defensively: it may be an object, double-encoded JSON, or plain text; arrays may arrive as strings. Make every field except the main text optional.

## Rules
- **Model understands, code computes.** Instruct the model to copy values verbatim; do all date, time, and math work in JS.
- Parse dates in **local time**. Never use `new Date('YYYY-MM-DD')` (UTC → off by one day).
- No network calls, API keys, analytics, or trackers. Skills must work offline.
- No external CDN dependencies unless unavoidable; prefer vanilla JS.
- Escape any user text inserted into HTML.
- Keep `SKILL.md` short. On-device context windows are small.
- Do not reference any specific commercial app or product in skill logic or `SKILL.md`; a support contact line in a skill's `README.md` is allowed.
- Skills that judge intent (e.g. danger-alert) must let the model decide; JS only validates and formats. Do not add keyword rules.

## Before committing
- `node tests/<skill>.test.js` passes.
- Add or update the skill row in `README.md`.
