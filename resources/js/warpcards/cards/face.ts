import { CARD_H, CARD_W } from "../lib/geometry";
import { rgba } from "../lib/palette";
import { STEPS } from "../lib/timeline";
import { eo } from "../lib/math";

export type Ctx = CanvasRenderingContext2D;
export interface ProjectCardData {
  bg: string; fg: string; label: string; chip: string; image: string; title: string; description: string; tech: string;
  steps: string[]; fit?: "cover" | "contain";
}
export interface Card { bg: string; fg: string; draw: (c: Ctx, tl: number) => void; preload: () => Promise<void>; }

const FONT = {
  label: '500 18px Geist', chip: '500 12px "JetBrains Mono"', title: '600 30px Geist',
  description: '400 13px Geist', meta: '500 10px "JetBrains Mono"',
};
const imageCache = new Map<string, HTMLImageElement>();
function imageFor(src: string) {
  let image = imageCache.get(src);
  if (!image) { image = new Image(); image.src = src; imageCache.set(src, image); }
  return image;
}
export function preloadProjectArt() {
  return Promise.all([...imageCache.values()].map((image) => image.decode().catch(() => undefined)));
}
function drawHeader(c: Ctx, fg: string, label: string, chip: string) {
  c.fillStyle = rgba(fg, .72); c.font = FONT.label; c.letterSpacing = "0px"; c.textBaseline = "alphabetic"; c.textAlign = "left";
  c.fillText(label, 24, 48);
  c.font = FONT.chip; c.letterSpacing = "1px";
  const w = Math.round(c.measureText(chip).width) + 24;
  c.strokeStyle = rgba(fg, .26); c.lineWidth = 1; c.beginPath(); c.roundRect(CARD_W - 24 - w + .5, 25.5, w - 1, 27, 14); c.stroke();
  c.fillStyle = rgba(fg, .9); c.textAlign = "center"; c.fillText(chip, CARD_W - 24 - w / 2 + .5, 43); c.textAlign = "left"; c.letterSpacing = "0px";
}
function drawArtwork(c: Ctx, data: ProjectCardData) {
  const x=20,y=68,w=CARD_W-40,h=218,image=imageFor(data.image);
  c.save(); c.beginPath(); c.roundRect(x,y,w,h,14); c.clip(); c.fillStyle=rgba(data.fg,.08); c.fillRect(x,y,w,h);
  if(image.complete && image.naturalWidth>0){
    const scale=data.fit==="contain"?Math.min(w/image.naturalWidth,h/image.naturalHeight):Math.max(w/image.naturalWidth,h/image.naturalHeight);
    const dw=image.naturalWidth*scale,dh=image.naturalHeight*scale;
    c.drawImage(image,x+(w-dw)/2,y+(h-dh)/2,dw,dh);
  } else {
    const grad=c.createLinearGradient(x,y,x+w,y+h);grad.addColorStop(0,rgba(data.fg,.2));grad.addColorStop(1,rgba(data.fg,.03));c.fillStyle=grad;c.fillRect(x,y,w,h);
  }
  c.restore();
}
function drawProject(c: Ctx, tl: number, data: ProjectCardData) {
  drawHeader(c,data.fg,data.label,data.chip); drawArtwork(c,data);
  c.fillStyle=data.fg;c.font=FONT.title;c.letterSpacing="-1px";c.textAlign="left";
  const lines=data.title.split("\n");lines.forEach((line,index)=>c.fillText(line,24,326+index*32));
  c.letterSpacing="0px";c.font=FONT.description;c.fillStyle=rgba(data.fg,.72);c.fillText(data.description,24,lines.length>1?385:365);
  c.font=FONT.meta;c.fillStyle=rgba(data.fg,.55);c.fillText(data.tech.toUpperCase(),24,420);
  const progress=STEPS.reduce((sum,step)=>sum+eo((tl-step)/.5),0), active=Math.min(3,Math.floor(progress+.001));
  const barY=CARD_H-32, gap=8, barW=(CARD_W-48-gap*3)/4;
  for(let i=0;i<4;i++){
    c.fillStyle=rgba(data.fg,.13);c.beginPath();c.roundRect(24+i*(barW+gap),barY,barW,3,2);c.fill();
    if(i<active){c.fillStyle="#FF4A3D";c.beginPath();c.roundRect(24+i*(barW+gap),barY,barW,3,2);c.fill();}
  }
  c.font=FONT.meta;c.fillStyle=rgba(data.fg,.42);c.fillText(data.steps[active]??data.steps[3],24,CARD_H-12);
  c.textAlign="right";c.fillText(`0${active+1} / 04`,CARD_W-24,CARD_H-12);c.textAlign="left";
}
export function projectCard(data: ProjectCardData): Card {
  const image=imageFor(data.image);
  return {bg:data.bg,fg:data.fg,preload:()=>image.decode().catch(()=>undefined),draw:(c,tl)=>drawProject(c,tl,data)};
}
