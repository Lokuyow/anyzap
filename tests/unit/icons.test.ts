import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const root = new URL("../../", import.meta.url);

for (const path of ["index.html", "zap/index.html"]) {
  test(`${path}: every icon exists, and Chrome takes the one that follows dark tabs`, async () => {
    const page = new URL(path, root);
    const links = [...(await readFile(page, "utf8")).matchAll(/<link rel="(?:apple-touch-)?icon"[^>]*>/g)].map(([link]) => link);
    const files = links.map((link) => /href="([^"]+)"/.exec(link)![1]!);
    assert.deepEqual(files.map((file) => file.split("/").at(-1)), ["favicon.ico", "icon.svg", "apple-touch-icon.png"]);
    for (const file of files) assert.ok((await readFile(new URL(file, page))).length > 0);

    // An .ico that names 16x16 or 32x32 scores as high as the .svg in Chrome, and wins by coming first.
    assert.match(links[0]!, /sizes="48x48"/);
    assert.match(links[1]!, /sizes="any"/);
  });
}

test("the icon swaps black and white where the browser is dark", async () => {
  assert.match(await readFile(new URL("assets/icon.svg", root), "utf8"), /@media \(prefers-color-scheme:dark\)/);
});
