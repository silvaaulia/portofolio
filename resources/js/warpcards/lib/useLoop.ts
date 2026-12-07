import { useEffect, type RefObject } from "react";
import { createEngine } from "./engine";
import { preloadProjectArt } from "../cards";
import { LOOP, STILL_AT } from "./timeline";
import { fontsIn } from "./fonts";

declare global {
  interface Window {
    /** Draws any moment: __render(t), t in seconds (it wraps into the loop). Set once the fonts are in. */
    __render?: (t: number) => void;
    /** The loop's length in seconds (15.5). Set with __render. */
    __LOOP?: number;
    /** Set (to 1) before the page loads, or at any time, to stop the built-in playback, e.g. for recording */
    __MANUAL?: unknown;
    /** Resolves once the fonts are in and __render is set */
    __ready?: Promise<void>;
  }
}

/**
 * Once the fonts are in, starts the engine on the canvas and plays the 15.5 s loop from t = 0; Space or R starts
 * it again. With reduced motion it shows one still. While window.__MANUAL is set (or with `?rec` in the URL, which
 * sets it) the loop draws nothing: the page shows t = 0 and window.__render(t) draws frames by hand.
 */
export function useLoop(canvas: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    if (new URLSearchParams(location.search).has("rec")) window.__MANUAL = 1;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    // what the loop keeps between frames: the engine, the pending frame, the loop's start, whether it was torn down
    const loop = {
      engine: null as ReturnType<typeof createEngine> | null,
      raf: 0,
      t0: null as number | null,
      cancelled: false,
    };

    const start = () => {
      cancelAnimationFrame(loop.raf);
      const engine = loop.engine;
      if (!engine) return;
      if (reduce.matches) {
        if (!window.__MANUAL) engine.draw(STILL_AT);
        return;
      }
      loop.t0 = null;
      const frame = (now: number) => {
        loop.raf = requestAnimationFrame(frame);
        if (window.__MANUAL) return;
        if (loop.t0 === null) loop.t0 = now;
        engine.draw((now - loop.t0) / 1000);
      };
      loop.raf = requestAnimationFrame(frame);
    };
    const restart = (e: KeyboardEvent) => {
      if (e.code !== "Space" && e.code !== "KeyR") return;
      loop.t0 = null;
      e.preventDefault();
    };

    window.__ready = Promise.all([fontsIn(), preloadProjectArt()]).then(() => {
      if (loop.cancelled || !canvas.current) return;
      const engine = createEngine(canvas.current);
      loop.engine = engine;
      engine.draw(reduce.matches && !window.__MANUAL ? STILL_AT : 0);
      window.__render = engine.draw;
      window.__LOOP = LOOP;
      start();
    });
    reduce.addEventListener("change", start);
    addEventListener("keydown", restart);

    return () => {
      loop.cancelled = true;
      cancelAnimationFrame(loop.raf);
      reduce.removeEventListener("change", start);
      removeEventListener("keydown", restart);
      loop.engine?.dispose();
    };
  }, [canvas]);
}
