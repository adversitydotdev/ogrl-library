import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LIBRARY_ROOT = path.resolve(__dirname, "..");
const LIBRARY_DIR = path.join(LIBRARY_ROOT, "library");

const OGRL_RS_VERSION = process.env.OGRL_RS_VERSION || "v0.4.0";
const OGRL_RFCS_REPO =
  process.env.OGRL_RFCS_REPO || "https://github.com/adversitydotdev/ogrl-rfcs";
const OGRL_RFCS_REF = process.env.OGRL_RFCS_REF || "main";

function run(cmd, args, opts = {}) {
  execFileSync(cmd, args, { stdio: "inherit", ...opts });
}

function ensureOgrlOnPath() {
  const existing = execFileSync("bash", ["-lc", "command -v ogrl || true"], {
    encoding: "utf-8",
  }).trim();
  if (existing) {
    return existing;
  }

  const binDir = path.join(os.tmpdir(), `ogrl-cli-${process.pid}`);
  fs.mkdirSync(binDir, { recursive: true });
  const archive = path.join(binDir, "ogrl-x86_64-unknown-linux-gnu.tar.gz");
  const base = `https://github.com/adversitydotdev/ogrl-rs/releases/download/${OGRL_RS_VERSION}`;

  const archiveUrl = base + "/ogrl-x86_64-unknown-linux-gnu.tar.gz";
  const digestUrl = archiveUrl + ".sha256";
  const digestPath = archive + ".sha256";
  run("curl", ["-fsSL", "-o", archive, archiveUrl]);
  run("curl", ["-fsSL", "-o", digestPath, digestUrl]);
  run("bash", ["-lc", `cd "${binDir}" && sha256sum -c "${path.basename(archive)}.sha256"`]);
  run("tar", ["-xzf", archive, "-C", binDir, "ogrl"]);
  fs.chmodSync(path.join(binDir, "ogrl"), 0o755);
  return path.join(binDir, "ogrl");
}

function main() {
  if (!fs.existsSync(LIBRARY_DIR)) {
    throw new Error(`library/ not found at ${LIBRARY_DIR}`);
  }
  if (!process.env.CLOUDFLARE_API_TOKEN) {
    throw new Error("CLOUDFLARE_API_TOKEN is required for wrangler deploy");
  }
  if (!process.env.CLOUDFLARE_ACCOUNT_ID) {
    throw new Error("CLOUDFLARE_ACCOUNT_ID is required for wrangler deploy");
  }

  const ogrlBin = ensureOgrlOnPath();
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "ogrl-rfcs-deploy-"));
  try {
    run("git", ["clone", "--depth", "1", "--branch", OGRL_RFCS_REF, OGRL_RFCS_REPO, workDir]);
    run("corepack", ["enable"], { cwd: workDir });
    run("pnpm", ["install", "--frozen-lockfile"], { cwd: workDir });

    const env = {
      ...process.env,
      OGRL_LIBRARY_DIR: LIBRARY_DIR,
      OGRL_BIN: ogrlBin,
      OGRL_LIBRARY_REPO_URL: "https://github.com/adversitydotdev/ogrl-library",
      OGRL_TOOLS_REPO_URL: "https://github.com/adversitydotdev/ogrl-rs",
    };

    run("pnpm", ["sync:library"], { cwd: workDir, env });
    run("pnpm", ["deploy"], { cwd: workDir, env });
  } finally {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
}

main();