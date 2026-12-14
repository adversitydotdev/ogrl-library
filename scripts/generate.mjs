import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function run(cmd, args, { cwd = ROOT } = {}) {
  execFileSync(cmd, args, { cwd, stdio: "inherit" });
}

function runIfPresent(relPath, args = []) {
  const script = path.join(ROOT, relPath);
  if (!fs.existsSync(script)) return;
  run(script, args);
}

run("python3", [path.join(ROOT, "scripts", "crosswalk"), "--write"]);
runIfPresent("scripts/build-wizard");
runIfPresent("scripts/render-srm", ["docs/srm"]);