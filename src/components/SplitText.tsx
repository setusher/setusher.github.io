"use client";

import { Fragment } from "react";
import type { CSSProperties } from "react";
import { useInView } from "@/lib/useInView";

type Props = {
  text: string;
  mode?: "rise" | "ripple";
  trigger?: "view" | "none";
  srOnly?: boolean;
  className?: string;
  wordClassName?: string;
  letterClassName?: string;
  baseDelay?: number;
  stagger?: number;
};

/** Splits text into masked letters for rise/ripple motion; screen readers get the whole string. */
export function SplitText({
  text,
  mode = "rise",
  trigger = "view",
  srOnly = true,
  className = "",
  wordClassName = "inline-block",
  letterClassName = "",
  baseDelay = 0,
  stagger = 25,
}: Props) {
  const { ref, inView } = useInView<HTMLSpanElement>({ once: true, threshold: 0.2 });
  const words = text.split(" ");
  const isRise = mode === "rise";
  let letterIndex = 0;

  return (
    <span
      ref={trigger === "view" ? ref : undefined}
      className={`${className} ${trigger === "view" && inView ? "is-visible" : ""}`.trim()}
    >
      {srOnly ? <span className="sr-only">{text}</span> : null}
      <span aria-hidden={srOnly ? "true" : undefined} className={isRise ? "block" : undefined}>
        {words.map((word, wi) => (
          <Fragment key={`${word}-${wi}`}>
            {wi > 0 ? " " : null}
            <span className={isRise ? `rise-word ${wordClassName}`.trim() : undefined}>
              {Array.from(word).map((ch, ci) => {
                const i = letterIndex++;
                const letterCls = isRise
                  ? `rise-letter ${letterClassName}`.trim()
                  : letterClassName || "ripple-letter";
                return (
                  <span
                    key={ci}
                    className={letterCls}
                    style={{ "--i": i, "--delay": `${baseDelay + i * stagger}ms` } as CSSProperties}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}
