# Announcement to Event: turn any announcement into a calendar event, offline

**Skill URL** (AI Edge Gallery → Agent Skills → Add from URL):

```
https://raw.githubusercontent.com/syamus-design/ondeviceAi-skills/main/skills/announcement-to-event
```

**Source:** https://github.com/syamus-design/ondeviceAi-skills (Apache-2.0)

## What it does

Paste an announcement from a class, club, college, workplace or community group. The skill gives you:

- 📅 a short event title
- 🗓 the start date
- ⏳ the registration or submission deadline, if there is one
- 🎒 requirements (what to bring or do)
- 📢 a ready-to-post reminder message for the group chat, ending with `@everyone`
- an event card with **Add event to Google Calendar** and **Add deadline** buttons (opens Google Calendar prefilled; tap Save)

It runs fully on-device. There are no API keys, no account and no network calls.

## Example

**Prompt:**

> Announcement: *Competitive coding training starts January 5. Students must register by December 25 and bring their own laptops.*

**Result:**

```text
📅 Competitive Coding Training
🗓 Starts Tue, Jan 5, 2027
⏳ Register by Fri, Dec 25, 2026
🎒 Bring own laptop
```

Reminder text to copy:

```text
📢 Reminder: Competitive Coding Training
🗓 Starts Tue, Jan 5, 2027
⏳ Register by Fri, Dec 25, 2026
🎒 Bring own laptop
@everyone
```

## How it works: the model reads, the code calculates

Small on-device models read text well but often get dates wrong. A common bug is
`new Date("2027-01-05")`, which is read as UTC and shows **one day early** in the Americas.
So the skill splits the work:

- **The LLM** only copies the title, the dates exactly as written, and the requirements.
- **`run_js`** ([scripts/index.html](scripts/index.html)) works out the dates in local time and
  fills in a year when none is given (the next upcoming date). It drops a deadline that falls
  after the start date. The card ([assets/card.html](assets/card.html)) shows the result with Google Calendar links.

Only `text` is required. If the model passes nothing else, the script still finds the
start date and the deadline (a date after "by", "before", "deadline", "register", "last date").

If the model misses a date, the script searches the original text for one itself.

## Setup

None. No token or API key is needed.

1. Agent Skills → **Add from URL** → paste the skill URL above.
2. Start a new chat and try prompts like:
   - "Announcement: …"
   - "When is the deadline and what do I need to bring? …"

## Tested

- Gemma models in AI Edge Gallery (Android)
- Node unit tests for the date logic: `node tests/announcement-to-event.test.js`

## Screenshots

<!-- Add screenshots/chat-reply.png and screenshots/event-card.png -->

## Tips

- Paste the URL exactly, ending at `announcement-to-event` (no trailing `/` or `/SKILL.md`).
- Numeric dates follow the phone's language setting: `12/08/2027` is Dec 8 on en-US, Aug 12 elsewhere. `25/08` is always Aug 25.
- If the built-in calendar skill answers instead, start the message with `Announcement:` or `Use announcement-to-event:`.
