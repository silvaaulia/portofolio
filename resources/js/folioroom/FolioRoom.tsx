import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  coverImage?: string;
  coverImages?: string[];
  accent?: string;
  coverBg?: string;
  coverInk?: string;
  tools: string;
  note: string;
  gallery?: { image: string; label: string }[];
  link?: string;
  linkLabel?: string;
};

type DragState = { pointerId: number; startX: number; startOffset: number; lastX: number; lastTime: number };

const fitnessLabels = [
  "Home page", "Login", "Member registration", "Trainer dashboard", "User management",
  "Add or edit trainer", "Add or edit member", "Member details", "Member analysis details",
  "Training data management", "Add or edit training data", "Training program management",
  "Add or edit training program", "Fitness analysis", "Fitness analysis results",
  "Health screening", "Naive Bayes analysis details",
];

const fitnessGallery = fitnessLabels.map((label, index) => ({
  label,
  image: `/images/big-brother/screen-${String(index + 1).padStart(2, "0")}.jpg`,
}));

const kpiLabels = [
  "KPI system landing page", "Landing page overview", "Dark login screen", "Light login screen",
  "Employee performance dashboard", "Employee management", "Add employee form", "Edit employee form",
  "Task and KPI overview", "Edit KPI data", "Employee KPI targets", "Edit employee KPI",
  "Daily task management", "Chef performance dashboard", "Daily task list",
];

const kpiGallery = kpiLabels.map((label, index) => ({
  label,
  image: `/images/kpi-system/screen-${String(index + 1).padStart(2, "0")}.png`,
}));

const varmanGallery = [
  "Logo construction", "Primary identity and applications", "Alternate logo", "Logo variations",
].map((label, index) => ({
  label,
  image: `/images/varman/page-${index + 1}-v2.png`,
}));

const projects: Project[] = [
  {
    id: "fitness", title: "Big Brother Fitness System", category: "Systems", year: "2025",
    image: "/images/big-brother-cover.jpeg", gallery: fitnessGallery,
    tools: "UI/UX · Laravel · MySQL · Naive Bayes",
    note: "A gym management and fitness assessment system for trainers and members. Trainers manage member records, training data, and exercise programs. The Naive Bayes analysis uses physical measurements and health screening to classify fitness into three levels and recommend a suitable training program.",
  },
  {
    id: "kpi", title: "KPI Management System", category: "Systems", year: "2025",
    image: "/images/kpi-project.png", coverImage: "/images/kpi-cover.jpeg?v=2", coverImages: ["/images/kpi-project.png", "/images/mock-kpi.png"], gallery: kpiGallery, accent: "#54734b", coverBg: "#e9eee5", coverInk: "#1b251d", tools: "System design · Dashboard · Figma",
    note: "A workspace for task management, performance tracking, and operational reporting.",
  },
  {
    id: "varman", title: "VARMAN Brand Identity", category: "Brand Design", year: "2026",
    image: "/images/varman/page-2-v2.png", coverImage: "/images/varman/cover-mockups-v2.png", gallery: varmanGallery,
    accent: "#34469d", coverBg: "#f8f7f3", coverInk: "#13243a",
    tools: "Logo design · Brand identity · Adobe Illustrator",
    note: "A brand identity concept for a healthcare compliance product. The shield-inspired monogram, navy and blue palette, and application mockups create a clear, professional look across digital experiences, stationery, and signage.",
    link: "/images/varman/varman-brand-identity.pdf?v=2", linkLabel: "View brand board PDF",
  },
  {
    id: "lorong", title: "Lorong Temu", category: "Web", year: "2025",
    image: "/images/lorong_temu.png", coverImages: ["/images/lorong_temu.png", "/images/lorong_temu1.png"], accent: "#486b4f", coverBg: "#f0ece1", coverInk: "#26352a", tools: "Product design · Figma · Responsive web",
    note: "A restaurant menu experience with clear categories, pricing, and a friendly ordering flow.",
    link: "https://silvaaulia.github.io/lorongtemu.com/",
  },
  {
    id: "devtools", title: "DevTools", category: "Web", year: "2025",
    image: "/images/devtools-preview.png", coverImages: ["/images/devtools-preview.png"], accent: "#7856c9", coverBg: "#ece8f5", coverInk: "#241d32", tools: "HTML · CSS · JavaScript",
    note: "A collection of 24 browser-based utilities for formatting, converting, encoding, validation, and everyday development tasks.",
    link: "https://devtools-production-a3a9.up.railway.app/",
  },
  {
    id: "warehouse", title: "Warehouse Operations App", category: "Product", year: "2025",
    image: "/images/warehouse-ui-flow.jpg", coverImages: ["/images/warehouse-ui-flow.jpg"], accent: "#cb7135", coverBg: "#f1e8dd", coverInk: "#38271d", tools: "Mobile UX · Wireframes · Prototype",
    note: "A mobile workflow for batch summaries, item picking, barcode scanning, and verification outcomes.",
  },
  {
    id: "admissions", title: "Faculty Admissions Campaign", category: "Design", year: "2025–26",
    image: "/images/zona-ft-pmb-square-01.webp", coverImage: "/images/zona-ft-pmb-cover.jpeg", coverImages: [1, 2, 3, 4, 5].map((number) => `/images/zona-ft-pmb-square-0${number}.webp`), accent: "#2872a9", coverBg: "#e3eff7", coverInk: "#17324a",
    gallery: [1, 2, 3, 4, 5].map((number) => ({
      image: `/images/zona-ft-pmb-square-0${number}.webp`,
      label: `Admissions campaign design ${String(number).padStart(2, "0")}`,
    })),
    tools: "Graphic design · Instagram",
    note: "Campaign visuals and information for Suryakancana University’s Faculty of Engineering.",
    link: "https://www.instagram.com/zonaftunsur/p/DRtcbCqgawm/",
  },
];

export function FolioRoom() {
  const track = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const halfWidth = useRef(0);
  const drag = useRef<DragState | null>(null);
  const momentum = useRef(0);
  const didDrag = useRef(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [slide, setSlide] = useState(0);
  const [dragging, setDragging] = useState(false);
  const slides = selected?.gallery?.length ? selected.gallery : selected ? [{ image: selected.image, label: selected.title }] : [];
  const currentSlide = slides[slide] ?? slides[0];

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const measure = () => {
      const first = element.firstElementChild as HTMLElement | null;
      const middle = element.children[projects.length] as HTMLElement | undefined;
      if (first && middle) halfWidth.current = middle.offsetLeft - first.offsetLeft;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    let frame = 0;
    const animate = () => {
      if (!drag.current) {
        if (Math.abs(momentum.current) > 0.1) {
          offset.current += momentum.current;
          momentum.current *= 0.95;
        } else {
          momentum.current = 0;
          offset.current -= 0.8;
        }
      }
      if (halfWidth.current > 0) {
        if (offset.current <= -halfWidth.current) offset.current += halfWidth.current;
        if (offset.current > 0) offset.current -= halfWidth.current;
      }
      element.style.transform = `translate3d(${offset.current}px,0,0)`;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, []);

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const clickedCard = event.target instanceof Element ? event.target.closest(".folio-project-card") : null;
    (clickedCard instanceof HTMLElement ? clickedCard : event.currentTarget).setPointerCapture(event.pointerId);
    didDrag.current = false;
    momentum.current = 0;
    drag.current = { pointerId: event.pointerId, startX: event.clientX, startOffset: offset.current, lastX: event.clientX, lastTime: performance.now() };
    setDragging(true);
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    const element = track.current;
    if (!state || state.pointerId !== event.pointerId || !element) return;
    const dx = event.clientX - state.startX;
    if (Math.abs(dx) > 5) didDrag.current = true;
    const now = performance.now();
    momentum.current = ((event.clientX - state.lastX) / Math.max(now - state.lastTime, 1)) * 16;
    state.lastX = event.clientX;
    state.lastTime = now;
    offset.current = state.startOffset + dx;
    element.style.transform = `translate3d(${offset.current}px,0,0)`;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
  };

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSlide((index) => (index + 1) % slides.length);
      if (event.key === "ArrowLeft") setSlide((index) => (index + slides.length - 1) % slides.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected, slides.length]);

  const openProject = (project: Project) => {
    if (didDrag.current) { didDrag.current = false; return; }
    setSlide(0);
    setSelected(project);
  };

  const moveSlide = (direction: number) => {
    setSlide((index) => (index + direction + slides.length) % slides.length);
  };

  return (
    <section className="folio-room" aria-labelledby="folio-heading">
      <header className="folio-heading">
        <p className="folio-eyebrow">Selected work / 2024-2026</p>
        <h2 id="folio-heading">Selected<br />Projects</h2>
        <p className="folio-intro">Systems, websites, product experiences, and design.</p>
      </header>

      <section className="folio-marquee" aria-label="Project gallery">
        <svg className="folio-mask folio-mask-top" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1440V50C1440 50 1200 100 720 100C240 100 0 50 0 50V0Z" fill="white" /></svg>
        <div className={"folio-project-viewport" + (dragging ? " is-dragging" : "")} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
          <div className="folio-project-track" ref={track}>
            {[...projects, ...projects].map((project, index) => <button className={"folio-project-card" + (project.id === "fitness" ? " is-fitness-cover" : project.coverImage ? " is-image-cover" : " is-collage-cover") + (project.id === "admissions" ? " is-admissions-cover" : "") + (project.id === "varman" ? " is-varman-cover" : "")} key={project.id + "-" + index} type="button" aria-label={"Open " + project.title + " project details"} style={{ "--preview-image": `url("${project.coverImage ?? project.image}")`, "--cover-accent": project.accent ?? "#b9f438", "--cover-bg": project.coverBg ?? "#eef0e9", "--cover-ink": project.coverInk ?? "#20251f" } as CSSProperties} onClick={() => openProject(project)}>
              {project.id === "fitness" || project.coverImage ? <img src={project.coverImage ?? project.image} alt="" loading={index < projects.length ? "eager" : "lazy"} draggable="false" /> : <>
                <span className="folio-cover-grid" aria-hidden="true" />
                <span className="folio-cover-kicker">SELECTED WORK&nbsp; / &nbsp;{project.category.toUpperCase()}</span>
                <span className="folio-cover-title">{project.title}</span>
                <span className="folio-cover-year">{project.year}&nbsp; — &nbsp;DESIGN &amp; DIGITAL EXPERIENCE</span>
                <span className="folio-cover-panels" aria-hidden="true">{(project.coverImages?.length ? project.coverImages : [project.image]).slice(0, 5).map((src, panelIndex) => <span className={`folio-cover-panel panel-${panelIndex + 1}`} key={src + panelIndex}><img src={src} alt="" loading={index < projects.length ? "eager" : "lazy"} draggable="false" /></span>)}</span>
                <span className="folio-cover-accent" aria-hidden="true" />
              </>}
            </button>)}
          </div>
        </div>
        <svg className="folio-mask folio-mask-bottom" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100H1440V50C1440 50 1200 0 720 0C240 0 0 50 0 50V100Z" fill="white" /></svg>
      </section>

      <section className="folio-bottom">
        <p>A collection of practical digital systems and experiences, designed around the people who use them.</p>
        <div><a href="#work">See projects</a><a href="#contact">Get in touch</a></div>
      </section>

      {selected && currentSlide && <div className="folio-modal" role="dialog" aria-modal="true" aria-label={`${selected.title} project details`}>
        <button className="folio-modal-backdrop" type="button" aria-label="Close project details" onClick={() => setSelected(null)} />
        <div className="folio-modal-panel">
          <button className="folio-modal-close" type="button" aria-label="Close project details" onClick={() => setSelected(null)}>×</button>
          <div className="folio-modal-visual">
            <img src={currentSlide.image} alt={currentSlide.label} style={{ width: selected.id === "varman" ? "56%" : "100%", height: "100%", maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
            {slides.length > 1 && <>
              <button className="folio-slide-arrow previous" type="button" onClick={() => moveSlide(-1)} aria-label="Previous image">←</button>
              <button className="folio-slide-arrow next" type="button" onClick={() => moveSlide(1)} aria-label="Next image">→</button>
              <span className="folio-slide-count">{String(slide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
            </>}
          </div>
          <aside className="folio-modal-info">
            <p className="folio-eyebrow">{selected.category} · {selected.year}</p>
            <h3>{selected.title}</h3>
            <p className="folio-modal-caption">{currentSlide.label}</p>
            <p className="folio-modal-tools">{selected.tools}</p>
            <p className="folio-modal-note">{selected.note}</p>
            {selected.link && <a className="folio-modal-link" href={selected.link} target="_blank" rel="noreferrer">{selected.linkLabel ?? "Open project"} ↗</a>}
            {slides.length > 1 && <div className="folio-dots" aria-label="Choose project image">{slides.map((item, index) => <button key={item.image} type="button" className={slide === index ? "active" : ""} aria-label={`Show ${item.label}`} onClick={() => setSlide(index)} />)}</div>}
          </aside>
        </div>
      </div>}
    </section>
  );
}
