import { useLayoutEffect, useRef } from "react";
import { description } from "../content";
import { BUFFER, fit } from "../lib/geometry";
import { useLoop } from "../lib/useLoop";
import styles from "./WarpCards.module.css";

/**
 * The piece: a 1080 × 1080 stage, centred and scaled to the window's shorter side, holding one WebGL canvas with a
 * 2160 × 2160 drawing buffer. Everything on it is drawn by the engine (src/lib/engine.ts).
 */
export function WarpCards() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const resize = () => stage.current?.style.setProperty("--s", String(fit()));
    resize();
    addEventListener("resize", resize);
    return () => removeEventListener("resize", resize);
  }, []);

  useLoop(canvas);

  return (
    <div className={styles.viewport}>
      <div ref={stage} className={styles.stage} role="img" aria-label={description}>
        <canvas ref={canvas} className={styles.canvas} width={BUFFER} height={BUFFER} />
      </div>
    </div>
  );
}
