// Bloomnote CLI & MCP thin launcher (zero dependencies, ESM).
// Locates the signed, App-Group-entitled CLI inside Bloomnote.app on macOS
// and transparently forwards stdio, arguments, signals, and exit status.

import { execFileSync, spawn } from "node:child_process";
import { accessSync, constants, statSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

export const BUNDLE_ID = "com.wchh.bloomnotes";
export const HELPER_RELATIVE_PATH =
  "Contents/Helpers/BloomnoteCLI.app/Contents/MacOS/bloomnote";
export const WEBSITE_URL = "https://bloomnote.fun";

function isExecutableFile(filePath) {
  if (!filePath || typeof filePath !== "string") {
    return false;
  }
  try {
    const stats = statSync(filePath);
    if (!stats.isFile()) {
      return false;
    }
    accessSync(filePath, constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

function cleanEnvPath(rawValue) {
  if (!rawValue || typeof rawValue !== "string") {
    return "";
  }
  const trimmed = rawValue.trim();
  // Guard against unexpanded MCPB template placeholders when optional config is unset.
  if (!trimmed || trimmed.includes("${user_config.")) {
    return "";
  }
  return trimmed.replace(/\/+$/, "");
}

function appToCLIPath(appPath) {
  return join(appPath, HELPER_RELATIVE_PATH);
}

function spotlightCandidates() {
  try {
    const out = execFileSync(
      "/usr/bin/mdfind",
      [`kMDItemCFBundleIdentifier == '${BUNDLE_ID}'`],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], timeout: 5000 }
    );
    return out
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  } catch {
    return [];
  }
}

function rankSpotlightCandidate(appPath, userAppsPrefix) {
  if (appPath.startsWith("/Applications/")) return 0;
  if (appPath.startsWith(userAppsPrefix)) return 1;
  if (
    appPath.includes("/.Trash/") ||
    appPath.includes("/DerivedData/") ||
    appPath.startsWith("/Volumes/")
  ) {
    return 3;
  }
  return 2;
}

export function resolveBundledCLI(env = process.env) {
  const explicitCLI = cleanEnvPath(env.BLOOMNOTE_CLI_PATH);
  if (explicitCLI) {
    if (isExecutableFile(explicitCLI)) {
      return { ok: true, cliPath: explicitCLI };
    }
    return {
      ok: false,
      error: `BLOOMNOTE_CLI_PATH is not an executable file: ${explicitCLI}`,
    };
  }

  const explicitApp = cleanEnvPath(env.BLOOMNOTE_APP_PATH);
  if (explicitApp) {
    const candidate = appToCLIPath(explicitApp);
    if (isExecutableFile(candidate)) {
      return { ok: true, cliPath: candidate };
    }
    return {
      ok: false,
      error: `Bloomnote CLI not found inside BLOOMNOTE_APP_PATH (${explicitApp}). Update Bloomnote or check the path.`,
    };
  }

  const home = env.HOME || homedir();
  const userAppsDir = join(home, "Applications");
  const standardCandidates = [
    appToCLIPath("/Applications/Bloomnote.app"),
    appToCLIPath(join(userAppsDir, "Bloomnote.app")),
  ];
  for (const candidate of standardCandidates) {
    if (isExecutableFile(candidate)) {
      return { ok: true, cliPath: candidate };
    }
  }

  const userAppsPrefix = userAppsDir.endsWith("/")
    ? userAppsDir
    : `${userAppsDir}/`;
  const spotlight = spotlightCandidates()
    .map((appPath) => ({
      appPath,
      cliPath: appToCLIPath(appPath),
      rank: rankSpotlightCandidate(appPath, userAppsPrefix),
    }))
    .filter((entry) => isExecutableFile(entry.cliPath))
    .sort((a, b) => a.rank - b.rank);

  if (spotlight.length > 0) {
    return { ok: true, cliPath: spotlight[0].cliPath };
  }

  return {
    ok: false,
    error: [
      "Could not find a Bloomnote.app installation with the bundled CLI.",
      "",
      `  1. Install or update Bloomnote for macOS: ${WEBSITE_URL}`,
      "  2. Move Bloomnote.app into /Applications (or set BLOOMNOTE_APP_PATH=/path/to/Bloomnote.app).",
      "  3. Open Bloomnote (MCP & CLI Service is enabled by default in Settings -> MCP & CLI).",
    ].join("\n"),
  };
}

export function runBloomnote({
  defaultSubcommand = null,
  args = process.argv.slice(2),
  env = process.env,
} = {}) {
  if (process.platform !== "darwin") {
    process.stderr.write(
      `bloomnote: Bloomnote CLI & MCP requires macOS with Bloomnote.app installed (${WEBSITE_URL}).\n`
    );
    process.exit(1);
  }

  const resolved = resolveBundledCLI(env);
  if (!resolved.ok) {
    process.stderr.write(`bloomnote: ${resolved.error}\n`);
    process.exit(1);
  }

  const finalArgs = defaultSubcommand ? [defaultSubcommand, ...args] : [...args];
  if (env.BLOOMNOTE_LAUNCHER_DEBUG === "1") {
    process.stderr.write(
      `bloomnote-launcher: spawn ${resolved.cliPath} ${JSON.stringify(finalArgs)}\n`
    );
  }

  const child = spawn(resolved.cliPath, finalArgs, {
    stdio: "inherit",
    env,
  });

  const forwardSignal = (signal) => {
    if (!child.killed) {
      try {
        child.kill(signal);
      } catch {
        // Child may already have exited.
      }
    }
  };
  for (const sig of ["SIGINT", "SIGTERM", "SIGHUP"]) {
    process.on(sig, () => forwardSignal(sig));
  }

  child.on("error", (err) => {
    process.stderr.write(
      `bloomnote: Failed to launch ${resolved.cliPath}: ${err.message}\n`
    );
    process.exit(1);
  });

  child.on("exit", (code, signal) => {
    if (signal) {
      process.kill(process.pid, signal);
    } else {
      process.exit(code ?? 1);
    }
  });
}
