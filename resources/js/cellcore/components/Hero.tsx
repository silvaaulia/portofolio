import type { CSSProperties } from "react";
import { CONTENT } from "../content";
import { Tools } from "./Tools";

// The hero's type and controls over the WebGL stage. Each block rises in on load, staggered by --d (90 ms apart).
// #expNo (formation number) and #awake (the gauge) are written by the engine.
const d = (n: number) => ({ "--d": n }) as CSSProperties;

export function Hero() {
  const c = CONTENT;
  return (
    <section className="cc-hero">
      <p className="lede rise" style={d(0)}>{c.lede}</p>

      <div className="meta rise" style={d(1)}>
        <p>{c.meta.lab}</p>
        <p>{c.meta.sequence[0]}<span id="expNo">001</span>{c.meta.sequence[1]}</p>
      </div>

      <h1>
        <span className="l1 rise" style={d(2)}>{c.title.line1}</span>
        <span className="l2 rise" style={d(3)}>{c.title.line2}</span>
      </h1>

      <div className="info rise" style={d(4)}>
        <div className="gauge">
          <p>{c.gauge}</p>
          <i />
          <output id="awake" aria-live="off">05%</output>
        </div>
        <div className="copy">
          <p>{c.copy}</p>
          <a className="cta" href={c.cta.href}>
            {c.cta.label}
            <svg viewBox="0 0 9 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M0.351562 2.55172H8.03156V10M8.03156 2.55172L0.351562 10M0.351562 0.5H8.35156" stroke="white" /></svg>
            <span className="rule" />
          </a>
        </div>
      </div>

      <Tools />
    </section>
  );
}
