import type { Metadata } from "next";
import { localPath, type Lang } from "./locale";

/** Resolved at build time in next.config.ts (env override, GitHub Pages owner, or Cloudflare default). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sujoykr.pages.dev"
).replace(/\/$/, "");
export const NAME = "Sujoy Karmakar";
export const NAMES: Record<Lang, string> = { en: NAME, bn: "সুজয় কর্মকার" };
export const JOB_TITLE = "Full-stack developer";
export const EMAIL = "thesujoykr@gmail.com";
/** Opens a WhatsApp chat by username, so the phone number stays private. */
export const WHATSAPP = "https://wa.me/sujoykr";
export const PROFILES = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sujoykarmakar" },
  { label: "GitHub", href: "https://github.com/sujoy-kr" },
  { label: "LeetCode", href: "https://leetcode.com/u/sujoykr" },
  { label: "Dribbble", href: "https://dribbble.com/sujoykr" },
  { label: "Behance", href: "https://www.behance.net/sujoykr" },
  { label: "Monkeytype", href: "https://monkeytype.com/profile/sujoy" },
  { label: "Discord", href: "https://discord.com/users/536253628646948865" },
];
export const SAME_AS = PROFILES.map((p) => p.href);
export const PORTRAIT = {
  src: "/images/profile/portrait.webp",
  width: 1600,
  height: 900,
};
/** 1:1 crop, for search thumbnails. */
export const PORTRAIT_SQUARE = "/images/profile/portrait-square.webp";

export const abs = (path: string) => `${SITE_URL}${path}`;
/** Absolute address of a page in `lang`; `path` is the English one. */
export const pageUrl = (path: string, lang: Lang) => abs(localPath(path, lang));

type Img = { src: string; width: number; height: number; alt?: string; type?: string };

/** Trims to a SERP-friendly length at a sentence or word boundary. */
export function trimDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const sentence = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("। "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  if (sentence >= 80) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.\-—]+$/, "")}…`;
}

/** Longest title that search results usually show whole. */
const MAX_TITLE = 62;

/** Title, canonical, language alternates, Open Graph and Twitter metadata for one page. `path` is the English one. */
export function pageMetadata(o: {
  lang: Lang;
  /** The name is added when there is room for it. */
  title: string;
  description: string;
  path: string;
  image?: Img;
  type?: "website" | "article" | "profile";
  keywords?: string[];
  /** ISO times of an article, for its share tags. */
  published?: string;
  modified?: string;
}): Metadata {
  const image: Img = o.image ?? PORTRAIT;
  const description = trimDescription(o.description);
  const name = NAMES[o.lang];
  const named = `${o.title} — ${name}`;
  const title = o.title.includes(name) || named.length > MAX_TITLE ? o.title : named;
  const url = localPath(o.path, o.lang);
  const images = [
    { url: image.src, width: image.width, height: image.height, alt: image.alt ?? named, type: image.type },
  ];
  return {
    title: { absolute: title },
    description,
    keywords: o.keywords,
    alternates: {
      canonical: url,
      languages: { en: o.path, bn: localPath(o.path, "bn"), "x-default": o.path },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: NAME,
      locale: o.lang === "bn" ? "bn_BD" : "en_US",
      alternateLocale: [o.lang === "bn" ? "en_US" : "bn_BD"],
      images,
      ...(o.type === "article"
        ? {
            type: "article",
            publishedTime: o.published,
            modifiedTime: o.modified,
            authors: [pageUrl("/about/", o.lang)],
            tags: o.keywords,
          }
        : { type: o.type ?? "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map(({ url, alt }) => ({ url, alt })),
    },
  };
}


/** The picture search engines should show beside a page about Sujoy (the favicon is separate: src/app/icon.svg). */
export const portraitImage = {
  "@type": "ImageObject",
  url: abs(PORTRAIT_SQUARE),
  contentUrl: abs(PORTRAIT_SQUARE),
  width: 900,
  height: 900,
  caption: NAME,
};

export const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: NAME,
  givenName: "Sujoy",
  familyName: "Karmakar",
  alternateName: ["Sujoy Kr", "sujoy-kr", NAMES.bn],
  jobTitle: JOB_TITLE,
  description:
    "Sujoy Karmakar is a full-stack developer from Bangladesh building websites, web applications, Android apps and backend systems.",
  url: `${SITE_URL}/`,
  image: [abs(PORTRAIT_SQUARE), abs(PORTRAIT.src)],
  email: `mailto:${EMAIL}`,
  address: { "@type": "PostalAddress", addressCountry: "BD" },
  knowsAbout: [
    "Full-stack development",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "NestJS",
    "Android development",
    "Kotlin",
    "PostgreSQL",
    "UI design",
  ],
  nationality: { "@type": "Country", name: "Bangladesh" },
  knowsLanguage: ["en", "bn"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "East West University" },
  sameAs: SAME_AS,
};

const HOME: Record<Lang, string> = { en: "Home", bn: "হোম" };

/** The trail below the home page, which is added here. */
export function breadcrumbs(lang: Lang, trail: { name: string; path: string }[]) {
  const items = [{ name: HOME[lang], path: "/" }, ...trail];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: pageUrl(it.path, lang),
    })),
  };
}
