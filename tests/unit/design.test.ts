import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { AMOUNT_CLASSES, amountClasses } from "../../src/config.ts";
import { formatNumber, parseNumber } from "../../src/dom.ts";
import { positionOf } from "../../src/ui/amount-scale.ts";

const css = await readFile(new URL("../../src/styles/common.css", import.meta.url), "utf8");

/** The colors of nostr-zap-view, which are those of YouTube's Super Chats: from how many sats, top row, comment row, text. */
const COLORS: Array<[number, string, string, string]> = [
  [100, "#1565c0", "#1e88e5", "#fff"],
  [200, "#00b8d4", "#00e5ff", "#000"],
  [500, "#00bfa5", "#1de9b6", "#000"],
  [1000, "#ffb300", "#ffca28", "#000"],
  [2000, "#e65100", "#f57c00", "#fff"],
  [5000, "#c2185b", "#e91e63", "#fff"],
  [10000, "#d00000", "#e62117", "#fff"],
];

function colorsOf(className: string): Record<string, string> {
  const block = css.match(new RegExp(`\\.${className} \\{([^}]*)\\}`))![1]!;
  return Object.fromEntries([...block.matchAll(/--([\w-]+): ([^;]+);/g)].map(([, name, value]) => [name, value]));
}

test("keeps the colors by amount exactly as they were in nostr-zap-view", () => {
  assert.deepEqual(AMOUNT_CLASSES.map(([minimum]) => minimum).reverse(), COLORS.map(([minimum]) => minimum));
  for (const [sats, top, comment, text] of COLORS) {
    const [name] = amountClasses(sats, true);
    assert.equal(amountClasses(sats - 1, true).includes(name!), false, `${sats - 1}`);
    assert.deepEqual(colorsOf(name!), { top, body: comment, "on-top": text, "on-body": text }, `${sats}`);
  }
  assert.deepEqual(amountClasses(99, true), []);
  assert.deepEqual(amountClasses(10_000, false), ["big"]);
});

/** Black would have more contrast on these, but the maintainer finds white easier to read there, as in nostr-zap-view. */
const WHITE_BY_CHOICE = [100, 2000];

test("text can be read on those colors", () => {
  const luminance = (hex: string) => {
    const digits = hex.length === 4 ? [...hex.slice(1)].map((digit) => digit + digit).join("") : hex.slice(1);
    const [r, g, b] = [0, 2, 4]
      .map((start) => parseInt(digits.slice(start, start + 2), 16) / 255)
      .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)) as [number, number, number];
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (one: string, other: string) => {
    const [dark, light] = [luminance(one), luminance(other)].sort((a, b) => a - b) as [number, number];
    return (light + 0.05) / (dark + 0.05);
  };
  for (const [sats] of COLORS) {
    if (WHITE_BY_CHOICE.includes(sats)) continue;
    const [name, big] = amountClasses(sats, true);
    const colors = colorsOf(name!);
    assert.ok(contrast(colors.top!, colors["on-top"]!) >= 4.5, `${sats}: top row`);
    // WCAG asks for less from bold text of 14pt (18.7px) and more, which the comments of large Zaps are.
    assert.ok(contrast(colors.body!, colors["on-body"]!) >= (big ? 3 : 4.5), `${sats}: comment`);
  }
});

test("places amounts between the stops of the scale", () => {
  assert.deepEqual([1, 10, 100, 5000, 10_000, 1_000_000].map(positionOf), [0, 0.5, 1, 6, 7, 7]);
  const between = positionOf(3000);
  assert.ok(between > 5 && between < 6);
});

test("reads whole numbers however they are written, and nothing else", () => {
  assert.equal(parseNumber(formatNumber(1_234_567)), 1_234_567);
  assert.equal(parseNumber("５０００"), 5000);
  assert.equal(parseNumber(" 21 "), 21);
  for (const wrong of ["", "1.5", "-3", "1e3", "0x10", "ten"]) assert.ok(Number.isNaN(parseNumber(wrong)), wrong);
});
