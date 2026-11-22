import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
    document.documentElement.classList.add("gsap-ready");

    const heroTimeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.12,
    });

    heroTimeline
        .from(".navbar", { y: -24, opacity: 0, duration: 0.8 })
        .from(".hero-badge", { y: 18, opacity: 0, duration: 0.55 }, "-=0.45")
        .from(".hero-title .line-one .text-reveal", {
            yPercent: 115,
            rotate: 3,
            duration: 0.9,
        }, "-=0.25")
        .from(".hero-title .line-two .text-reveal", {
            yPercent: 115,
            rotate: 2,
            duration: 1,
        }, "-=0.72")
        .from(".hero-subtitle span, .hero-subtitle i", {
            y: 16,
            opacity: 0,
            stagger: 0.06,
            duration: 0.55,
        }, "-=0.65")
        .from(".hero-photo", {
            scale: 0.82,
            opacity: 0,
            rotate: 4,
            duration: 1,
        }, "-=0.7")
        .from(".hero-meta > *", {
            y: 14,
            opacity: 0,
            stagger: 0.08,
            duration: 0.55,
        }, "-=0.55")
        .from(".hero-actions > *", {
            y: 18,
            opacity: 0,
            stagger: 0.1,
            duration: 0.6,
        }, "-=0.4");

    gsap.to(".hero-photo", {
        y: -18,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
    });

    gsap.from(".hero-title .line-one", {
        clipPath: "inset(0 100% 0 0)",
        duration: 1.15,
        ease: "power4.out",
        delay: 0.15,
    });

    gsap.from(".hero-title .line-two", {
        clipPath: "inset(0 100% 0 0)",
        duration: 1.25,
        ease: "power4.out",
        delay: 0.42,
    });

    gsap.utils.toArray(".section-label").forEach((label) => {
        gsap.from(label, {
            scrollTrigger: {
                trigger: label,
                start: "top 88%",
                once: true,
            },
            x: -32,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
        });
    });

    [
        ".about-heading",
        ".contact",
    ].forEach((selector) => {
        gsap.utils.toArray(selector).forEach((element) => {
            gsap.from(element, {
                scrollTrigger: {
                    trigger: element,
                    start: "top 86%",
                    once: true,
                },
                y: 42,
                opacity: 0,
                duration: 0.85,
                ease: "power3.out",
            });
        });
    });

    gsap.utils.toArray(".skill-tag").forEach((tag) => {
        gsap.from(tag, {
            scrollTrigger: {
                trigger: tag,
                start: "top 94%",
                once: true,
            },
            y: 12,
            scale: 0.92,
            opacity: 0,
            duration: 0.45,
            ease: "back.out(1.6)",
        });
    });

    gsap.utils.toArray(".project").forEach((project, index) => {
        gsap.fromTo(project,
            {
                y: 90,
                scale: 0.94,
                rotationY: index % 2 === 0 ? -5 : 5,
                transformOrigin: "50% 50%",
            },
            {
                y: 0,
                scale: 1,
                rotationY: 0,
                duration: 1.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: project,
                    start: "top 88%",
                    once: true,
                },
            }
        );

        const image = project.querySelector(".project-image");
        if (image) {
            gsap.fromTo(image,
                { scale: 1.08, rotation: index % 2 === 0 ? -1.5 : 1.5 },
                {
                    scale: 1,
                    rotation: 0,
                    duration: 1.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: project,
                        start: "top 88%",
                        once: true,
                    },
                }
            );
        }
    });

    gsap.utils.toArray(".process-card, .certificate-card, .tl-item").forEach((card, index) => {
        gsap.fromTo(card,
            {
                y: 55,
                scale: 0.92,
                rotationZ: index % 2 === 0 ? -1.5 : 1.5,
            },
            {
                y: 0,
                scale: 1,
                rotationZ: 0,
                duration: 0.85,
                delay: (index % 4) * 0.09,
                ease: "back.out(1.35)",
                scrollTrigger: {
                    trigger: card,
                    start: "top 90%",
                    once: true,
                },
            }
        );
    });

    gsap.utils.toArray(".section-label").forEach((label) => {
        const number = label.querySelector("span");
        if (number) {
            gsap.fromTo(number,
                { scale: 0.2, rotation: -90 },
                {
                    scale: 1,
                    rotation: 0,
                    duration: 0.75,
                    ease: "back.out(2)",
                    scrollTrigger: {
                        trigger: label,
                        start: "top 88%",
                        once: true,
                    },
                }
            );
        }
    });

    gsap.utils.toArray(".skill-group").forEach((group) => {
        gsap.fromTo(group,
            { x: 35, scale: 0.96 },
            {
                x: 0,
                scale: 1,
                duration: 0.75,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: group,
                    start: "top 92%",
                    once: true,
                },
            }
        );
    });

    gsap.to(".cyber-grid", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
        },
    });

    gsap.utils.toArray(".shape").forEach((shape, index) => {
        gsap.to(shape, {
            y: (index % 2 ? -1 : 1) * (90 + index * 12),
            rotation: index % 2 ? -35 : 35,
            ease: "none",
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 1.5,
            },
        });
    });

    const cursorGlow = document.getElementById("cursorGlow");
    if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
        const xTo = gsap.quickTo(cursorGlow, "x", { duration: 0.6, ease: "power3" });
        const yTo = gsap.quickTo(cursorGlow, "y", { duration: 0.6, ease: "power3" });

        window.addEventListener("pointermove", (event) => {
            xTo(event.clientX - 150);
            yTo(event.clientY - 150);
        }, { passive: true });
    }

    if (window.matchMedia("(pointer: fine)").matches) {
        gsap.utils.toArray(".button, .contact-button").forEach((button) => {
            button.addEventListener("pointermove", (event) => {
                const bounds = button.getBoundingClientRect();
                gsap.to(button, {
                    x: (event.clientX - bounds.left - bounds.width / 2) * 0.12,
                    y: (event.clientY - bounds.top - bounds.height / 2) * 0.12,
                    duration: 0.35,
                    ease: "power2.out",
                });
            });

            button.addEventListener("pointerleave", () => {
                gsap.to(button, {
                    x: 0,
                    y: 0,
                    duration: 0.55,
                    ease: "elastic.out(1, 0.45)",
                });
            });
        });
    }
}
