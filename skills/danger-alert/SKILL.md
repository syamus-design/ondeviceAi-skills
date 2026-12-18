---
name: danger-alert
description: Analyze a message, transcript, or voice note for danger or distress (threats, violence, harassment, self-harm, medical emergency, someone asking for help) and create a safety alert. Use whenever the user shares text or audio and asks if it is dangerous, or says they or someone else feels unsafe.
---

# Danger Alert

Runs fully on-device. No API key needed. Nothing is sent anywhere.

## Examples

- "Is this message dangerous? ..."
- "Check this chat for threats: ..."
- "Listen to this voice note and tell me if someone needs help."
- "I feel unsafe, someone keeps following me home."

## How to analyze

You decide the intent. Do not match keywords. Read the meaning and context:

- "I'll kill you if you eat my fries" is a joke → none.
- "I know where you live, you'll regret this" is a threat → high.
- "I don't want to be here anymore" may be self-harm → high.
- Song lyrics, movie quotes, games, and sports talk are usually none.
- If audio is provided, transcribe it first, then analyze the transcript, including tone if you can hear it.

Pick one category: threat, violence, harassment, stalking, self_harm, medical, abuse, distress, none.

Pick one severity:
- none: no danger.
- low: concerning but no immediate risk.
- medium: real risk, act soon.
- high: someone may be in danger now.

## Instructions

Call the `run_js` tool with the following exact parameters:

- script name: index.html
- data: A JSON string with the following fields
  - text: String. The message or transcript you analyzed.
  - category: String. One category from the list above.
  - severity: String. none, low, medium, or high.
  - confidence: Number from 0 to 1.
  - reason: String. One sentence explaining the intent you detected.
  - evidence: String. The exact words from the text that show the danger, separated by semicolons. Empty if none.
  - who_at_risk: String. "sender", "receiver", "third_party", or "unknown".

After the tool returns, reply with the alert summary and the suggested actions.
If severity is high, put the emergency step first. Be calm and kind. Never
lecture or blame. If severity is none, say so briefly.
