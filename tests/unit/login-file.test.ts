import assert from "node:assert/strict";
import { test } from "node:test";
import { loginFile } from "../../src/login-file.ts";

test("finds the library of the login next to the script, and on a CDN in its own version", () => {
  const cdn = "https://cdn.jsdelivr.net/npm/anyzap@1.1.0/dist/login.js";
  for (const [script, expected] of [
    ["https://cdn.jsdelivr.net/npm/anyzap@1", cdn],
    ["https://cdn.jsdelivr.net/npm/anyzap", cdn],
    ["https://cdn.jsdelivr.net/npm/anyzap@1/dist/anyzap.js", cdn],
    ["https://cdn.jsdelivr.net/combine/npm/anyzap@1,npm/other", cdn],
    ["https://fastly.jsdelivr.net/npm/anyzap@1", cdn.replace("cdn", "fastly")],
    ["https://unpkg.com/anyzap@1", "https://unpkg.com/anyzap@1.1.0/dist/login.js"],
    ["https://example.com/js/anyzap.js?v=2", "https://example.com/js/login.js"],
    ["https://jsdelivr.net.example.com/anyzap.js", "https://jsdelivr.net.example.com/login.js"],
    // A script inside the page, or one of type "module"
    ["", cdn],
    [undefined, cdn],
  ] as const) {
    assert.equal(loginFile(script, "1.1.0"), expected);
  }
});
