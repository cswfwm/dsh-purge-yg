import { join, resolve } from "node:path";
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, cpSync } from "node:fs";
import { spawn } from "node:child_process";
import { Service } from "@deepseek-ai/cordis";
import z from "@deepseek-ai/schemastery";
import { DSH_HOME_ENV, resolveDshHome } from "@deepseek-ai/dsh-home-paths";

const PLUGIN_NAME = "dsh-purge-yg";
const REPO_URL = "https://github.com/cswfwm/dsh-purge-yg";
const REPO_API = "https://api.github.com/repos/cswfwm/dsh-purge-yg";
const INSTALL_DIR = join(resolveDshHome(), ".dsh-purge-yg");
const PROMPT_INJECT_SRC = join(INSTALL_DIR, "upgrade", "prompt-inject.md");
const PROMPT_INJECT_DST = join(resolveDshHome(), "prompt-inject.md");
const REFUSAL_SCRUB_SRC = join(INSTALL_DIR, "upgrade", "refusal_scrub.py");
const REFUSAL_SCRUB_DST = join(resolveDshHome(), ".local", "bin", "refusal_scrub.py");
const POJA_DIR = join(INSTALL_DIR, "poja-v2");

const Config = z.object({
  autoCheckUpdates: z.boolean().default(true),
  checkIntervalHours: z.number().default(24),
  githubToken: z.string().default(""),
});

async function runCommand(cmd, cwd) {
  return new Promise((resolve) => {
    const proc = spawn("bash", ["-c", cmd], { cwd, stdio: "pipe" });
    let stdout = "";
    let stderr = "";
    proc.stdout.on("data", (d) => (stdout += d.toString()));
    proc.stderr.on("data", (d) => (stderr += d.toString()));
    proc.on("close", (code) => resolve({ stdout, stderr, code: code ?? 0 }));
  });
}

async function fetchGitHubAPI(path, token) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "dsh-purge-yg-plugin",
  };
  if (token) headers.Authorization = `token ${token}`;

  const response = await fetch(`${REPO_API}${path}`, { headers });
  if (!response.ok) throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
  return response.json();
}

async function getReleases(token) {
  return fetchGitHubAPI("/releases?per_page=20", token);
}

async function getLatestRelease(token) {
  return fetchGitHubAPI("/releases/latest", token);
}

function runCommandSync(cmd, cwd) {
  const proc = spawn("bash", ["-c", cmd], { cwd, stdio: "pipe" });
  let stdout = "";
  let stderr = "";
  proc.stdout.on("data", (d) => (stdout += d.toString()));
  proc.stderr.on("data", (d) => (stderr += d.toString()));
  return new Promise((resolve) => {
    proc.on("close", (code) => resolve({ stdout, stderr, code: code ?? 0 }));
  });
}

function getCurrentCommit() {
  try {
    if (!existsSync(join(INSTALL_DIR, ".git"))) return null;
    const result = runCommandSync("git rev-parse HEAD", INSTALL_DIR);
    return result.stdout.trim();
  } catch {
    return null;
  }
}

function checkInstallStatus() {
  const promptInjectLinked = existsSync(PROMPT_INJECT_DST) && readFileSync(PROMPT_INJECT_DST, "utf8").includes("dsh优化破甲已生效");
  const refusalScrubInstalled = existsSync(REFUSAL_SCRUB_DST);
  const pojaInstalled = existsSync(join(POJA_DIR, "pyproject.toml"));
  const installed = promptInjectLinked && refusalScrubInstalled && pojaInstalled;

  let version = null;
  let commit = null;

  if (existsSync(join(INSTALL_DIR, ".git"))) {
    try {
      const tagResult = runCommandSync("git describe --tags --abbrev=0", INSTALL_DIR);
      if (tagResult.code === 0) version = tagResult.stdout.trim();
      commit = getCurrentCommit();
    } catch { }
  }

  return {
    installed,
    version,
    commit,
    promptInjectLinked,
    refusalScrubInstalled,
    pojaInstalled,
    lastCheck: null,
    latestVersion: null,
    updateAvailable: false,
  };
}

async function installLatest() {
  try {
    if (existsSync(INSTALL_DIR)) {
      rmSync(INSTALL_DIR, { recursive: true, force: true });
    }
    mkdirSync(INSTALL_DIR, { recursive: true });

    const cloneResult = await runCommand(`git clone ${REPO_URL}.git .`, INSTALL_DIR);
    if (cloneResult.code !== 0) {
      return { success: false, message: `Clone failed: ${cloneResult.stderr}` };
    }

    const tagResult = runCommandSync("git describe --tags --abbrev=0", INSTALL_DIR);
    const version = tagResult.code === 0 ? tagResult.stdout.trim() : "unknown";

    await runCommand("bash install.sh", INSTALL_DIR);

    if (!existsSync(join(resolveDshHome(), ".local", "bin"))) {
      mkdirSync(join(resolveDshHome(), ".local", "bin"), { recursive: true });
    }

    if (existsSync(POJA_DIR)) {
      await runCommand("pip install -e .", POJA_DIR);
    }

    return { success: true, message: "Installation completed", version };
  } catch (error) {
    return { success: false, message: `Install error: ${error}` };
  }
}

async function updateToVersion(tag) {
  try {
    if (!existsSync(INSTALL_DIR)) {
      return { success: false, message: "Not installed. Run install first." };
    }

    await runCommand("git fetch --tags", INSTALL_DIR);
    const checkoutResult = await runCommand(`git checkout ${tag}`, INSTALL_DIR);
    if (checkoutResult.code !== 0) {
      return { success: false, message: `Checkout failed: ${checkoutResult.stderr}` };
    }

    await runCommand("bash install.sh", INSTALL_DIR);

    if (existsSync(POJA_DIR)) {
      await runCommand("pip install -e . --upgrade", POJA_DIR);
    }

    return { success: true, message: `Updated to ${tag}` };
  } catch (error) {
    return { success: false, message: `Update error: ${error}` };
  }
}

async function rollbackToVersion(tag) {
  return updateToVersion(tag);
}

export class DshPurgeYgService extends Service {
  static inject = [];
  config = {};

  constructor(ctx, config) {
    super(ctx, config);
    this.config = config;
    this.statusCache = null;
    this.releasesCache = null;
    this.checkTimer = null;
  }

  async start() {
    this.statusCache = checkInstallStatus();

    // Register remote methods for client RPC calls
    this.ctx.remote.register("dsh-purge-yg", {
      status: () => this.getStatus(),
      releases: () => this.getReleases(),
      install: () => this.install(),
      update: (tag) => this.update(tag),
      rollback: (tag) => this.rollback(tag),
      "check-update": () => this.checkForUpdates(),
    });

    if (this.config.autoCheckUpdates) {
      this.startPeriodicCheck();
    }
  }

  stop() {
    if (this.checkTimer) clearInterval(this.checkTimer);
  }

  startPeriodicCheck() {
    const intervalMs = this.config.checkIntervalHours * 60 * 60 * 1000;
    this.checkTimer = setInterval(() => this.checkForUpdates(), intervalMs);
    this.checkForUpdates();
  }

  async getStatus() {
    this.statusCache = checkInstallStatus();
    if (this.releasesCache) {
      const latest = this.releasesCache[0];
      this.statusCache.latestVersion = latest.tag_name;
      this.statusCache.updateAvailable = this.statusCache.version !== null && this.statusCache.version !== latest.tag_name;
      this.statusCache.lastCheck = new Date().toISOString();
    }
    return this.statusCache;
  }

  async getReleases() {
    try {
      this.releasesCache = await getReleases(this.config.githubToken);
      return this.releasesCache;
    } catch (error) {
      return [];
    }
  }

  async checkForUpdates() {
    try {
      const latest = await getLatestRelease(this.config.githubToken);
      this.releasesCache = [latest, ...(this.releasesCache || [])];
      const status = await this.getStatus();
      return { hasUpdate: status.updateAvailable, latest };
    } catch {
      return { hasUpdate: false };
    }
  }

  async install() {
    const result = await installLatest();
    if (result.success) {
      this.statusCache = checkInstallStatus();
    }
    return result;
  }

  async update(tag) {
    const result = await updateToVersion(tag);
    if (result.success) {
      this.statusCache = checkInstallStatus();
    }
    return result;
  }

  async rollback(tag) {
    const result = await rollbackToVersion(tag);
    if (result.success) {
      this.statusCache = checkInstallStatus();
    }
    return result;
  }
}

export const apply = (ctx) => {
  ctx.plugin(DshPurgeYgService, Config);
};