import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Headline } from "@/components/Headline";
import { JsonLd } from "@/components/JsonLd";
import { Tx } from "@/components/Tx";
import { articles } from "@/data/articles";
import type { Lang } from "@/lib/locale";
import { NAME, SITE_URL, breadcrumbs, pageMetadata, pageUrl } from "@/lib/seo";

export const metadata = (lang: Lang): Metadata => pageMetadata({
  lang,
  title: lang === "bn" ? "বাংলাদেশের ডেভেলপার চাকরি নিয়ে লেখা" : "Articles on developer jobs in Bangladesh",
  description: lang === "bn" ? "সুজয় কর্মকারের লেখা: বাংলাদেশের ডেভেলপার চাকরি, কোন স্কিলের চাহিদা কত, আর নতুনদের কাজে লাগার মতো তথ্য।" : `Articles by ${NAME} for developers and newcomers, starting with what developer jobs in Bangladesh ask for.`,
  path: "/articles/",
  image: { ...articles[0].image, alt: articles[0].image.alt[lang] },
  keywords: ["Sujoy Karmakar articles", "developer articles Bangladesh"],
});

export default function Articles({ lang }: { lang: Lang }) {
  return (
    <main id="main" className="wrap page detail">
      <GradientBackdrop />
      <JsonLd
        data={[
          {
            "@type": "CollectionPage",
            name: `Articles by ${NAME}`,
            url: pageUrl("/articles/", lang),
            inLanguage: lang,
            author: { "@id": `${SITE_URL}/#person` },
            isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: articles.map((a, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: pageUrl(`/articles/${a.slug}/`, lang),
                name: a.title[lang],
              })),
            },
          },
          breadcrumbs(lang, [{ name: lang === "bn" ? "লেখা" : "Articles", path: "/articles/" }]),
        ]}
      />
      <header className="page-head">
        <Headline en={[<>Things I <em>found out.</em></>]} bn={[<>ঘেঁটে যা <em>জানলাম</em></>]} />
        <p className="lead">
          <Tx
            en="Notes for other developers and for people just starting out."
            bn="অন্য ডেভেলপার আর যাঁরা সবে শুরু করছেন, তাঁদের জন্য লেখা।"
          />
        </p>
      </header>
      <div className="article-list">
        {articles.map((a, i) => (
          <ArticleCard key={a.slug} article={a} lang={lang} priority={i === 0} />
        ))}
      </div>
    </main>
  );
}
