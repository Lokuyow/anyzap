// Publishes the version on main to npm, after showing what would be published and asking.
// Run it with `npm run release`.
import { execFileSync } from "node:child_process";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
// The npm that runs this script. On Windows, `npm` itself can't be started without a shell.
const npm = process.env.npm_execpath;

const run = (command, args) => execFileSync(command, args, { cwd: root, stdio: "inherit" });
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
const stop = (message) => {
  console.error(`\n中止しました: ${message}`);
  process.exit(1);
};

if (!npm) stop("`npm run release` で実行してください。");

try {
  run("git", ["switch", "main"]);
  // A build on another system can leave these changed. What is committed is what counts.
  run("git", ["restore", "assets"]);
  run("git", ["pull", "--ff-only"]);
  if (git("status", "--porcelain", "--untracked-files=no")) stop("コミットしていない変更があります。");
  if (git("rev-list", "--count", "@{upstream}..HEAD") !== "0") stop("pushしていないコミットがあります。");
  run(process.execPath, [npm, "ci"]);
  run(process.execPath, [npm, "publish", "--dry-run"]);

  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await terminal.question("\n上の名前、バージョン、ファイル数でnpmに公開しますか？ (y/N) ");
  terminal.close();
  if (answer.trim().toLowerCase() !== "y") stop("公開していません。");

  run(process.execPath, [npm, "publish"]);
} catch (error) {
  // The command that failed has already said why.
  if (typeof error.status !== "number") throw error;
  stop("上のコマンドが失敗しました。");
}
