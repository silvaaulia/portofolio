import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
    document.querySelectorAll(".reveal, .hero-enter").forEach((element) => {
        element.classList.add("is-visible");
        gsap.set(element, { opacity: 1, y: 0, clearProps: "transform" });
    });
} else {
    gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".topbar", { y: -24, opacity: 0, duration: 0.75 })
        .from(".hero-id", { y: 14, opacity: 0, duration: 0.55 }, "-=0.35")
        .from(".hero h1 span", { yPercent: 110, rotateX: 28, opacity: 0, stagger: 0.15, duration: 1.05 }, "-=0.18")
        .from(".hero-role, .hero-cta", { y: 20, opacity: 0, stagger: 0.14, duration: 0.7 }, "-=0.5")
        .from(".hero-fact", { y: 18, opacity: 0, stagger: 0.1, duration: 0.55 }, "-=0.4");

    gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.fromTo(element, { y: 28, opacity: 0 }, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
    });

    gsap.to(".system-trace", {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger: ".system-graphic", start: "top 82%", end: "bottom 50%", scrub: 0.7 },
    });

    gsap.to(".timeline-progress", {
        height: "calc(100% - 12px)",
        ease: "none",
        scrollTrigger: { trigger: ".timeline", start: "top 72%", end: "bottom 62%", scrub: 0.5 },
    });

    const portraitStage = document.querySelector(".portrait-stage");
    const portraitShell = document.querySelector(".portrait-shell");
    const hasPrecisePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (portraitStage && portraitShell && hasPrecisePointer) {
        portraitStage.addEventListener("pointermove", (event) => {
            const bounds = portraitStage.getBoundingClientRect();
            const horizontal = gsap.utils.clamp(-1, 1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
            const vertical = gsap.utils.clamp(-1, 1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2);

            gsap.to(portraitShell, {
                x: horizontal * 16,
                y: vertical * 10,
                rotationY: horizontal * 12,
                rotationX: vertical * -8,
                duration: 0.55,
                ease: "power3.out",
                overwrite: "auto",
            });
        });

        portraitStage.addEventListener("pointerleave", () => {
            gsap.to(portraitShell, {
                x: 0,
                y: 0,
                rotationX: 0,
                rotationY: 0,
                duration: 0.8,
                ease: "power3.out",
                overwrite: "auto",
            });
        });
    }
}

ScrollTrigger.refresh();
