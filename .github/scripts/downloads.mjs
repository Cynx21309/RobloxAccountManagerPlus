// Keeps the total download count for the README badge. GitHub drops a release's count when the release is deleted, and
// only the newest release is kept here, so this remembers the highest count seen for every release file.
// Usage: node downloads.mjs <folder with state.json and badge.json>
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/** state: { before, files: { "<file id>": { name, count } } }. "before" = downloads from before this counter existed. */
export function update(state, releases) {
  const files = { ...state.files };
  for (const release of releases)
    for (const file of release.assets)
      files[file.id] = { name: `${release.tag_name} ${file.name}`, count: Math.max(file.download_count, files[file.id]?.count ?? 0) };
  return { before: state.before ?? 0, files };
}

export const total = state => state.before + Object.values(state.files).reduce((sum, f) => sum + f.count, 0);

async function main(folder) {
  const repo = process.env.GITHUB_REPOSITORY || 'Cynx21309/RobloxAccountManagerPlus';
  const headers = { 'User-Agent': 'downloads-badge', Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const answer = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`, { headers });
  if (!answer.ok) throw new Error(`GitHub said ${answer.status}`); // nothing is written, the old total stays

  const statePath = `${folder}/state.json`;
  const old = existsSync(statePath) ? JSON.parse(readFileSync(statePath, 'utf8')) : { before: 0, files: {} };
  const state = update(old, await answer.json());

  writeFileSync(statePath, JSON.stringify(state, null, 2) + '\n');
  writeFileSync(`${folder}/badge.json`, JSON.stringify({ schemaVersion: 1, label: 'Downloads', message: total(state).toLocaleString('en-US'), color: '2ecc71' }) + '\n');
  console.log(`Total downloads: ${total(state)}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv[2]);
