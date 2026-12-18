# Contributing

1. Create `skills/<kebab-case-name>/SKILL.md` (frontmatter `name` = folder name).
2. Put deterministic logic in `scripts/index.html` (see [AGENTS.md](AGENTS.md)).
3. Add `tests/<name>.test.js` and run it with Node.
4. Add a row to the Skills table in `README.md`.
5. Open a pull request. Skills must work offline with no API keys.
