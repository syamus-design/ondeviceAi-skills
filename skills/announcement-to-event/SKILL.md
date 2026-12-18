---
name: announcement-to-event
description: Turn an announcement (class, club, college, workplace, community) into a calendar event with deadline, requirements, and a group reminder message.
---

# Announcement to Event

Runs fully on-device. No API key needed.

## Examples

- "Make an event from this announcement: ..."
- "When is the deadline and what do I need to bring? ..."
- "Create a reminder for my group from this: ..."

## Instructions

Call the `run_js` tool with the following exact parameters:

- script name: index.html
- data: A JSON string with the following fields
  - text: String. The full announcement, copied exactly.
  - title: String, optional. A short event title (max 8 words).
  - start_text: String, optional. The event date exactly as written, e.g. "January 5".
  - deadline_text: String, optional. The registration deadline exactly as written, e.g. "December 25".
  - requirements: String, optional. Things to bring or do, separated by semicolons.

Do not convert or calculate dates yourself. The tool resolves them.

After the tool returns, reply with the title, start date, deadline, requirements,
and the reminder message in a quote block. If the tool returns an error, ask the
user for the event date.
