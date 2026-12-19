// Download counter for the README badge. GitHub only counts downloads of releases that still exist, and each new
// RAM+ release deletes the older ones, so this remembers the highest count it has seen for every release file
// (state.json) and writes the total for the badge (badge.json). Both live on the "stats" branch.
// Run from the "stats" branch checkout: node downloads.mjs <state.json> <badge.json>
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const [statePath, badgePath] = process.argv.slice(2);
const repo = process.env.REPO, token = process.env.GH_TOKEN;
const state = existsSync(statePath) ? JSON.parse(readFileSync(statePath, "utf8")) : { before: 120, files: {} };
state.files ??= {};

const releases = [];
for (let page = 1; ; page++) {
  const r = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}`,
    { headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), Accept: "application/vnd.github+json", "User-Agent": "ram-plus-download-counter" } });
  if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
  const list = await r.json();
  releases.push(...list);
  if (list.length < 100) break;
}

for (const rel of releases)
  for (const a of rel.assets || []) {
    const old = state.files[a.id]?.count ?? 0;
    state.files[a.id] = { tag: rel.tag_name, name: a.name, count: Math.max(old, a.download_count) };
  }

const total = (state.before || 0) + Object.values(state.files).reduce((n, f) => n + f.count, 0);
state.total = total;
writeFileSync(statePath, JSON.stringify(state, null, 2) + "\n");
writeFileSync(badgePath, JSON.stringify({ schemaVersion: 1, label: "Downloads", message: total.toLocaleString("en-US"), color: "2ecc71", namedLogo: "github" }) + "\n");
console.log(`Total downloads: ${total} (${Object.keys(state.files).length} files counted, ${state.before} from before)`);
