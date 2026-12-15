// TWIN HARBOR — entry builder. Node standard library only.
// Copies game/ + screenshots/ into the output directory and writes a
// deterministic dossier.json. Two runs into different dirs diff identical.
import { cpSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, relative } from "node:path";

const root = process.cwd();
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
mkdirSync(out, { recursive: true });

for (const dir of ["game", "screenshots"]) {
  cpSync(join(root, dir), join(out, dir), { recursive: true });
}

function listFiles(dir: string): string[] {
  const found: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) found.push(...listFiles(full));
    else found.push(full);
  }
  return found;
}

const files = [...listFiles(join(out, "game")), ...listFiles(join(out, "screenshots"))]
  .map((full) => {
    const bytes = readFileSync(full);
    return {
      path: relative(out, full).split("\\").join("/"),
      bytes: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
    };
  })
  .sort((a, b) => (a.path < b.path ? -1 : 1));

const dossier = {
  title: "TWIN HARBOR",
  genre: "spot-the-difference",
  campaign: "best-spot-the-difference-game-20261215-0400",
  canvas: { width: 1024, height: 640 },
  differencesPerLevel: 7,
  levels: 3,
  secondsPerLevel: 90,
  hearts: 3,
  presets: ["cover", "play", "victory", "defeat"],
  files,
};

writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(`TWIN HARBOR dossier: ${files.length} files -> ${out}`);
