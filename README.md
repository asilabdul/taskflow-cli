# Taskflow CLI

A fast, local-first terminal task manager written in TypeScript with priority levels, tags, search, completion stats, and JSON import/export.

![Taskflow CLI Terminal Demo](docs/screenshot-placeholder.png)
<!-- Replace with a terminal screenshot or asciinema GIF of add/list/stats commands -->

## Features
- Core commands: `add`, `list`, `search`, `done`, `reopen`, `edit`, `rm`, `stats`, `export`, `import`
- Priority levels, due dates, custom tags, and colorized terminal output (`chalk`)
- Local JSON storage (defaults to `~/.taskflow/tasks.json`, override with `TASKFLOW_DB`)
- Unit-tested date parsing, tagging, and stats logic with `Vitest`

## Tech Stack
- **Runtime & Language:** TypeScript, Node.js, tsx, chalk
- **Testing:** Vitest

## Run Locally
```bash
npm install
npm test
npm run build
npm link          # optional: exposes the CLI globally
```

## What I Built & Learned
- Built custom CLI argument parsing, input validation, and atomic local JSON persistence in strict TypeScript.
- Wrote focused `Vitest` test suites (`dates.test.ts`, `tags.test.ts`, `stats.test.ts`) to keep edge cases around dates and filters rock-solid.
