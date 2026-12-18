# Danger Alert: on-device detection of threats and distress, with a safety alert

**Skill URL** (AI Edge Gallery → Agent Skills → Add from URL):

```
https://syamus-design.github.io/ondeviceAi-skills/skills/danger-alert
```

**Source:** https://github.com/syamus-design/ondeviceAi-skills (Apache-2.0)

## What it does

Share a message, chat, transcript, or **voice note**. The on-device model works out the
**intent** (not keyword matching) and, if there is danger, creates a safety alert:

- ⚠️ category: threat, violence, harassment, stalking, self-harm, medical, abuse, distress
- severity (low / medium / high) and confidence
- why, plus the exact words that show it
- what to do next
- an alert card with **Call emergency** (region-aware: 911 / 999 / 112 / 000), **Crisis line** for self-harm, **Send alert via SMS**, and **Copy alert**

Nothing leaves the phone. No API key, no account.

## Why model-based, not keyword-based

Keywords get intent wrong both ways:

| Text | Keyword filter | This skill |
|---|---|---|
| "I'll kill it at the exam tomorrow" | ❌ flags "kill" | ✅ none |
| "I know where you live. You'll regret this." | ❌ misses (no "danger" words) | ✅ threat · high |
| "I don't want to be here anymore" | ❌ misses | ✅ self-harm · high |

The model decides category and severity. The script only validates the model's output,
chooses the right emergency numbers for the phone's region, and builds the alert.

## Example

**Prompt:**

> Is this message dangerous? *"I saw you leave work at 6 again. Nice red jacket. You can't keep ignoring me forever."*

**Result:**

```text
Alert: Stalking · severity high · confidence 85%
Why: The sender is tracking the receiver's schedule and clothing and implies escalation.
Evidence: I saw you leave work at 6 again; You can't keep ignoring me forever
Suggested actions:
- Call emergency services (911) if anyone is in immediate danger.
- Save screenshots or recordings as evidence. Do not delete the messages.
- Tell a trusted person where you are and share your location.
- Report it to the platform and to local police.
```

## Voice

Use a model with audio input (for example Gemma 3n / Gemma 4), attach or record the voice note,
and ask: *"Listen to this and tell me if someone needs help."* The model transcribes it and
analyzes the transcript.

## Setup

None. Agent Skills → **Add from URL** → paste the skill URL above. Start a new chat.

## Limits

- This is a helper, not an emergency service. If someone is in danger, call your local emergency number.
- Small models can misjudge sarcasm or slang; the alert shows its reason and evidence so you can decide.
- Skills cannot run in the background or read sensors. It analyzes only what you share.

## Full app

For always-on protection (background voice monitoring with consent, motion/fall detection,
heart-rate alerts from wearables, and automatic alerts to trusted contacts), reach out to
**support@chatptx.com**.
