# @bloomnote/mcp

Official [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server launcher for **Bloomnote** on macOS.

This lightweight launcher delegates directly to the signed, sandboxed CLI bundled inside `Bloomnote.app`, ensuring full compatibility with macOS App Group protection and keeping protocol schemas in sync with your installed app.

## Prerequisites

1. Install **Bloomnote** for macOS ([bloomnote.fun](https://bloomnote.fun)).
2. Open **Bloomnote → Settings → AI Skill** and turn on **Local AI Control**.

## Quick Setup

### Claude Code

```bash
claude mcp add --scope user --transport stdio bloomnote -- npx -y @bloomnote/mcp
```

### Codex CLI

```bash
codex mcp add bloomnote -- npx -y @bloomnote/mcp
```

### Claude Desktop / Cursor / Windsurf / Other MCP Clients

```json
{
  "mcpServers": {
    "bloomnote": {
      "command": "npx",
      "args": ["-y", "@bloomnote/mcp"]
    }
  }
}
```

> If `Bloomnote.app` is installed outside `/Applications`, set `BLOOMNOTE_APP_PATH=/path/to/Bloomnote.app`.

## CLI & Full Documentation

See the repository for Homebrew, CLI (`bloomnote-cli`), and Claude Desktop `.mcpb` one-click bundles:
https://github.com/bloomnote-app/bloomnote-cli
