import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";

type Project = {
  id: string; title: string; category: string; year: string;
  score: string; image: string; color: string; spine: string; tools: string; note: string; link?: string;
  gallery?: string[];
};

const projects: Project[] = [
  { id:"fitness", title:"Fitness Analysis Expert System", category:"Systems", year:"2025", score:"Laravel · MySQL", image:"/images/fitness-project.png", color:"#30213e", spine:"#21152d", tools:"UI/UX · Laravel · MySQL · Naive Bayes", note:"Classifies gym members’ fitness levels from physical indicators using a Naive Bayes model." },
  { id:"kpi", title:"KPI Management System", category:"Systems", year:"2025", score:"System design", image:"/images/kpi-project.png", color:"#352344", spine:"#251732", tools:"System design · Dashboard · Figma", note:"A workspace for task management, performance tracking, and operational reporting." },
  { id:"lorong", title:"Lorong Temu", category:"Web", year:"2025", score:"Digital experience", image:"/images/lorong_temu.png", color:"#42233c", spine:"#29182c", tools:"Product design · Figma · Responsive web", note:"A restaurant menu experience with clear categories, pricing, and a friendly ordering flow.", link:"https://silvaaulia.github.io/lorongtemu.com/" },
  { id:"devtools", title:"DevTools", category:"Web", year:"2025", score:"24 web utilities", image:"/images/devtools-preview.png", color:"#292445", spine:"#1b1833", tools:"HTML · CSS · JavaScript", note:"24 browser-based utilities for formatting, converting, encoding, validation, and everyday development tasks.", link:"https://devtools-production-a3a9.up.railway.app/" },
  { id:"warehouse", title:"Warehouse Operations App", category:"Product", year:"2025", score:"Mobile UX", image:"/images/warehouse-ui-flow.jpg", color:"#30263f", spine:"#20192e", tools:"Mobile UX · Wireframes · Prototype", note:"A mobile workflow for batch summaries, item picking, barcode scanning, and verification outcomes." },
  { id:"admissions", title:"Faculty Admissions Campaign", category:"Design", year:"2025–26", score:"Content · Design", image:"/images/zona-ft-pmb-square-01.webp", gallery:["/images/zona-ft-pmb-square-01.webp","/images/zona-ft-pmb-square-02.webp","/images/zona-ft-pmb-square-03.webp","/images/zona-ft-pmb-square-04.webp","/images/zona-ft-pmb-square-05.webp"], color:"#3b2040", spine:"#25142f", tools:"Graphic design · Instagram", note:"Campaign visuals and information for Suryakancana University’s Faculty of Engineering.", link:"https://www.instagram.com/zonaftunsur/p/DRtcbCqgawm/" },
];
const categories = ["All", "Systems", "Web", "Product", "Design"];
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

export function FolioRoom() {
  const stage = useRef<HTMLElement>(null);
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  const [phase, setPhase] = useState(0);
  const phaseRef = useRef(0);
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const [grid, setGrid] = useState(false);
  const [slide, setSlide] = useState(0);
  const [toast, setToast] = useState("");
  const [drag, setDrag] = useState<{ id:string; x:number; y:number } | null>(null);
  const [tilt, setTilt] = useState({ x:0, y:0 });
  const dragStart = useRef<{ id:string; px:number; py:number; x:number; y:number; moved:boolean } | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const resize = () => setSize({ w: window.innerWidth, h: stage.current?.clientHeight || window.innerHeight });
    resize(); window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  useEffect(() => {
    let raf = 0; let previous = 0;
    const tick = (time:number) => {
      if (time - previous > 32) {
        previous = time;
        if (!dragStart.current && !selected && !grid) {
          phaseRef.current += .00075;
          setPhase(phaseRef.current);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [selected, grid]);
  useEffect(() => {
    const key = (event:KeyboardEvent) => {
      if (event.key === "Escape") { setSelected(null); }
      if (selected && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
        const index = projects.findIndex(project => project.id === selected.id);
        setSelected(projects[(index + (event.key === "ArrowRight" ? 1 : projects.length - 1)) % projects.length]);
      }
    };
    window.addEventListener("keydown", key); return () => window.removeEventListener("keydown", key);
  }, [selected]);
  useEffect(() => { setSlide(0); }, [selected?.id]);
  useEffect(() => {
    if (!selected?.gallery?.length) return;
    const timer = window.setInterval(() => setSlide(current => (current + 1) % selected.gallery!.length), 4200);
    return () => window.clearInterval(timer);
  }, [selected?.id]);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const visible = useMemo(() => projects.filter(project => category === "All" || project.category === category), [category]);
  const notify = (message:string) => { setToast(message); window.clearTimeout(toastTimer.current); toastTimer.current = window.setTimeout(() => setToast(""), 2100); };
  const stagePointerMove = (event:PointerEvent<HTMLElement>) => {
    if (dragStart.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({ x:clamp((event.clientX-rect.left)/rect.width-.5,-.5,.5), y:clamp((event.clientY-rect.top)/rect.height-.5,-.5,.5) });
  };
  const startBookDrag = (event:PointerEvent<HTMLElement>, project:Project, x:number, y:number) => {
    if (selected) return;
    event.preventDefault(); event.stopPropagation(); event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = { id:project.id, px:event.clientX, py:event.clientY, x, y, moved:false };
  };
  const moveBook = (event:PointerEvent<HTMLElement>) => {
    const start = dragStart.current; if (!start) return;
    const dx=event.clientX-start.px, dy=event.clientY-start.py;
    if (Math.abs(dx)+Math.abs(dy)>5) start.moved=true;
    if (start.moved) setDrag({ id:start.id, x:start.x+dx, y:start.y+dy });
  };
  const endBookDrag = () => {
    const start=dragStart.current; if (!start) return;
    if (!start.moved) setSelected(projects.find(project => project.id===start.id) || null);
    else { phaseRef.current += (start.x - (drag?.x ?? start.x)) * .002; setPhase(phaseRef.current); }
    dragStart.current=null; setDrag(null);
  };
  const shuffle = () => { phaseRef.current += Math.PI * (1.3 + Math.random()); setPhase(phaseRef.current); notify("Books shuffled"); };

  const positions = visible.map((project,index) => {
    if (grid) {
      const columns = size.w < 760 ? 3 : 3, count=visible.length;
      const gapX=Math.min(210,size.w*.25), gapY=Math.min(205,size.h*.25);
      const rows=Math.ceil(count/columns), col=index%columns, row=Math.floor(index/columns);
      return { project, x:size.w/2+(col-(Math.min(count,columns)-1)/2)*gapX, y:size.h*.58+(row-(rows-1)/2)*gapY, scale:size.w<760?.7:.76, angle:0, depth:20+index };
    }
    const angle=phase + index*Math.PI*2/Math.max(visible.length,1) - Math.PI/2;
    const rx=Math.min(size.w*.42,620), ry=Math.min(size.h*.34,290);
    return { project, x:size.w/2+Math.cos(angle)*rx, y:size.h*.52-90+Math.sin(angle)*ry, scale:.78+(.22*(Math.sin(angle)+1)/2), angle:Math.sin(angle)*8, depth:Math.round(10+(Math.sin(angle)+1)*20) };
  });

  return <section className={`folio-room${selected ? " is-focused" : ""}${grid ? " is-grid" : ""}`} ref={stage} onPointerMove={stagePointerMove} onPointerUp={endBookDrag} onPointerLeave={()=>setTilt({x:0,y:0})} onClick={(event)=>{if(selected && event.target===event.currentTarget) setSelected(null);}} style={{"--tilt-x":`${tilt.x*6}deg`,"--tilt-y":`${tilt.y*-5}deg`} as CSSProperties}>
    <div className="folio-grain" />
    <header className="folio-topbar">
      <div className="folio-count"><strong>{String(projects.length).padStart(2, "0")}</strong><span>projects<br/>2024 — 2026</span></div>
    </header>
    <div className="folio-center-copy"><span className="folio-eyebrow">Six projects / 2024–2026</span><h2>Explore<br/>the work.</h2><p>Systems, websites, mobile workflows, and campaign design.</p><button className="folio-cta" type="button" onClick={()=>setGrid(!grid)}>{grid ? "Back to orbit" : "View all projects"}<span>↗</span></button><div className="folio-categories">{categories.map(item=><button key={item} className={category===item?"active":""} onClick={()=>setCategory(category===item&&item!=="All"?"All":item)}>{item}<small>{item==="All"?projects.length:projects.filter(project=>project.category===item).length}</small></button>)}</div></div>

    <div className="folio-books" aria-live="polite">
      {positions.map(({project,x,y,scale,angle,depth})=>{
        const active=selected?.id===project.id, hidden=!!selected&&!active, beingDragged=drag?.id===project.id;
        const style={left:`${beingDragged?drag!.x:x}px`,top:`${beingDragged?drag!.y:y}px`,zIndex:active?100:depth,"--book-color":project.color,"--book-spine":project.spine,"--book-angle":`${angle}deg`,"--book-scale":beingDragged?1.08:scale} as CSSProperties;
        return <article key={project.id} className={`folio-book${active?" focused":""}${hidden?" concealed":""}${beingDragged?" dragging":""}`} style={style} onPointerDown={event=>startBookDrag(event,project,x,y)} onPointerMove={moveBook} onPointerUp={endBookDrag} onClick={()=>{if(!dragStart.current&&!selected)setSelected(project);}} aria-label={`Open ${project.title}`} role="button" tabIndex={hidden?-1:0} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();setSelected(project);}}}>
          <div className="folio-book-body"><div className="folio-pages"/><div className="folio-book-back"/><div className="folio-book-spine"><span>{project.title}</span></div><div className="folio-book-front"><div className="folio-cover-art"><img src={project.image} alt="" draggable="false"/><span className="folio-cover-wash"/></div><div className="folio-cover-type"><small>{project.category} / {project.year}</small><strong>{project.title}</strong><span>{project.score}</span></div><div className="folio-inside"><span>PROJECT DETAILS / {project.year}</span><strong>{project.category}</strong><p>{project.tools}</p></div></div></div>
          <span className="folio-book-shadow"/>
        </article>;
      })}
      {!positions.length&&<p className="folio-empty">No projects here. Try another collection.</p>}
    </div>

    {selected && <><button className="folio-close" onClick={() => setSelected(null)} aria-label="Close project">×</button><aside className="folio-detail"><div className="folio-detail-kicker">{selected.category} <i/> {selected.year}</div><h3>{selected.title}</h3><figure className={`folio-detail-preview${selected.gallery ? " has-slides" : ""}`}><img src={selected.gallery?.[slide] ?? selected.image} alt={`${selected.title} design ${slide + 1}`} />{selected.gallery && <><button className="folio-slide-arrow previous" onClick={() => setSlide(current => (current + selected.gallery!.length - 1) % selected.gallery!.length)} aria-label="Previous design">←</button><button className="folio-slide-arrow next" onClick={() => setSlide(current => (current + 1) % selected.gallery!.length)} aria-label="Next design">→</button><div className="folio-slide-dots" aria-label={`Slide ${slide + 1} of ${selected.gallery.length}`}>{selected.gallery.map((image,index) => <button key={image} className={slide === index ? "active" : ""} onClick={() => setSlide(index)} aria-label={`Show design ${index + 1}`} />)}</div></>}<figcaption>{selected.gallery ? `PMB UNSUR / ${String(slide + 1).padStart(2,"0")} — ${String(selected.gallery.length).padStart(2,"0")}` : `Project preview / ${selected.category}`}</figcaption></figure><div className="folio-detail-meta"><span>Project {String(projects.findIndex(project => project.id === selected.id) + 1).padStart(2,"0")}</span><span>{selected.score}</span></div><p className="folio-detail-note">{selected.note}</p>{selected.link && <div className="folio-detail-actions"><a href={selected.link} target="_blank" rel="noreferrer">Open live project ↗</a></div>}</aside><div className="folio-focus-controls"><button onClick={() => { const index = projects.findIndex(project => project.id === selected.id); setSelected(projects[(index + projects.length - 1) % projects.length]); }} aria-label="Previous project">←</button><span>{String(projects.findIndex(project => project.id === selected.id) + 1).padStart(2,"0")} / 06</span><button onClick={() => { const index = projects.findIndex(project => project.id === selected.id); setSelected(projects[(index + 1) % projects.length]); }} aria-label="Next project">→</button></div></>}
    <div className="folio-hint">{selected ? "ESC OR CLICK OUTSIDE TO CLOSE" : "DRAG TO SPIN · CLICK A BOOK TO OPEN"}</div><div className="folio-layout-switch"><button className={!grid?"active":""} onClick={()=>setGrid(false)}>Orbit</button><button className={grid?"active":""} onClick={()=>setGrid(true)}>Grid</button></div>{toast&&<div className="folio-toast">{toast}</div>}
  </section>;
}
