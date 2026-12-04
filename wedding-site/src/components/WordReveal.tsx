import { Fragment, type ReactNode } from "react";

type Part = string | { em: string };

/** Splits a heading into words that rise from behind a mask (portfolio .line-mask). */
export function WordReveal({ parts, delayMs = 0 }: { parts: Part[]; delayMs?: number }) {
  let i = 0;
  const words = (text: string, em: boolean): ReactNode[] =>
    text.split(/\s+/).filter(Boolean).map((w) => {
      const idx = i++;
      const inner = (
        <span className="line-mask">
          <span style={{ ["--i" as string]: idx, ["--wd" as string]: `${delayMs}ms` }}>{w}</span>
        </span>
      );
      return <Fragment key={idx}>{em ? <em>{inner}</em> : inner} </Fragment>;
    });
  return <>{parts.flatMap((p) => (typeof p === "string" ? words(p, false) : words(p.em, true)))}</>;
}
