# Bloomnote CLI & MCP

Official command-line tool and [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server launchers for **Bloomnote** on macOS.

Let Claude Desktop, Claude Code, Codex CLI, Cursor, Windsurf, or terminal scripts read, search, create, and organize your Bloomnote notes, diaries, tasks, templates, and travel routes over a private local UNIX socket.

## Prerequisites

1. **macOS** with **Bloomnote.app** installed ([bloomnote.fun](https://bloomnote.fun)).
2. Open **Bloomnote → Settings → AI Skill → CLI & MCP** and turn on **Local AI Control**.

> **You don't need to install both CLI and MCP.** Install only whichever you use.

---

## Install MCP

### Option 1: Claude Desktop One-Click Extension (`.mcpb`)

1. Download **`bloomnote.mcpb`** from the [latest GitHub Release](https://github.com/bloomnote-app/bloomnote-cli/releases/latest).
2. Double-click `bloomnote.mcpb` (or drag it into **Claude Desktop → Settings → Extensions**) to install.

### Option 2: Claude Code

```bash
claude mcp add --scope user --transport stdio bloomnote -- npx -y @bloomnote/mcp
```

Then run `/mcp` inside Claude Code to verify `bloomnote` is connected.

### Option 3: Codex CLI

```bash
codex mcp add bloomnote -- npx -y @bloomnote/mcp
```

### Option 4: Cursor / Windsurf / Claude Desktop JSON / Any MCP Client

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

---

## Install CLI (`bloomnote`)

### Homebrew (Recommended)

```bash
brew install bloomnote-app/tap/bloomnote
```

### npm

```bash
npm install -g bloomnote-cli
```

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

```
/Applications/Bloomnote.app/Contents/Helpers/BloomnoteCLI.app/Contents/MacOS/bloomnote
```

Why a thin launcher instead of a standalone unsigned binary?

- **macOS App Group Protection**: Bloomnote communicates exclusively over an `0600` UNIX domain socket inside `group.com.wchh.bloomnote` (never opening network ports). macOS requires a matching signed App Group entitlement to access that container without TCC permission errors.
- **Zero Version Drift**: Updating `Bloomnote.app` automatically updates the CLI and MCP schemas.
- **Granular Controls**: Local AI Control is off by default, supports auto-disable timers, separate toggles for write / destructive / export scopes, two-step confirmation tokens for destructive operations, and an in-app audit log.

### Environment Variables

- `BLOOMNOTE_APP_PATH`: Override the location of `Bloomnote.app` if installed outside `/Applications`.
- `BLOOMNOTE_CLI_PATH`: Override the direct path to the `bloomnote` binary.
- `BLOOMNOTE_LAUNCHER_DEBUG=1`: Print the resolved executable path to stderr.

### Sandbox Note (File & Attachment Inputs)

Because the signed App Store CLI runs inside the macOS App Sandbox, pass local files through stdin rather than arbitrary host paths:

```bash
cat photo.png | bloomnote block add <pageId> --type image --file - --filename photo.png
```

Export AI writing Skill packages (`bloomnote-markdown` / `bloomnote-transform-note`) from **Bloomnote → Settings → AI Skill → Export Guide & Skills**.

---

## License

MIT — see [LICENSE](./LICENSE).
