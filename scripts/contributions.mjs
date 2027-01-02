import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

// Run by hand (`npm run contributions`) with the GitHub CLI logged in, never by the build, which must work offline.
// Refreshes the star counts in contributions.json, checks that every pull request on the site is merged,
// and lists merged ones that are not on the site yet.
const USER = "sujoy-kr";
const file = new URL("../src/data/contributions.json", import.meta.url);
const text = readFileSync(file, "utf8");
const list = JSON.parse(text);
const api = (path) => JSON.parse(execFileSync("gh", ["api", path], { encoding: "utf8", maxBuffer: 1e8 }));

let updated = text;
for (const c of list) {
  const pr = api(`repos/${c.repo}/pulls/${c.pr}`);
  if (!pr.merged || pr.user.login !== USER) throw new Error(`${c.repo}#${c.pr} is not a merged pull request by ${USER}.`);
  const stars = pr.base.repo.stargazers_count;
  // Only the number changes, so the file keeps its formatting.
  const start = updated.indexOf(`"slug": "${c.slug}"`);
  updated = updated.slice(0, start) + updated.slice(start).replace(/"stars": \d+/, `"stars": ${stars}`);
  console.log(`${c.repo}: ${c.stars} → ${stars} stars`);
}
if (updated !== text) writeFileSync(file, updated);

const query = encodeURIComponent(`author:${USER} is:pr is:merged is:public -user:${USER}`);
const { items } = api(`search/issues?per_page=100&q=${query}`);
const shown = new Set(list.map((c) => `https://github.com/${c.repo}/pull/${c.pr}`.toLowerCase()));
const missing = items.filter((i) => !shown.has(i.html_url.toLowerCase()));
console.log(missing.length ? "Merged, but not on the site yet:" : "Every merged pull request is on the site.");
for (const i of missing) console.log(`  ${i.title}  ${i.html_url}`);
