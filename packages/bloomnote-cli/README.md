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

1. Install **Bloomnote** for macOS ([bloomnote.fun](https://bloomnote.fun)).
2. Open **Bloomnote → Settings → AI Skill** and enable **Local AI Control**.
3. Run commands from your terminal:

```bash
bloomnote status
bloomnote note list
bloomnote diary append "Finished shipping the CLI launcher"
bloomnote search "roadmap"
```

For MCP server setup, use `@bloomnote/mcp` or see https://github.com/bloomnote-app/bloomnote-cli.
