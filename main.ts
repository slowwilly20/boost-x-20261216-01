// Boost make.fun on X, round boost-x-daily-20261216-2000.
// The four quote posts are the entry itself; this program only checks
// that POSTS.json names 1 to 4 X status addresses, all from one handle,
// with no repeated post id. It then copies the file unchanged into the
// output folder, so repeated runs produce identical bytes.
// Node 22, standard library only, no network access.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}

const seenIds = new Set<string>();
let handle: string | null = null;
for (const entry of data.posts) {
  if (typeof entry !== "string") throw new Error("each post address must be a string");
  const match = entry.match(
    /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)(?:[?#].*)?$/,
  );
  if (!match) throw new Error(`not an account-named X status address: ${entry}`);
  if (seenIds.has(match[2])) throw new Error(`duplicate post id: ${match[2]}`);
  seenIds.add(match[2]);
  const account = match[1].toLowerCase();
  if (handle === null) handle = account;
  else if (handle !== account) {
    throw new Error(`posts come from more than one account: ${handle} and ${account}`);
  }
}

if (handle === null) throw new Error("POSTS.json named no account");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);
console.log(`ok: ${data.posts.length} post(s) from @${handle} validated, ids ${[...seenIds].join(", ")}`);
