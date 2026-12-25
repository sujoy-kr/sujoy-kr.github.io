import type { ReactNode } from "react";
import { Tx } from "./Tx";

const lines = (parts: ReactNode[]) =>
  parts.map((part, i) => (
    // The space keeps the words of two lines apart for search engines and screen readers.
    <span className="line" key={i}>
      {part}{" "}
    </span>
  ));

/** Page heading whose lines rise in one after another, optionally with a small line that names the subject. */
export function Headline({ en, bn, topic }: { en: ReactNode[]; bn: ReactNode[]; topic?: { en: string; bn: string } }) {
  return (
    <h1 className="headline">
      {topic && (
        <span className="headline-topic">
          <Tx en={topic.en} bn={topic.bn} />{" "}
        </span>
      )}
      <Tx en={lines(en)} bn={lines(bn)} />
    </h1>
  );
}
