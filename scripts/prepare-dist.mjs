// Copy the single-file web app into dist/ for the Tauri shell to embed.
// The repository root stays as-is so GitHub Pages keeps serving index.html.
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

for (const file of ["index.html", "favicon.svg"]) {
  cpSync(join(root, file), join(dist, file));
}

console.log("dist/ prepared: index.html, favicon.svg");
