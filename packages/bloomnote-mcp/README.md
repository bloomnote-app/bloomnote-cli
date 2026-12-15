# bloomnote-mcp

Official [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server launcher for **Bloomnote** on macOS (unscoped alias of `@bloomnote/mcp`).

## Quick Setup

1. Install and open **Bloomnote** for macOS ([bloomnote.fun](https://bloomnote.fun)) (**Settings → MCP & CLI → MCP & CLI Service** is enabled by default).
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
