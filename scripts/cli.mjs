import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { parseArgs } from "node:util";
import { generateSnapshot } from "../src/snapshot-generator.ts";

const HELP = `Usage:
  anyzap snapshot --target <id|url> [options]

Options:
  -t, --target <id|url>   npub, nprofile, note, nevent, naddr, https:// or wss:// URL
      --to <npub>         Recipient npub (required for web pages)
      --relays <urls>     Comma-separated relay URLs
  -o, --out <path>        Write JSON to this file (default: stdout)
      --limit <n>         Number of receipts to include, 1-100 (default: 20)
      --timeout <ms>      Per-relay timeout in milliseconds (default: 8000)
  -h, --help              Show this help
  -v, --version           Show version
`;

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      target: { type: "string", short: "t" },
      to: { type: "string" },
      relays: { type: "string" },
      out: { type: "string", short: "o" },
      limit: { type: "string" },
      timeout: { type: "string" },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
    },
  });

  if (values.version) {
    process.stdout.write(`${VERSION}\n`);
    return;
  }
  if (values.help || positionals.length === 0) {
    process.stdout.write(HELP);
    if (!values.help) process.exitCode = 1;
    return;
  }

  const [command] = positionals;
  if (command !== "snapshot") {
    throw new Error(`Unknown command: ${command}\n\n${HELP}`);
  }
  if (!values.target) {
    throw new Error(`Missing --target\n\n${HELP}`);
  }

  const limit = parseOptionalInt(values.limit, "--limit");
  const timeoutMs = parseOptionalInt(values.timeout, "--timeout");
  const relays = values.relays
    ?.split(",")
    .map((relay) => relay.trim())
    .filter(Boolean);

  const snapshot = await generateSnapshot({
    target: values.target,
    to: values.to,
    relays,
    limit,
    timeoutMs,
  });

  const json = `${JSON.stringify(snapshot, null, 2)}\n`;
  if (values.out) {
    await mkdir(dirname(values.out), { recursive: true });
    await writeFile(values.out, json, "utf8");
  } else {
    process.stdout.write(json);
  }
}

function parseOptionalInt(value, flag) {
  if (value === undefined) return undefined;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`${flag} must be a positive integer`);
  }
  return parsed;
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`anyzap: ${message}\n`);
  process.exitCode = 1;
});
