import type { Lang } from "@/lib/locale";
import data from "./contributions.json";

type Text = Record<Lang, string>;
type Contribution = {
  slug: string;
  /** What was done, as the title of the card. */
  title: Text;
  /** The project it was done for. */
  name: string;
  repo: string;
  pr: number;
  language: string;
  overview: Text;
  work: Text;
  /** For fixes that fit on one line. */
  example?: { before: string; after: string };
  /** Where the finished work can be seen, when it has a page of its own. */
  result?: { label: Text; url: Text };
  /** The card GitHub shows when the repository is shared, downloaded by `npm run contributions`. */
  image: { src: string; width: number; height: number };
};

/** Merged pull requests to other people's projects, newest first. */
export const contributions = (data as Contribution[]).map((c) => ({
  ...c,
  repoUrl: `https://github.com/${c.repo}`,
  prUrl: `https://github.com/${c.repo}/pull/${c.pr}`,
}));
