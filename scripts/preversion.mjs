// Stops `npm version`, which `npm run bump:*` uses, unless raising the version makes sense
// and the answer is `y`. npm runs it before it changes anything.
import { execFileSync } from "node:child_process";
import { createInterface } from "node:readline/promises";

const { npm_execpath: npm, npm_package_name: name, npm_old_version: from, npm_new_version: to } = process.env;
const stop = (message) => {
  console.error(`\n中止しました: ${message}`);
  process.exit(1);
};

let published;
try {
  published = JSON.parse(execFileSync(process.execPath, [npm, "view", name, "versions", "--json"], { encoding: "utf8" }));
} catch {
  stop("npmで公開済みのVersionを確認できませんでした。");
}
// A version that nobody has had can still take more changes.
if (![published].flat().includes(from)) stop(`${from} はまだnpmに公開していないので、Versionを上げる必要はありません。`);

const terminal = createInterface({ input: process.stdin, output: process.stdout });
const answer = await terminal.question(`\nVersionを ${from} → ${to} に上げて、コミットとタグを作りますか？ (y/N) `);
terminal.close();
if (answer.trim().toLowerCase() !== "y") stop("何も変更していません。");
