import { SHARE, shareSrc } from "@/lib/image-sizes.mjs";
import type { Lang } from "@/lib/locale";

type Text = Record<Lang, string>;

export type Article = {
  slug: string;
  title: Text;
  /** Title for search results and shared links, with the words people search for; max 62 characters. */
  searchTitle: Text;
  /** Search description, max 158 characters. */
  description: Text;
  /** ISO dates. */
  published: string;
  modified: string;
  minutes: number;
  /** A webp; a copy 800 px wide stands beside it, named -800. */
  image: { src: string; width: number; height: number; alt: Text };
  /** Numbers shown on the article's card. */
  facts: { value: number; label: Text }[];
  keywords: string[];
  /** Slug of the project behind it, whose page links here. */
  project?: string;
};

/** Newest first. The body of each article is a component in src/views/articles/, listed in src/views/article.tsx. */
export const articles: Article[] = [
  {
    slug: "bangladesh-developer-jobs-december-2026",
    title: {
      en: "What developer jobs in Bangladesh ask for",
      bn: "বাংলাদেশে ডেভেলপার চাকরিতে কী চায়",
    },
    searchTitle: {
      en: "Developer jobs in Bangladesh 2026: skills and salary",
      bn: "বাংলাদেশে ডেভেলপার চাকরি ২০২৬: স্কিল, অভিজ্ঞতা ও বেতন",
    },
    description: {
      en: "Skills, experience and pay in 164 developer job posts in Bangladesh, from Bdjobs, Job Lagbe and 242 company listings checked in December 2026.",
      bn: "বাংলাদেশের ১৬৪টি ডেভেলপার চাকরির পোস্টে কোন স্কিল, কত অভিজ্ঞতা আর কত বেতন? Bdjobs, Job Lagbe ও ২৪২টি কোম্পানি ঘেঁটে পাওয়া তথ্য, ডিসেম্বর ২০২৬।",
    },
    published: "2026-12-30",
    modified: "2026-12-30",
    minutes: 6,
    image: {
      src: "/articles/bangladesh-developer-jobs-december-2026.webp",
      width: 1600,
      height: 840,
      alt: {
        en: "Share of 164 developer job posts in Bangladesh naming each skill: SQL 54%, Git 50%, JavaScript 38%, React 38%, TypeScript 32%, Node.js 31%",
        bn: "বাংলাদেশের ১৬৪টি ডেভেলপার চাকরির পোস্টের কত ভাগে কোন স্কিল চাওয়া হয়েছে: SQL ৫৪%, Git ৫০%, JavaScript ৩৮%, React ৩৮%, TypeScript ৩২%, Node.js ৩১%",
      },
    },
    facts: [
      { value: 164, label: { en: "developer jobs", bn: "ডেভেলপার চাকরি" } },
      { value: 3, label: { en: "sources", bn: "উৎস" } },
      { value: 242, label: { en: "company listings", bn: "কোম্পানির নাম" } },
    ],
    project: "bdjobs-scraper",
    keywords: [
      "developer jobs in Bangladesh",
      "software engineer jobs Bangladesh",
      "programming languages in demand Bangladesh",
      "junior developer jobs Bangladesh",
      "software engineer salary Bangladesh",
      "bdjobs IT jobs",
    ],
  },
];

/** The article's picture for link previews: a JPEG made by scripts/size-images.mjs. */
export const shareImage = ({ image }: Article, lang: Lang) => ({
  ...SHARE,
  src: shareSrc(image.src),
  type: "image/jpeg",
  alt: image.alt[lang],
});

/** Midnight in Bangladesh on an ISO date, for metadata, where search engines want a time zone. */
export const articleTime = (iso: string) => `${iso}T00:00:00+06:00`;

export const articleDate = (iso: string, lang: Lang) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
