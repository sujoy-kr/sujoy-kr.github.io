import { ArticleCover } from "@/components/ArticleCover";
import { ArticleMeta } from "@/components/ArticleMeta";
import { DirectionalCard } from "@/components/DirectionalCard";
import { Arrow } from "@/components/Icons";
import Link from "@/components/Link";
import { Tx } from "@/components/Tx";
import type { Article } from "@/data/articles";
import { bnNum } from "@/data/labels";
import type { Lang } from "@/lib/locale";

/** A wide card that opens an article. `priority` when it is near the top of the page. */
export function ArticleCard({
  article: a,
  lang,
  heading: Heading = "h2",
  priority,
}: {
  article: Article;
  lang: Lang;
  heading?: "h2" | "h3";
  priority?: boolean;
}) {
  return (
    <DirectionalCard className="article-card">
      <Link href={`/articles/${a.slug}/`} className="card-image" aria-label={a.title[lang]}>
        <ArticleCover article={a} lang={lang} priority={priority} sizes="(min-width: 1180px) 620px, 100vw" />
      </Link>
      <ArticleMeta article={a} className="card-meta" />
      <Heading>
        <Link href={`/articles/${a.slug}/`}>
          <Tx en={a.title.en} bn={a.title.bn} />
        </Link>
      </Heading>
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
      {/* The title is the same link, so keyboards and screen readers skip this one. */}
      <Link href={`/articles/${a.slug}/`} className="button primary article-more" aria-hidden="true" tabIndex={-1}>
        <Tx en="Read the article" bn="পুরোটা পড়ুন" />
        <Arrow />
      </Link>
    </DirectionalCard>
  );
}
