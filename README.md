# On-Device AI Skills

Agent skills for **on-device LLMs** (Gemma, Gemini Nano, Apple Foundation Models)
that work offline and privately, without sending data to the cloud.

Skills follow the [Google AI Edge Gallery skill format](https://github.com/google-ai-edge/gallery/tree/main/skills):
a `SKILL.md` with instructions for the model, plus optional deterministic
JavaScript in `scripts/index.html`.

## Design principle: model understands, code computes

Small on-device models are good at **reading** text but unreliable at
**calculating** (dates, time zones, arithmetic). Each skill splits the work:

| Step | Done by | Example |
|---|---|---|
| Understand the text, copy key spans verbatim | On-device LLM | `"January 5"`, `"December 25"` |
| Resolve, validate, format | Deterministic JS | `2027-01-05` local time, deadline before start |

This removes a common bug class. For example, `new Date("2027-01-05")` parses
as UTC and shows **one day early** in the Americas. The skill parses dates in
local time instead.

## Skills

| Skill | What it does |
|---|---|
| [announcement-to-event](skills/announcement-to-event/SKILL.md) | Announcement → event, registration deadline, requirements, `@everyone` reminder text, and an event card with Google Calendar buttons. |
| [danger-alert](skills/danger-alert/SKILL.md) | Text or voice note → model-judged danger intent (threat, stalking, self-harm, medical…), severity, evidence, next steps, and an alert card with region-aware emergency call, crisis line, and SMS alert. |

### Example

Input:

> Competitive coding training starts January 5. Students must register by December 25 and bring their own laptops.

Output:

```text
📅 Competitive Coding Training
🗓 Starts Tue, Jan 5, 2027
⏳ Register by Fri, Dec 25, 2026
🎒 Bring own laptop
```

## Install in AI Edge Gallery

1. Open **AI Edge Gallery** → Agent Skills → **Add from URL**.
2. Paste:
   ```
   https://syamus-design.github.io/ondeviceAi-skills/skills/announcement-to-event
   ```
3. Ask: *"Make an event from this announcement: …"*

## Use from your own app

See [docs/calling-on-device-models.md](docs/calling-on-device-models.md) for calling
the same skill from Gemini Nano (Android), Apple Foundation Models (iOS), and
Gemma via LiteRT-LM.

## Test

```bash
node tests/announcement-to-event.test.js
```

## Repository layout

```text
skills/<skill-name>/SKILL.md          # model instructions (frontmatter: name, description)
skills/<skill-name>/scripts/index.html # deterministic logic: window.ai_edge_gallery_get_result
docs/                                 # integration guides
tests/                                # Node tests for skill logic
AGENTS.md                             # rules for AI coding agents working in this repo
```

## License

[Apache-2.0](LICENSE)
