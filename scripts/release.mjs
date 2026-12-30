// Publishes the version on main to npm, after showing what would be published and asking,
// then tags the published commit on GitHub. Run it with `npm run release`.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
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

// Tags the commit that was published, such as `v1.2.3`, and pushes that tag only.
function tagRelease(version, commit) {
  const tag = `v${version}`;
  const ref = `refs/tags/${tag}`;
  const create = ["tag", "--force", "--annotate", "--message", `anyzap ${version}`, tag, commit];
  const push = ["push", "origin", ref];
  try {
    // For an annotated tag, the line ending in `^{}` has the commit.
    const found = git("ls-remote", "origin", ref, `${ref}^{}`).split("\n").filter(Boolean);
    const tagged = (found.find((line) => line.endsWith("^{}")) ?? found[0])?.split("\t")[0];
    if (tagged === commit) return;
    if (tagged) {
      console.error(`\nnpmには公開しました。ただしGitHubの ${tag} は別のコミット (${tagged}) を指しているので、変えていません。`);
      console.error(`公開したコミットは ${commit} です。`);
      process.exitCode = 1;
      return;
    }
    // --force: `npm run bump:*` may have left this tag on an earlier commit that was never pushed.
    run("git", create);
    run("git", push);
  } catch (error) {
    if (typeof error.status !== "number") throw error;
    console.error(`\nnpmには公開しましたが、タグ ${tag} をGitHubに送れませんでした。次の2つを実行してください。`);
    console.error(`git tag -f -a ${tag} -m "anyzap ${version}" ${commit}`);
    console.error(`git ${push.join(" ")}`);
    process.exitCode = 1;
  }
}

if (!npm) stop("`npm run release` で実行してください。");

try {
  run("git", ["switch", "main"]);
  // A build on another system can leave these changed. What is committed is what counts.
  run("git", ["restore", "assets"]);
  run("git", ["pull", "--ff-only"]);
  if (git("status", "--porcelain", "--untracked-files=no")) stop("コミットしていない変更があります。");
  if (git("rev-list", "--count", "@{upstream}..HEAD") !== "0") stop("pushしていないコミットがあります。");
  const commit = git("rev-parse", "HEAD");
  const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  run(process.execPath, [npm, "ci"]);
  run(process.execPath, [npm, "publish", "--dry-run"]);

  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await terminal.question("\n上の名前、バージョン、ファイル数でnpmに公開しますか？ (y/N) ");
  terminal.close();
  if (answer.trim().toLowerCase() !== "y") stop("公開していません。");

  run(process.execPath, [npm, "publish"]);
  tagRelease(version, commit);
} catch (error) {
  // The command that failed has already said why.
  if (typeof error.status !== "number") throw error;
  stop("上のコマンドが失敗しました。");
}
