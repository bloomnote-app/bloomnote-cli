# bloomnote-mcp

Official [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server launcher for **Bloomnote** on macOS (unscoped alias of `@bloomnote/mcp`).

## Quick Setup

1. Install **Bloomnote** for macOS ([bloomnote.fun](https://bloomnote.fun)) and enable **Settings → AI Skill → Local AI Control**.
2. Add the MCP server to your AI client:

```json
{
  "mcpServers": {
    "bloomnote": {
      "command": "npx",
      "args": ["-y", "bloomnote-mcp"]
    }
  }
}
```

Full documentation: https://github.com/bloomnote-app/bloomnote-cli
