import { aperture } from "./aperture";
import type { Card } from "./face";
import { focus } from "./focus";
import { iso } from "./iso";
import { shutter } from "./shutter";
import { whiteBalance } from "./whiteBalance";

/** The carousel's cards in order: card i holds the middle from t = 3.1 × i */
export const CARDS: Card[] = [shutter, aperture, iso, whiteBalance, focus];

export const preloadProjectArt = () => Promise.all(CARDS.map((card) => card.preload())).then(() => undefined);
