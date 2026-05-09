const fs = require("fs");
const path = require("path");

const root = process.cwd();
const standaloneDir = path.join(root, ".next", "standalone");
const publicSource = path.join(root, "public");
const publicTarget = path.join(standaloneDir, "public");

function copyDirectory(source, target) {
  if (!fs.existsSync(source)) {
    return;
  }

  fs.rmSync(target, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(source, target, { recursive: true });
}

if (!fs.existsSync(standaloneDir)) {
  throw new Error("Missing .next/standalone. Run `next build` before preparing standalone assets.");
}

copyDirectory(publicSource, publicTarget);

console.log("Copied public assets to .next/standalone/public");
