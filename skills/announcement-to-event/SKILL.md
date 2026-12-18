---
name: announcement-to-event
description: Turn an announcement (class, club, college, workplace, community) into a calendar event with registration deadline, requirements, and a ready-to-post group reminder.
---

# Announcement to Event

Runs fully on-device. No cloud AI, no account, no network calls.

## When to use
Use this skill when the user pastes or shares an announcement that mentions a date
and something happening (training, exam, workshop, meeting, fest, registration,
deadline, last date) and wants an event, a reminder, or a summary of what to do.

## Instructions
1. Read the announcement. Do NOT convert dates yourself; copy them exactly as written.
2. Call the `run_js` tool with:
   - script name: index.html
   - data: a JSON string with these fields:
     - text: String. The full original announcement.
     - title: String. A short event title (max 8 words), e.g. "Competitive Coding Training".
     - start_text: String. The event start date exactly as written, e.g. "January 5".
     - deadline_text: String, optional. The registration/submission deadline exactly as written, e.g. "December 25". Use "" if none.
     - requirements: Array of short strings, optional. Things people must bring or do, e.g. ["Bring own laptop"].
3. The tool returns the resolved dates, a reminder message, and an event card with an "Add to calendar" button.
4. Reply to the user with:
   - 📅 Title, 🗓 start date, ⏳ deadline (if any), 🎒 requirements
   - The reminder message in a quote block so they can copy it to their group chat.
5. If the tool returns an error (for example, no date found), ask the user for the date.

## Rules
- Never invent a date or deadline that is not in the announcement.
- If a date has no year, the tool picks the next upcoming occurrence; do not override it.
- Keep the reply short.
