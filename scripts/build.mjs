import { execFileSync } from "node:child_process";
import { chmod, copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const { version } = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const banner =
  "/*! anyzap | MIT License | (c) 2024 Lokuyow | https://github.com/Lokuyow/anyzap\n" +
  "Includes parts of nostr-components (MIT, (c) 2025 saiy2k), and the libraries named in THIRD_PARTY_LICENSES.txt */";

const common = {
  absWorkingDir: root,
  entryPoints: ["src/index.ts"],
  bundle: true,
  minify: true,
  target: ["es2022", "chrome112", "firefox117", "safari16.5"],
  loader: { ".css": "text", ".svg": "dataurl" },
  legalComments: "none",
  banner: { js: banner },
  define: { VERSION: JSON.stringify(version), IS_MODULE: "false" },
};

/** The script-tag build. Its exports are on `window.anyzap`. */
export const scriptBuild = {
  ...common,
  format: "iife",
  globalName: "anyzap",
  outfile: "dist/anyzap.js",
};

/** The builds for bundlers, which find the login as a file of its own and load it when it is needed. */
const moduleBuild = {
  ...common,
  define: { ...common.define, IS_MODULE: "true" },
  plugins: [
    {
      name: "login-file",
      setup: ({ onResolve }) => onResolve({ filter: /\/login-library\.ts$/ }, () => ({ path: "./login.js", external: true })),
    },
  ],
};

/**
 * The script of the example site, which GitHub Pages serves as it is in the repository. It has
 * the widget inside, so the site doesn't depend on a published version. The login is always next
 * to it, so it has no use for a version, which would change this file with every release.
 */
export const siteBuild = {
  ...common,
  entryPoints: ["src/site/main.ts"],
  format: "iife",
  outfile: "assets/site.js",
  define: { ...common.define, VERSION: '""' },
};

/** The library of the login, apart from the widget because few visitors need it. */
export const loginBuild = {
  ...common,
  entryPoints: ["src/login-library.ts"],
  format: "esm",
  outfile: "assets/login.js",
  banner: { js: "/*! keytten | MIT License | https://www.npmjs.com/package/keytten | See login.LICENSES.txt */" },
};

/** The CLI that builds static snapshot JSON files for `<any-zap snapshot="...">`. */
export const cliBuild = {
  absWorkingDir: root,
  entryPoints: ["scripts/cli.mjs"],
  bundle: true,
  minify: true,
  platform: "node",
  target: ["node22"],
  format: "esm",
  legalComments: "none",
  banner: { js: `#!/usr/bin/env node\n${banner}` },
  define: { VERSION: JSON.stringify(version) },
  outfile: "dist/cli.js",
};

/** The licenses of keytten and of what it is made of. */
export async function loginLicenses() {
  const files = ["LICENSE", "THIRD_PARTY_LICENSES.md"].map((name) => readFile(join(root, "node_modules/keytten", name), "utf8"));
  return ["Third-party software in login.js", "keytten, with keytten-core", ...(await Promise.all(files))].join("\n\n");
}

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
    build(cliBuild).then(() => chmod(join(dist, "cli.js"), 0o755)),
    // For the example site and for the package.
    ...["assets", "dist"].flatMap((folder) => [
      build({ ...loginBuild, outfile: `${folder}/login.js` }),
      loginLicenses().then((text) => writeFile(join(root, folder, "login.LICENSES.txt"), text)),
    ]),
    build({ ...moduleBuild, format: "esm", outfile: "dist/anyzap.esm.js" }),
    build({ ...moduleBuild, format: "cjs", outfile: "dist/anyzap.cjs" }),
    buildTypes(),
  ]);
}
