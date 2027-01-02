import type { Lang } from "@/lib/locale";
import data from "./contributions.json";

type Text = Record<Lang, string>;
type PullRequest = {
  pr: number;
  /** What was done, in a few words. */
  title: Text;
  work: Text;
  /** For fixes that fit on one line. */
  example?: { before: string; after: string };
  /** Where the finished work can be seen, when it has a page of its own. */
  result?: { label: Text; url: Text };
};
type Project = {
  slug: string;
  name: string;
  repo: string;
  language: string;
  overview: Text;
  /** The card GitHub shows when the repository is shared, downloaded by `npm run contributions`. */
  image: { src: string; width: number; height: number };
  /** Newest first. */
  prs: PullRequest[];
};

/** Other people's projects with merged pull requests, the one with the newest first. */
export const contributions = (data as Project[]).map((c) => ({
  ...c,
  repoUrl: `https://github.com/${c.repo}`,
  prs: c.prs.map((p) => ({ ...p, url: `https://github.com/${c.repo}/pull/${p.pr}` })),
}));
