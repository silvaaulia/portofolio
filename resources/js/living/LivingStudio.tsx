import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LivingPortrait } from "./LivingPortrait";
import CellCoreHero from "../cellcore/App";

gsap.registerPlugin(ScrollTrigger);

// Copy for Silva's studio section.
const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

type Certificate = {
  image: string;
  title: string;
  date: string;
  description: string;
  pdf?: string;
};

const CERTIFICATE_DIR = "/images/certificates/";
const CERTIFICATES: Certificate[] = [
  {
    image: "special-skill-website-development-ai.webp",
    title: "Website Development With AI",
    date: "Certificate of completion · 8 Dec 2026",
    description: "Special Skill Indonesia · Verification code fe369fbd441a8dee",
    pdf: `${CERTIFICATE_DIR}special-skill-website-development-ai.pdf`,
  },
  {
    image: "special-skill-ui-ux-design.webp",
    title: "UI/UX Design",
    date: "Certificate of completion · 8 Dec 2026",
    description: "Special Skill Indonesia · Verification code 8a0387fdcda077d5",
    pdf: `${CERTIFICATE_DIR}special-skill-ui-ux-design.pdf`,
  },
  {
    image: "excel-for-business-simplilearn.webp",
    title: "Excel for Business",
    date: "Certificate of completion · 29 Oct 2026",
    description: "Simplilearn SkillUp · Certificate code 10965327",
  },
  {
    image: "toefl-prediction-test-2026.webp",
    title: "TOEFL Prediction Test",
    date: "Certificate of achievement · 12 Jul 2026",
    description: "Score 553 · Valid through 12 Jul 2028 · No. 15659/KINGDOM/TOEFL/2026",
    pdf: `${CERTIFICATE_DIR}toefl-prediction-test-2026.pdf`,
  },
  {
    image: "compfest-17-ai-innovation-challenge-speaker-2025.webp",
    title: "AI Innovation Challenge Talks",
    date: "Speaker certificate · 26 May 2025",
    description: "Speaker · COMPFEST 17",
    pdf: `${CERTIFICATE_DIR}compfest-17-ai-innovation-challenge-speaker-2025.pdf`,
  },
  {
    image: "ipb-design-graphic-training-2021.jpg",
    title: "Design Graphic Training",
    date: "Certificate of completion · 25 Apr 2021",
    description: "Participant · Department of Management, Faculty of Economics and Management, IPB University",
  },
  {
    image: "training-legislative-2023.png",
    title: "Legislative Training",
    date: "Participant · 7 Jan 2023",
    description: "Faculty of Engineering, Suryakancana University · Mencetak Legislator yang Unggul dan Bermutu",
  },
  {
    image: "design-training-engineering-2024.png",
    title: "Design Training Engineering",
    date: "Participant · 20 Aug 2024",
    description: "Workshop organized by BEM-FT UNSUR",
  },
  {
    image: "pendakian-gunung-prau-2025.webp",
    title: "Pendakian Gunung Prau",
    date: "Participant · 30–31 Aug 2025",
    description: "Private Trip Adventure Cianjur · Wates trail, Temanggung, Central Java",
    pdf: "/images/SILVA%20AULIA.pdf",
  },
];

function CertificateMarquee() {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current;
    if (selected && el && !el.open) el.showModal();
  }, [selected]);

  return (
    <section className="ls-marquee" id="certificates" aria-label="Certificates">
      {[CERTIFICATES.slice(0, 3), CERTIFICATES.slice(3)].map((certificates, row) => (
        <div className="ls-marquee-row" key={row}>
          <div className={`ls-marquee-track${row === 1 ? " reverse" : ""}`}>
            {[0, 1, 2].flatMap((copy) => certificates.map((certificate) => (
              <button
                className="ls-marquee-card"
                key={`${copy}-${certificate.image}`}
                type="button"
                aria-label={`View certificate: ${certificate.title}`}
                aria-haspopup="dialog"
                tabIndex={copy === 0 ? 0 : -1}
                data-copy={copy > 0 ? "true" : undefined}
                onClick={() => setSelected(certificate)}
              >
                <img src={`${CERTIFICATE_DIR}${certificate.image}`} alt="" loading="lazy" />
              </button>
            )))}
          </div>
        </div>
      ))}

      <dialog
        className="ls-certificate-dialog"
        ref={dialog}
        aria-labelledby="ls-certificate-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {selected && (
          <div className="ls-certificate-content">
            <button type="button" className="ls-certificate-close" onClick={() => dialog.current?.close()} autoFocus>
              Close
            </button>
            <h2 id="ls-certificate-title">{selected.title}</h2>
            <p>{selected.date}</p>
            <img src={`${CERTIFICATE_DIR}${selected.image}`} alt={`Certificate for ${selected.title}`} />
            <p>{selected.description}</p>
            <a href={selected.pdf ?? `${CERTIFICATE_DIR}${selected.image}`} target="_blank" rel="noopener">
              {selected.pdf ? "View certificate PDF" : "View full-size certificate"} ↗
            </a>
          </div>
        )}
      </dialog>
    </section>
  );
}

const SERVICES = [
  { name: "Product design", body: "Map key tasks into clear flows, then shape them into accessible, responsive interfaces." },
  { name: "Web development", body: "Build responsive websites with Laravel, PHP, JavaScript, and maintainable front-end code." },
  { name: "Information systems", body: "Turn operational needs into structured requirements, system models, and practical workflows." },
  { name: "Data & databases", body: "Design relational data structures and reports that make information easier to manage." },
  { name: "Digital content", body: "Create campaign visuals and social content tailored to each audience and channel." },
];

const ABOUT_INTRO =
  "I’m a recent graduate with a Bachelor’s degree in Informatics Engineering and a strong interest in UI/UX design for digital products. " +
  "I have experience as a UI/UX Designer, designing desktop and mobile websites. I’m skilled in Figma, Adobe XD, and Sketch, including UI design, user flows, user journeys, task flows, wireframes, low-fidelity designs, and prototypes. " +
  "I understand user-centered design, usability, responsive design, requirements analysis, user needs, information architecture, and navigation.";

const ABOUT_EXPERIENCE =
  "I have knowledge of front-end development using HTML, CSS, and JavaScript, and back-end development using PHP, Python, Java, C, and C++. " +
  "I’m skilled in database management with MySQL and SQL, and familiar with GitHub and Visual Studio Code to support web application design and development. " +
  "I can also use Microsoft Excel for data processing and Microsoft Word to prepare and manage documents.";

const ContactButton = ({ className = "", label = "Let’s talk" }: { className?: string; label?: string }) => (
  <a className={`ls-btn ${className}`} href="#contact">
    {label}
  </a>
);

export function LivingServices() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = section.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".ls-service", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      });
    }, el);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <div className="ls-root">
      <section className="ls-services" id="services" ref={section}>
        <h2 className="ls-display ls-display-dark">Services</h2>
        <div className="ls-service-list">
          {SERVICES.map((service, index) => (
            <article className="ls-service" key={service.name}>
              <span className="ls-service-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{service.name}</h3>
                <p>{service.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function LivingStudio() {
  const root = useRef<HTMLDivElement>(null);
  const portrait = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      // --- entrance: plays when the stage scrolls into view, not at page load ---
      gsap
        .timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: ".ls-stage", start: "top 78%", once: true },
        })
        .from(".ls-nav", { y: reduce ? 0 : -20, opacity: 0, duration: reduce ? 0.5 : 0.8 })
        .from(".ls-heading", { y: reduce ? 0 : 40, opacity: 0, duration: reduce ? 0.5 : 1 }, "-=0.45")
        .from(".ls-portrait", { y: reduce ? 0 : 30, opacity: 0, duration: reduce ? 0.5 : 1.1 }, "-=0.6")
        .from(".ls-bar p", { y: reduce ? 0 : 20, opacity: 0, duration: reduce ? 0.5 : 0.8 }, "-=0.6")
        .from(".ls-bar .ls-btn", { y: reduce ? 0 : 20, opacity: 0, duration: reduce ? 0.5 : 0.8 }, "-=0.55");

      if (!reduce) {
        gsap.from(".ls-about-copy", {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: ".ls-about", start: "top 82%", once: true },
        });
      }

      // --- the portrait leans toward the cursor ------------------------
      const shell = portrait.current?.querySelector<HTMLElement>(".ls-portrait-tilt");
      if (shell && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const tilt = gsap.quickTo(shell, "rotationY", { duration: 0.6, ease: "power3.out" });
        const nod = gsap.quickTo(shell, "rotationX", { duration: 0.6, ease: "power3.out" });
        const stage = el.querySelector<HTMLElement>(".ls-stage");
        stage?.addEventListener("pointermove", (event) => {
          const box = stage.getBoundingClientRect();
          const x = gsap.utils.clamp(-1, 1, ((event.clientX - box.left) / box.width - 0.5) * 2);
          const y = gsap.utils.clamp(-1, 1, ((event.clientY - box.top) / box.height - 0.5) * 2);
          tilt(x * 7);
          nod(y * -5);
        });
        stage?.addEventListener("pointerleave", () => {
          tilt(0);
          nod(0);
        });
      }
    }, el);

    ScrollTrigger.refresh();
    // Kanit and the marquee images change the layout once they land, so the triggers move with them.
    const settle = () => ScrollTrigger.refresh();
    window.addEventListener("load", settle, { once: true });
    document.fonts?.ready.then(settle).catch(() => undefined);
    return () => {
      window.removeEventListener("load", settle);
      ctx.revert();
    };
  }, []);

  return (
    <div className="ls-root" ref={root}>
      {/* 1 — the studio */}
      <section className="ls-stage" id="studio">
        <nav className="ls-nav" aria-label="Studio">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <h1 className="ls-heading">
          Hi, i&rsquo;m silva
        </h1>

        <div className="ls-portrait" ref={portrait}>
          <span className="ls-portrait-aura" aria-hidden="true" />
          <LivingPortrait className="ls-avatar" />
        </div>

        <div className="ls-bar">
          <p>a ui/ux designer &amp; developer crafting striking and unforgettable digital products</p>
          <ContactButton label="Start a conversation" />
        </div>
      </section>
      <div id="cellCoreRoot" aria-label="Silva Aulia interactive portfolio opening">
        <CellCoreHero />
      </div>

      <section className="ls-about" id="about" aria-labelledby="ls-about-heading">
        <div className="ls-about-copy">
          <h2 id="ls-about-heading">About me</h2>
          <p className="ls-about-name">Silva Aulia Nursamsiah</p>
          <p className="ls-about-text">{ABOUT_INTRO}</p>
          <p className="ls-about-text">{ABOUT_EXPERIENCE}</p>
        </div>
      </section>

      <CertificateMarquee />
    </div>
  );
}
