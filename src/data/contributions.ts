import data from "./contributions.json";

/** Merged pull requests to other people's projects, newest first. `npm run contributions` refreshes the stars. */
export const contributions = data.map((c) => ({
  ...c,
  repoUrl: `https://github.com/${c.repo}`,
  prUrl: `https://github.com/${c.repo}/pull/${c.pr}`,
}));
