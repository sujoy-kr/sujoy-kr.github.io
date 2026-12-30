import { articleDate, type Article } from "@/data/articles";
import { bnNum } from "@/data/labels";
import { NAMES } from "@/lib/seo";
import Link from "./Link";
import { Tx } from "./Tx";

/** Publication date and reading time, after the author's name with `byline`. */
export function ArticleMeta({ article, className = "eyebrow", byline }: { article: Article; className?: string; byline?: boolean }) {
  return (
    <div className={className}>
      {byline && (
        <>
          <Link href="/about/" rel="author" className="byline">
            <Tx en={NAMES.en} bn={NAMES.bn} />
          </Link>
          {" · "}
        </>
      )}
      <time dateTime={article.published}>
        <Tx en={articleDate(article.published, "en")} bn={articleDate(article.published, "bn")} />
      </time>
      {" · "}
      <Tx en={`${article.minutes} min read`} bn={`${bnNum(article.minutes)} মিনিটের পড়া`} />
    </div>
  );
}
