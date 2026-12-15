# Bloomnote MCP & CLI

Official [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server and command-line launchers for **Bloomnote** on macOS.

Let Claude Code, Cursor, Codex, Claude Desktop, Windsurf, or terminal scripts read, search, create, and organize your Bloomnote notes, diaries, tasks, templates, and travel routes locally over a private UNIX socket.

## Prerequisites

1. **macOS** with **Bloomnote.app** installed ([bloomnote.fun](https://bloomnote.fun)).
2. Keep **Bloomnote** open — **MCP & CLI Service** is enabled by default in **Bloomnote → Settings → MCP & CLI** (you can toggle it off anytime, or enable **Allow destructive actions** when needed).

> **You don't need to install both MCP and CLI.** Install MCP, CLI, or both — they work independently and automatically connect to your local Bloomnote app.

---

## Install MCP

### Quickest Setup (Ask Your AI Assistant)

Send this message to your AI assistant (Claude Code, Cursor, Codex, etc.) to install Bloomnote MCP automatically:

```text
Install and enable the Bloomnote MCP server ("bloomnote") for this client at user scope using stdio command: `npx -y @bloomnote/mcp` (docs: https://github.com/bloomnote-app/bloomnote-cli), then verify it connects.
```

### Manual Setup by Client

#### Claude Code

```bash
claude mcp add --scope user --transport stdio bloomnote -- npx -y @bloomnote/mcp
```

Then run `/mcp` inside Claude Code to verify `bloomnote` is connected.

#### Codex CLI

```bash
codex mcp add bloomnote -- npx -y @bloomnote/mcp
```

#### Cursor / Windsurf / Claude Desktop / Any MCP Client (JSON)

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

> Unscoped alias `npx -y bloomnote-mcp` is also available and identical to `@bloomnote/mcp`.

#### Claude Desktop One-Click Extension (`.mcpb`)

1. Download **`bloomnote.mcpb`** from the [latest GitHub Release](https://github.com/bloomnote-app/bloomnote-cli/releases/latest).
2. Double-click `bloomnote.mcpb` (or drag it into **Claude Desktop → Settings → Extensions**) to install.

---

## Install CLI (`bloomnote`)

### npm

```bash
npm install -g bloomnote-cli
```

### Homebrew

```bash
brew install bloomnote-app/tap/bloomnote
```

After installing, you can use `bloomnote` directly in your terminal or tell your AI coding assistant (Claude Code, Codex, Cursor, etc.) to use the `bloomnote` CLI directly to read and edit your notes.

### Verify

```bash
bloomnote --version
bloomnote status
bloomnote note list
bloomnote diary append "Finished setting up Bloomnote CLI"
bloomnote search "roadmap"
```

---

## How It Works & Security Model

These packages are **zero-dependency thin launchers**. Every invocation automatically locates and delegates directly to the signed, sandboxed binary inside your local `Bloomnote.app`:

```text
/Applications/Bloomnote.app/Contents/Helpers/BloomnoteCLI.app/Contents/MacOS/bloomnote
```

Why a thin launcher instead of a standalone unsigned binary?

- **Local Only, Zero Network Ports**: Bloomnote communicates exclusively over an `0600` UNIX domain socket inside its macOS App Group container (`group.com.wchh.bloomnote`) with bearer token authentication — never opening TCP ports or exposing anything to the network.
- **Zero Schema Drift**: Updating `Bloomnote.app` automatically updates all CLI and MCP capabilities. Both MCP (`bloomnote_meta_schema` / `bloomnote://schema/full`) and CLI (`bloomnote schema`) serve live Bloomnote Markdown & rich block documentation generated directly from your current library and Logger templates.
- **Safety Controls**: You can turn **MCP & CLI Service** off anytime in **Bloomnote → Settings → MCP & CLI**. Destructive actions (permanent deletes, emptying Trash) are disabled by default behind an explicit **Allow destructive actions** toggle and require two-step confirmation tokens.

### Environment Variables

- `BLOOMNOTE_APP_PATH`: Override the location of `Bloomnote.app` if installed outside `/Applications`.
- `BLOOMNOTE_CLI_PATH`: Override the direct path to the `bloomnote` binary.
- `BLOOMNOTE_LAUNCHER_DEBUG=1`: Print the resolved executable path to stderr.

### Sandbox Note (File & Attachment Inputs)

Because the signed App Store CLI runs inside the macOS App Sandbox, pass local files through stdin rather than arbitrary host paths:

```bash
cat photo.png | bloomnote block add <pageId> --type image --file - --filename photo.png
```

---

## License

MIT — see [LICENSE](./LICENSE).
