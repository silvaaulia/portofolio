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
        rotationZ: 1.5,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
    });

}

    const particleCanvas = document.getElementById("particleCanvas");
    const heroPhoto = document.querySelector(".hero-photo");
    const particleContext = particleCanvas?.getContext("2d");
    const portraitVideo = heroPhoto?.querySelector(".hero-photo-video");
    const heroMascot = document.getElementById("heroMascot");

    if (heroMascot) {
        const greeting = document.getElementById("mascotGreeting");
        const greetingText = "Hi, I'm Silva!";
        const projectButton = document.querySelector(".hero-actions .button-primary");
        const setPointing = (active) => heroMascot.classList.toggle("is-pointing", active);

        if (reduceMotion) {
            greeting.textContent = greetingText;
            heroMascot.classList.add("is-speaking");
            heroMascot.classList.remove("is-waving");
        } else {
            window.setTimeout(() => {
                heroMascot.classList.add("is-speaking");
                let letter = 0;
                const typing = window.setInterval(() => {
                    greeting.textContent = greetingText.slice(0, ++letter);
                    if (letter >= greetingText.length) window.clearInterval(typing);
                }, 62);
            }, 780);
            window.setTimeout(() => heroMascot.classList.remove("is-waving"), 1750);
        }

        projectButton?.addEventListener("pointerenter", () => setPointing(true));
        projectButton?.addEventListener("pointerleave", () => setPointing(false));
        projectButton?.addEventListener("focus", () => setPointing(true));
        projectButton?.addEventListener("blur", () => setPointing(false));

        window.addEventListener("pointermove", (event) => {
            const bounds = heroMascot.getBoundingClientRect();
            const x = Math.max(-1, Math.min(1, (event.clientX - (bounds.left + bounds.width / 2)) / (bounds.width / 2)));
            const y = Math.max(-1, Math.min(1, (event.clientY - (bounds.top + bounds.height / 2)) / (bounds.height / 2)));
            heroMascot.style.setProperty("--eye-x", `${x * 2.2}px`);
            heroMascot.style.setProperty("--eye-y", `${y * 1.5}px`);
        }, { passive: true });

        let previousScrollY = window.scrollY;
        let eyeResetTimer = 0;
        window.addEventListener("scroll", () => {
            if (window.matchMedia("(pointer: fine)").matches) return;
            const nextScrollY = window.scrollY;
            heroMascot.style.setProperty("--eye-y", `${Math.sign(nextScrollY - previousScrollY) * 2}px`);
            previousScrollY = nextScrollY;
            window.clearTimeout(eyeResetTimer);
            eyeResetTimer = window.setTimeout(() => heroMascot.style.setProperty("--eye-y", "0px"), 180);
        }, { passive: true });

        if (!reduceMotion) {
            ScrollTrigger.create({
                trigger: heroPhoto,
                start: "top 60%",
                end: "bottom top",
                scrub: 0.45,
                onUpdate: ({ progress }) => gsap.set(heroMascot, {
                    x: progress * 34,
                    y: progress * -46,
                    scale: 1 - progress * .13,
                    rotation: progress * 4,
                }),
            });
        }
    }

    if (heroPhoto && portraitVideo) {
        const revealVideo = () => {
            if (reduceMotion || portraitVideo.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
            const playRequest = portraitVideo.play();
            if (playRequest) {
                playRequest.then(() => heroPhoto.classList.add("has-animation"))
                    .catch(() => heroPhoto.classList.remove("has-animation"));
            } else {
                heroPhoto.classList.add("has-animation");
            }
        };

        if (reduceMotion) {
            portraitVideo.pause();
            portraitVideo.removeAttribute("autoplay");
        } else {
            portraitVideo.addEventListener("canplay", revealVideo, { once: true });
            portraitVideo.addEventListener("error", () => heroPhoto.classList.remove("has-animation"), { once: true });
            if (portraitVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) revealVideo();
        }

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) portraitVideo.pause();
            else if (!reduceMotion && heroPhoto.classList.contains("has-animation")) portraitVideo.play()?.catch(() => {});
        });
    }

    if (particleCanvas && particleContext && heroPhoto) {
        const isSmallScreen = window.matchMedia("(max-width: 700px)").matches;
        const columns = isSmallScreen ? 25 : 40;
        const rows = isSmallScreen ? 18 : 27;
        const points = [];
        let pointerX = 0;
        let pointerY = 0;
        let width = 0;
        let height = 0;
        let pixelRatio = 1;
        let frameId = 0;
        let visible = true;

        for (let row = 0; row < rows; row += 1) {
            for (let column = 0; column < columns; column += 1) {
                points.push({
                    x: column / (columns - 1) * 2 - 1,
                    y: row / (rows - 1) * 2 - 1,
                    phase: Math.random() * Math.PI * 2,
                });
            }
        }

        const resizeParticles = () => {
            pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
            width = window.innerWidth;
            height = window.innerHeight;
            particleCanvas.width = Math.round(width * pixelRatio);
            particleCanvas.height = Math.round(height * pixelRatio);
            particleCanvas.style.width = `${width}px`;
            particleCanvas.style.height = `${height}px`;
            particleContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        };

        const drawParticles = (time) => {
            if (!visible) return;

            frameId = 0;
            particleContext.clearRect(0, 0, width, height);
            const bounds = heroPhoto.getBoundingClientRect();
            const centerX = bounds.left + bounds.width / 2;
            const centerY = bounds.top + bounds.height / 2;
            const spreadX = Math.max(bounds.width * 1.12, Math.min(width * 0.4, 340));
            const spreadY = Math.max(bounds.height * 0.86, 230);
            const projected = points.map((point) => {
                const distanceX = point.x - pointerX * 0.72;
                const distanceY = point.y - pointerY * 0.72;
                const pointerPush = Math.exp(-(distanceX ** 2 + distanceY ** 2) * 5) * 72;
                const wave = Math.sin(point.x * 3.4 + time * 0.0011 + point.phase * 0.12)
                    * Math.cos(point.y * 2.8 - time * 0.0008)
                    * 58;
                const z = wave + pointerPush;
                const depth = 720 / (720 - z);

                return {
                    x: centerX + (point.x * spreadX + pointerX * 15) * depth,
                    y: centerY + (point.y * spreadY + pointerY * 12) * depth,
                    z,
                    size: (1.05 + Math.max(0, z) * 0.013) * depth,
                };
            });

            particleContext.lineWidth = 0.8;
            for (let row = 0; row < rows; row += 1) {
                for (let column = 0; column < columns; column += 1) {
                    const index = row * columns + column;
                    const point = projected[index];
                    const alpha = 0.14 + ((point.z + 70) / 200) * 0.16;

                    if (column < columns - 1) {
                        const right = projected[index + 1];
                        particleContext.beginPath();
                        particleContext.strokeStyle = `rgba(205, 112, 181, ${alpha})`;
                        particleContext.moveTo(point.x, point.y);
                        particleContext.lineTo(right.x, right.y);
                        particleContext.stroke();
                    }
                    if (row < rows - 1) {
                        const below = projected[index + columns];
                        particleContext.beginPath();
                        particleContext.strokeStyle = `rgba(151, 127, 221, ${alpha})`;
                        particleContext.moveTo(point.x, point.y);
                        particleContext.lineTo(below.x, below.y);
                        particleContext.stroke();
                    }

                    particleContext.beginPath();
                    particleContext.fillStyle = point.z > 24 ? "#ce72b4" : "#9b87dc";
                    particleContext.globalAlpha = Math.min(0.9, 0.38 + (point.z + 60) / 180);
                    particleContext.shadowColor = point.z > 24 ? "#ed91c9" : "#b2a0f1";
                    particleContext.shadowBlur = point.z > 24 ? 10 : 5;
                    particleContext.arc(point.x, point.y, point.size, 0, Math.PI * 2);
                    particleContext.fill();
                    particleContext.shadowBlur = 0;
                }
            }

            particleContext.globalAlpha = 1;
            if (!reduceMotion) frameId = window.requestAnimationFrame(drawParticles);
        };

        const visibilityObserver = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible && !frameId) frameId = window.requestAnimationFrame(drawParticles);
            if (!visible && frameId) {
                window.cancelAnimationFrame(frameId);
                frameId = 0;
                particleContext.clearRect(0, 0, width, height);
            }
        }, { threshold: 0 });

        resizeParticles();
        visibilityObserver.observe(heroPhoto);
        window.addEventListener("resize", () => {
            resizeParticles();
            if (reduceMotion && visible) drawParticles(0);
        }, { passive: true });
        window.addEventListener("pointermove", (event) => {
            pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
            pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
        }, { passive: true });

    }

if (!reduceMotion) {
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
