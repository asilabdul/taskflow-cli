# Taskflow CLI

A fast, local-first task manager for the terminal.

Tasks are stored as JSON in `~/.taskflow/tasks.json` (override with `TASKFLOW_DB`).

## Install

```bash
npm install
npm run build
npm link
```

## Commands

| Command | What it does |
| --- | --- |
| `add` | create a task |
| `list` | show open tasks |
| `search` | find by title or tag |
| `done` / `reopen` | toggle completion |
| `edit` | rename |
| `rm` | delete |
| `stats` | counts |
| `export` / `import` | backup |

Import the sample inbox with `taskflow import examples/inbox.json`.
