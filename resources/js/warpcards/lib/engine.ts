import { CARDS } from "../cards";
import { createFlat } from "./flat";
import { CARD_H, CARD_W, TEXTURE_SCALE, VISIBLE, place } from "./geometry";
import { clamp } from "./math";
import { TIME_FROM, TIME_TO, cardTime, offset, slot } from "./timeline";
import type { View } from "./view";
import { createWarp } from "./warp";

export interface Engine {
  /** Draws moment t (s, any value: it wraps into the 15.5 s loop) */
  draw: (t: number) => void;
  dispose: () => void;
}

/**
 * The carousel on the stage's canvas. Each frame: work out where the carousel is, draw the face of every card near
 * the middle at its own time into its 2D canvas, hand it to the view, then draw the cards from the outside in.
 */
export function createEngine(canvas: HTMLCanvasElement): Engine {
  const faces = CARDS.map(() => {
    const cv = document.createElement("canvas");
    cv.width = CARD_W * TEXTURE_SCALE;
    cv.height = CARD_H * TEXTURE_SCALE;
    return cv;
  });
  const ctx = faces.map((cv) => cv.getContext("2d")!);
  let last = 0;
  const view: View | null = createWarp(canvas, faces, () => draw(last)) ?? createFlat(canvas, faces);

  function draw(t: number) {
    last = t;
    if (!view || !view.begin()) return;
    const o = offset(t);
    const list = CARDS.map((card, i) => ({ card, i, p: slot(i, o) })).filter((e) => Math.abs(e.p) < VISIBLE);
    for (const e of list) {
      const c = ctx[e.i];
      c.setTransform(TEXTURE_SCALE, 0, 0, TEXTURE_SCALE, 0, 0);
      c.fillStyle = e.card.bg;
      c.fillRect(0, 0, CARD_W, CARD_H);
      e.card.draw(c, clamp(cardTime(t, e.i), TIME_FROM, TIME_TO));
      view.upload(e.i);
    }
    // the far cards first, the middle one last
    list.sort((a, b) => Math.abs(b.p) - Math.abs(a.p));
    for (const e of list) {
      const g = place(e.p);
      view.card(e.i, g.x, g.s);
    }
  }

  return { draw, dispose: () => view?.dispose() };
}
