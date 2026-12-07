import { useEffect, useRef } from "react";
import { Hero } from "./components/Hero";
import { startHero } from "./engine/hero";

export default function CellCoreHero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => (canvas.current ? startHero(canvas.current) : undefined), []);
  return (
    <>
      <canvas id="stage" ref={canvas} aria-hidden="true" />
      <Hero />
    </>
  );
}
