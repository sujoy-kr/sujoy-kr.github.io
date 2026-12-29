import type { Metadata } from "next";
import { ArticleCover } from "@/components/ArticleCover";
import { ArticleMeta } from "@/components/ArticleMeta";
import { DirectionalCard } from "@/components/DirectionalCard";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Headline } from "@/components/Headline";
import { Arrow } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import Link from "@/components/Link";
import { Tx } from "@/components/Tx";
import { articles } from "@/data/articles";
import { bnNum } from "@/data/labels";
import type { Lang } from "@/lib/locale";
import { NAME, SITE_URL, breadcrumbs, pageMetadata, pageUrl } from "@/lib/seo";

export const metadata = (lang: Lang): Metadata => pageMetadata({
  lang,
  title: lang === "bn" ? "লেখালেখি" : "Articles",
  description: lang === "bn" ? "সুজয় কর্মকারের লেখা: বাংলাদেশের ডেভেলপার চাকরি, কোন স্কিলের চাহিদা কত, আর নতুনদের কাজে লাগার মতো তথ্য।" : `Articles by ${NAME} for developers and newcomers, starting with what developer jobs in Bangladesh ask for.`,
  path: "/articles/",
  image: articles[0].image,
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
        {articles.map((a) => (
          <DirectionalCard className="article-card" key={a.slug}>
            <Link href={`/articles/${a.slug}/`} className="card-image" aria-label={a.title[lang]}>
              <ArticleCover article={a} sizes="(min-width: 1180px) 620px, 100vw" />
            </Link>
            <ArticleMeta article={a} className="card-meta" />
            <h2>
              <Link href={`/articles/${a.slug}/`}>
                <Tx en={a.title.en} bn={a.title.bn} />
              </Link>
            </h2>
            <p>
              <Tx en={a.description.en} bn={a.description.bn} />
            </p>
            <ul className="article-facts">
              {a.facts.map((f) => (
                <li key={f.label.en}>
                  <strong>
                    <Tx en={f.value} bn={bnNum(f.value)} />
                  </strong>{" "}
                  <Tx en={f.label.en} bn={f.label.bn} />
                </li>
              ))}
            </ul>
            <span className="article-more" aria-hidden="true">
              <Tx en="Read the article" bn="পুরোটা পড়ুন" />
              <Arrow />
            </span>
          </DirectionalCard>
        ))}
      </div>
    </main>
  );
}
