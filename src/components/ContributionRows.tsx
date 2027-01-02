import { Tx } from "@/components/Tx";
import { contributions } from "@/data/contributions";

/** The newest merged pull requests as short rows; the open source page has the details. Needs a `.timeline` parent. */
export function ContributionRows() {
  return contributions.slice(0, 3).map((c) => (
    <div className="timeline-row contribution-row" key={c.slug}>
      <p className="timeline-when">{c.name}</p>
      <div>
        <h3>
          <a href={c.prUrl} target="_blank" rel="noopener noreferrer">
            <Tx en={c.title.en} bn={c.title.bn} />
          </a>
        </h3>
        <p>
          <Tx en={c.overview.en} bn={c.overview.bn} />
        </p>
      </div>
    </div>
  ));
}
