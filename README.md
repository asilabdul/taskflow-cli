# Taskflow CLI

A fast, local-first task manager for the terminal. Tasks live in `~/.taskflow/tasks.json`.

## Install

```bash
npm install
npm run build
npm link
```

## Usage

```bash
taskflow add "Write the weekly recap" --due 2026-05-02 --priority high --tags work
taskflow list
taskflow done <id>
taskflow search recap
```

Override the database with `TASKFLOW_DB=/tmp/tasks.json`.
