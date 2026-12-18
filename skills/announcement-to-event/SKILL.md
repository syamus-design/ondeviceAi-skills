---
name: announcement-to-event
description: Read a pasted announcement, notice, or circular and extract its date, registration deadline, and requirements, then write an @everyone group reminder. Use whenever the user pastes announcement text.
---

# Announcement to Event

Runs fully on-device. No API key needed.

Use this skill (not a generic calendar skill) whenever the user pastes a longer
announcement, notice, circular, or admin post, especially one with a deadline,
"register by", "last date", or things to bring.

## Examples

- "Announcement: ..."
- "Read this notice: ..."
- "When is the deadline and what do I need to bring? ..."
- "Write a group reminder for this: ..."

## Instructions

Call the `run_js` tool with the following exact parameters:

- script name: index.html
- data: A JSON string with the following fields
  - text: String. The full announcement, copied exactly.
  - title: String, optional. A short event title (max 8 words).
  - start_text: String, optional. The event date exactly as written, e.g. "January 5".
  - deadline_text: String, optional. The registration deadline exactly as written, e.g. "December 25".
  - requirements: String, optional. Things to bring or do, separated by semicolons.

Do not convert or calculate dates yourself, and never ask the user for a date
format. Pass the text as written; the tool understands "January 5", "5th Jan",
"12/08/2027", and "2027-01-05".

After the tool returns, reply with the title, start date, deadline, requirements,
and the reminder message in a quote block.
