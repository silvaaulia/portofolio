import { ease } from "./math";

/** How many cards ride the carousel */
export const COUNT = 5;
/** s: how long each card holds in the middle */
export const HOLD = 2.2;
/** s: how long the carousel takes to move one card on */
export const MOVE = 0.9;
/** s: one card's turn, hold + move */
export const PERIOD = HOLD + MOVE;
/** s: the loop, 5 × 3.1 = 15.5 */
export const LOOP = COUNT * PERIOD;

/** s into a card's own time: the three steps its value rolls through while it holds */
export const STEPS = [0.45, 1.0, 1.55];
/** s: how long one roll (old value up and out, new value up and in) takes */
export const ROLL = 0.32;
/** s: how long a gauge takes to glide to its next step */
export const GLIDE = 0.5;
/** s into a card's own time: the white balance and focus counts run from here… */
export const COUNT_FROM = 0.35;
/** …to here */
export const COUNT_TO = 1.9;
/** A card's own time is held between these (s): before and after, its face stands still */
export const TIME_FROM = -1;
export const TIME_TO = HOLD + 0.6;

/** The carousel's position at t (any value: it wraps): k while card k holds, then eased on to k + 1 */
export function offset(t: number) {
  t = ((t % LOOP) + LOOP) % LOOP;
  const k = Math.floor(t / PERIOD),
    f = t - k * PERIOD;
  return k + (f < HOLD ? 0 : ease((f - HOLD) / MOVE));
}

/** Card i's place at carousel position o: 0 in the middle, ±1 the neighbours, from −2.5 to 2.5 */
export function slot(i: number, o: number) {
  let p = (((i - o) % COUNT) + COUNT) % COUNT;
  if (p >= COUNT / 2) p -= COUNT;
  return p;
}

/** Card i's own time at t: 0 as it arrives in the middle, wrapped into −7.75 … 7.75 */
export function cardTime(t: number, i: number) {
  let tl = (((t - i * PERIOD) % LOOP) + LOOP) % LOOP;
  if (tl > LOOP / 2) tl -= LOOP;
  return tl;
}

/** The moment reduced motion shows, and the cover: the shutter settled on 1/1000, the iris curling away at the right */
export const STILL_AT = 2.0;
