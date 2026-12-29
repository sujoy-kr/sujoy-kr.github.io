import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { ArticleCover } from "@/components/ArticleCover";
import { ArticleMeta } from "@/components/ArticleMeta";
import { BackLink } from "@/components/BackLink";
import { JsonLd } from "@/components/JsonLd";
import { Tx } from "@/components/Tx";
import { articles } from "@/data/articles";
import type { Lang } from "@/lib/locale";
import { SITE_URL, abs, breadcrumbs, pageMetadata, pageUrl } from "@/lib/seo";
import DeveloperJobs, { Lead as DeveloperJobsLead } from "./articles/developer-jobs-2026";

const bodies: Record<string, { Lead: ComponentType; Body: ComponentType<{ lang: Lang }> }> = {
  "bangladesh-developer-jobs-december-2026": { Lead: DeveloperJobsLead, Body: DeveloperJobs },
};

export function metadata(lang: Lang, slug: string): Metadata {
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Article not found" };
  return pageMetadata({
    lang,
    title: article.searchTitle[lang],
    description: article.description[lang],
    path: `/articles/${slug}/`,
    type: "article",
    image: { ...article.image, alt: article.image.alt[lang] },
    published: article.published,
    modified: article.modified,
    keywords: article.keywords,
  });
}

export default function ArticlePage({ lang, slug }: { lang: Lang; slug: string }) {
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  const { Lead, Body } = bodies[slug];
  const url = pageUrl(`/articles/${slug}/`, lang);
  return (
    <main id="main" className="wrap page detail">
      <JsonLd
        data={[
          {
            "@type": "Article",
            "@id": `${url}#article`,
            headline: article.title[lang],
            alternativeHeadline: article.searchTitle[lang],
            description: article.description[lang],
            image: abs(article.image.src),
            datePublished: article.published,
            dateModified: article.modified,
            author: { "@id": `${SITE_URL}/#person` },
            publisher: { "@id": `${SITE_URL}/#person` },
            isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntityOfPage: url,
            url,
            inLanguage: lang,
          },
          breadcrumbs(lang, [
            { name: lang === "bn" ? "লেখা" : "Articles", path: "/articles/" },
            { name: article.title[lang], path: `/articles/${slug}/` },
          ]),
        ]}
      />
      <div className="detail-backdrop detail-backdrop-design" aria-hidden="true">
        <ArticleCover article={article} lang={lang} priority className="detail-backdrop-img thumbnail-overlay" sizes="100vw" />
      </div>
      <BackLink />
      <header className="detail-head detail-head-compact">
        <ArticleMeta article={article} />
        <h1>
          <Tx en={article.title.en} bn={article.title.bn} />
        </h1>
        <Lead />
      </header>
      <article className="article">
        <Body lang={lang} />
      </article>
    </main>
  );
}
