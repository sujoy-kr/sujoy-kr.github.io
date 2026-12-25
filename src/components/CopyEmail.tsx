"use client";
import { useEffect, useState } from "react";
import { EMAIL } from "@/lib/seo";
import { Tx } from "./Tx";

/** Copies the email address, for visitors whose browser has no mail app behind `mailto:` links. */
export function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const id = setTimeout(() => setState("idle"), 2600);
    return () => clearTimeout(id);
  }, [state]);
  return (
    <>
      <button
        type="button"
        className="button"
        onClick={() => {
          // `clipboard` is missing outside secure contexts.
          Promise.resolve()
            .then(() => navigator.clipboard.writeText(EMAIL))
            .then(() => setState("copied"), () => setState("failed"));
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={state === "copied" ? "m5 13 4 4L19 7" : "M9 9h11v11H9zM5 15H4V4h11v1"} />
        </svg>
        {state === "copied" ? (
          <Tx en="Copied" bn="কপি হয়েছে" />
        ) : state === "failed" ? (
          <Tx en="Couldn’t copy" bn="কপি করা গেল না" />
        ) : (
          <Tx en="Copy email" bn="ইমেইল কপি করুন" />
        )}
      </button>
      <span className="sr-only" role="status">
        {state === "copied" && <Tx en="Email address copied" bn="ইমেইল ঠিকানা কপি হয়েছে" />}
        {state === "failed" && <Tx en="Couldn’t copy the email address" bn="ইমেইল ঠিকানা কপি করা যায়নি" />}
      </span>
    </>
  );
}
