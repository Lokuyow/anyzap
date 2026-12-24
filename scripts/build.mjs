import { execFileSync } from "node:child_process";
import { copyFile, mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const banner =
  "/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap\n" +
  "Includes parts of nostr-zap (MIT, (c) 2023 Sam Samskies) and nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */";

const common = {
  absWorkingDir: root,
  entryPoints: ["src/index.ts"],
  bundle: true,
  minify: true,
  target: ["es2022", "chrome112", "firefox117", "safari16.5"],
  loader: { ".css": "text", ".svg": "dataurl" },
  legalComments: "none",
  banner: { js: banner },
};

/** The script-tag build. Its exports are on `window.anyzap`. */
export const scriptBuild = {
  ...common,
  format: "iife",
  globalName: "anyzap",
  outfile: "dist/anyzap.js",
};

/**
 * The script of the example site, which GitHub Pages serves as it is in the repository. It has
 * the widget inside, so the site doesn't depend on a published version.
 */
export const siteBuild = {
  ...common,
  entryPoints: ["src/site/main.ts"],
  format: "iife",
  outfile: "assets/site.js",
};

async function buildTypes() {
  // Only the public types are published. They import nothing from the bundled libraries.
  const temp = await mkdtemp(join(tmpdir(), "anyzap-types-"));
  const tsc = join(root, "node_modules/typescript/bin/tsc");
  const args = ["-p", root, "--noEmit", "false", "--declaration", "--emitDeclarationOnly", "--outDir", temp];
  execFileSync(process.execPath, [tsc, ...args, "--rewriteRelativeImportExtensions"], { stdio: "inherit" });
  await copyFile(join(temp, "index.d.ts"), join(dist, "index.d.ts"));
  await copyFile(join(temp, "options.d.ts"), join(dist, "options.d.ts"));
  await rm(temp, { recursive: true });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await rm(dist, { recursive: true, force: true });
  await mkdir(dist);
  await Promise.all([
    build(scriptBuild),
    build(siteBuild),
    build({ ...common, format: "esm", outfile: "dist/anyzap.esm.js" }),
    build({ ...common, format: "cjs", outfile: "dist/anyzap.cjs" }),
    buildTypes(),
  ]);
}
