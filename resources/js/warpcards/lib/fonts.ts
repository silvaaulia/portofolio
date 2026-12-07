/** Every face the cards draw with: the canvas can't wait for a font, so the loop does */
const FACES = ["400 20px Geist", "500 20px Geist", "600 20px Geist", '500 20px "JetBrains Mono"'];
const WAIT_AT_MOST = 3000; // ms: a slow or blocked font server doesn't hold the piece back for longer

/** Resolves once the faces are in, or after 3 s, or at once if they fail to load */
export function fontsIn(): Promise<void> {
  return Promise.race([
    Promise.all(FACES.map((face) => document.fonts.load(face))),
    new Promise((done) => setTimeout(done, WAIT_AT_MOST)),
  ]).then(
    () => undefined,
    () => undefined,
  );
}
