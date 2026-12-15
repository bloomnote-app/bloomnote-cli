# bloomnote-cli

Official command-line launcher for **Bloomnote** on macOS.

This lightweight launcher delegates every command to the signed CLI bundled inside `Bloomnote.app`.

## Install

```bash
npm install -g bloomnote-cli
```

Or via Homebrew:

```bash
brew install bloomnote-app/tap/bloomnote
```

## Usage

1. Install and open **Bloomnote** for macOS ([bloomnote.fun](https://bloomnote.fun)) (**Settings → MCP & CLI → MCP & CLI Service** is enabled by default).
2. Run commands from your terminal, or tell your AI assistant (Claude Code, Codex, Cursor, etc.) to use the `bloomnote` CLI directly:

```bash
bloomnote status
bloomnote note list
bloomnote diary append "Finished shipping the CLI launcher"
bloomnote search "roadmap"
```

For MCP server setup, use `@bloomnote/mcp` or see https://github.com/bloomnote-app/bloomnote-cli.
