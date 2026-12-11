# CLAUDE.md

@AGENTS.md

Claude Code specifics:

- Use the task list for multi-step work, and run `npm run typecheck` before committing.
- Keep the project memory in this repo (this file, `AGENTS.md`, `docs/`) up to date as you work: add a dated entry to
  `docs/worklog.md` for every meaningful change, and update `docs/architecture.md` when structure or the rules in
  `AGENTS.md` change. Do not store secrets, personal details or local machine paths in them.
- Never ask the user for tokens or passwords in chat (see "Git and publishing" in `AGENTS.md`).
