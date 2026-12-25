import type { ReactNode } from "react";
import { Tx } from "./Tx";

const lines = (parts: ReactNode[]) =>
  parts.map((part, i) => (
    // The space keeps the words of two lines apart for search engines and screen readers.
    <span className="line" key={i}>
      {part}{" "}
    </span>
  ));

/** Page heading whose lines rise in one after another. */
export function Headline({ en, bn }: { en: ReactNode[]; bn: ReactNode[] }) {
  return (
    <h1 className="headline">
      <Tx en={lines(en)} bn={lines(bn)} />
    </h1>
  );
}
