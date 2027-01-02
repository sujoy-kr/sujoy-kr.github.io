import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

// Runs monthly in .github/workflows/contributions.yml, or by hand (`npm run contributions`) with the GitHub CLI logged in.
// Never part of the build, which must work offline.
// Refreshes the pictures (the card GitHub shows when a repository is shared), checks that every pull request
// on the site is merged, and lists merged ones that are not on the site yet.
const USER = "sujoy-kr";
const list = JSON.parse(readFileSync(new URL("../src/data/contributions.json", import.meta.url), "utf8"));
const api = (path) => JSON.parse(execFileSync("gh", ["api", path], { encoding: "utf8", maxBuffer: 1e8 }));

for (const c of list) {
  for (const { pr } of c.prs) {
    const found = api(`repos/${c.repo}/pulls/${pr}`);
    if (!found.merged || found.user.login !== USER) throw new Error(`${c.repo}#${pr} is not a merged pull request by ${USER}.`);
  }
  // The first part of the address only keeps GitHub from answering with an old copy.
  const card = await fetch(`https://opengraph.githubassets.com/${Date.now()}/${c.repo}`);
  if (!card.ok) throw new Error(`GitHub answered ${card.status} for the picture of ${c.repo}`);
  await sharp(Buffer.from(await card.arrayBuffer()))
    .resize(c.image.width, c.image.height)
    .webp({ quality: 90 })
    .toFile(fileURLToPath(new URL(`../public${c.image.src}`, import.meta.url)));
  console.log(`${c.repo}: picture refreshed`);
}

const query = encodeURIComponent(`author:${USER} is:pr is:merged is:public -user:${USER}`);
const { items } = api(`search/issues?per_page=100&q=${query}`);
const shown = new Set(list.flatMap((c) => c.prs.map((p) => `https://github.com/${c.repo}/pull/${p.pr}`.toLowerCase())));
const missing = items.filter((i) => !shown.has(i.html_url.toLowerCase()));
console.log(missing.length ? "Merged, but not on the site yet:" : "Every merged pull request is on the site.");
for (const i of missing) console.log(`  ${i.title}  ${i.html_url}`);
