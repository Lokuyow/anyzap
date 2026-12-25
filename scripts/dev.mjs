// Serves the setup page built from src/, and rebuilds it on change. It keeps assets/site.js up to date.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { context } from "esbuild";
import { loginBuild, siteBuild } from "./build.mjs";

const port = Number(process.env.PORT ?? 5190);
const root = new URL("../", import.meta.url);
const builder = await context(siteBuild);
await builder.watch();
await (await context(loginBuild)).watch();

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};

createServer(async (request, response) => {
  const pathname = new URL(request.url, "http://localhost").pathname.replace(/\/$/, "/index.html");
  if (!/^\/(index\.html|zap\/index\.html|assets\/[\w.-]+)$/.test(pathname)) {
    response.writeHead(404).end();
    return;
  }
  try {
    const file = await readFile(new URL(`.${pathname}`, root));
    response.writeHead(200, { "content-type": types[extname(pathname)], "cache-control": "no-store" }).end(file);
  } catch {
    response.writeHead(404).end();
  }
}).listen(port, "localhost", () => console.log(`http://localhost:${port}/`));
