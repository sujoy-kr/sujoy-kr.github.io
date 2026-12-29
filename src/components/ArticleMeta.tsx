import { articleDate, type Article } from "@/data/articles";
import { bnNum } from "@/data/labels";
import { Tx } from "./Tx";

/** Publication date and reading time. */
export function ArticleMeta({ article, className = "eyebrow" }: { article: Article; className?: string }) {
  return (
    <div className={className}>
      <time dateTime={article.published}>
        <Tx en={articleDate(article.published, "en")} bn={articleDate(article.published, "bn")} />
      </time>
      {" · "}
      <Tx en={`${article.minutes} min read`} bn={`${bnNum(article.minutes)} মিনিটের পড়া`} />
    </div>
  );
}
