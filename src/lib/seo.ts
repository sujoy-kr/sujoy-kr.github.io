import type { Metadata } from "next";

/** Resolved at build time in next.config.ts (env override, GitHub Pages owner, or Cloudflare default). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sujoykr.pages.dev"
).replace(/\/$/, "");
export const NAME = "Sujoy Karmakar";
export const JOB_TITLE = "Full-stack developer";
export const EMAIL = "thesujoykr@gmail.com";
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

type Img = { src: string; width: number; height: number; alt?: string };

/** Trims to a SERP-friendly length at a sentence or word boundary. */
export function trimDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const sentence = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  if (sentence >= 80) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.\-—]+$/, "")}…`;
}

/** Canonical, Open Graph and Twitter metadata for one page. */
export function pageMetadata(o: {
  title: string;
  description: string;
  path: string;
  image?: Img;
  type?: "website" | "article" | "profile";
  keywords?: string[];
}): Metadata {
  const image: Img = o.image ?? PORTRAIT;
  const description = trimDescription(o.description);
  const images = [
    { url: image.src, width: image.width, height: image.height, alt: image.alt ?? `${o.title} — ${NAME}` },
  ];
  return {
    title: o.title,
    description,
    keywords: o.keywords,
    alternates: { canonical: o.path },
    openGraph: {
      title: `${o.title} — ${NAME}`,
      description,
      url: o.path,
      siteName: NAME,
      locale: "en_US",
      alternateLocale: ["bn_BD"],
      type: o.type ?? "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${o.title} — ${NAME}`,
      description,
      images: images.map((i) => i.url),
    },
  };
}


export const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: NAME,
  givenName: "Sujoy",
  familyName: "Karmakar",
  alternateName: ["Sujoy Kr", "sujoy-kr"],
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

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}
