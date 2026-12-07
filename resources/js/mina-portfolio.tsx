import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useMotionValue, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { LivingPortrait } from './living/LivingPortrait';
import './mina-portfolio.css';

const marqueeImages = [
    'hero-space-voyage-preview-eECLH3Yc', 'hero-codenest-preview-Cgppc2qV', 'hero-vex-ventures-preview-BczMFIiw',
    'hero-stellar-ai-v2-preview-DjvxjG3C', 'hero-asme-preview-B_nGDnTP', 'hero-transform-data-preview-Cx5OU29N',
    'hero-vitara-preview-Cjz2QYyU', 'hero-terra-preview-BFjrCr7T', 'hero-skyelite-preview-DHaZIgUv',
    'hero-aethera-preview-DknSlcTa', 'hero-designpro-preview-D8c5_een', 'hero-stellar-ai-preview-D3HL6bw1',
    'hero-xportfolio-preview-D4A8maiC', 'hero-orbit-web3-preview-BXt4OttD', 'hero-nexora-preview-cx5HmUgo',
    'hero-evr-ventures-preview-DZxeVFEX', 'hero-planet-orbit-preview-DWAP8Z1P', 'hero-new-era-preview-CocuDUm9',
    'hero-wealth-preview-B70idl_u', 'hero-luminex-preview-CxOP7ce6', 'hero-celestia-preview-0yO3jXO8',
].map((name) => `https://motionsites.ai/assets/${name}.gif`);

const decorations = [
    ['moon_icon.11395d36.png', 'decoration moon', 0.1, -80],
    ['p59_1.4659672e.png', 'decoration object', 0.25, -80],
    ['lego_icon-1.703bb594.png', 'decoration lego', 0.15, 80],
    ['Group_134-1.2e04f3ce.png', 'decoration group', 0.3, 80],
].map(([file, className, delay, x]) => ({
    src: `https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/${file}`,
    className: String(className), delay: Number(delay), x: Number(x),
}));

const services = [
    ['3D Modeling', 'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.'],
    ['Rendering', 'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.'],
    ['Motion Design', 'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.'],
    ['Branding', 'Crafting cohesive visual identities — from logos to full brand systems — that communicate a clear and memorable presence.'],
    ['Web Design', 'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.'],
];

const projects = [
    {
        name: 'Nextlevel Studio', category: 'Client',
        images: [
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
        ],
    },
    {
        name: 'Aura Brand Identity', category: 'Personal',
        images: [
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
        ],
    },
    {
        name: 'Solaris Digital', category: 'Client',
        images: [
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
        ],
    },
];

function FadeIn({ children, delay = 0, duration = 0.7, x = 0, y = 30, className = '', ...props }: any) {
    return <motion.div className={className} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, margin: '50px', amount: 0 }} transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }} {...props}>{children}</motion.div>;
}

function ContactButton() {
    return <motion.a className="contact-btn" href="mailto:hello@mina.studio" whileHover={{ scale: 1.045 }} whileTap={{ scale: 0.98 }}>
        Contact Me <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
    </motion.a>;
}

function Magnet({ children, strength = 4 }: { children: React.ReactNode; strength?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    return <div ref={ref} className="magnet" style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)`, willChange: 'transform' }}
        onPointerMove={(event) => {
            const box = ref.current?.getBoundingClientRect(); if (!box) return;
            const x = event.clientX - (box.left + box.width / 2), y = event.clientY - (box.top + box.height / 2);
            if (Math.abs(x) <= box.width / 2 + 42 && Math.abs(y) <= box.height / 2 + 42) setPosition({ x: x / strength, y: y / strength });
        }} onPointerLeave={() => setPosition({ x: 0, y: 0 })}>{children}</div>;
}

function Hero() {
    return <section className="hero" id="top">
        <FadeIn className="nav-wrap"><nav className="navbar" aria-label="Main navigation">
            <a href="#about">About</a><a href="#services">Price</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
        </nav></FadeIn>
        <div className="hero-title-clip"><FadeIn delay={0.15} y={40}><h1 className="hero-heading">Hi, i&apos;m mina</h1></FadeIn></div>
        <div className="hero-bottom">
            <FadeIn delay={0.35} y={20}><p>a 3d creator driven by crafting striking and unforgettable projects</p></FadeIn>
            <FadeIn delay={0.5} y={20}><Magnet><ContactButton /></Magnet></FadeIn>
        </div>
        <FadeIn className="portrait-fade" delay={0.6} y={30}><LivingPortrait className="mina-hero-portrait" /></FadeIn>
    </section>;
}

function MarqueeRow({ images, direction, target }: { images: string[]; direction: 1 | -1; target: React.RefObject<HTMLElement | null> }) {
    const x = useMotionValue(0);
    useEffect(() => {
        const update = () => {
            if (!target.current) return;
            const top = target.current.getBoundingClientRect().top + window.scrollY;
            const offset = (window.scrollY - top + window.innerHeight) * 0.3;
            x.set(direction * (offset - 200));
        };
        update(); window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update);
        return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
    }, [direction, target, x]);
    const repeated = [...images, ...images, ...images];
    return <motion.div className="marquee-track" style={{ x, willChange: 'transform' }}>{repeated.map((src, i) => <img key={`${src}-${i}`} src={src} alt="Selected visual design project" loading="lazy" />)}</motion.div>;
}

function MarqueeSection() {
    const section = useRef<HTMLElement>(null);
    return <section className="marquee" ref={section} aria-label="Selected visual work">
        <MarqueeRow images={marqueeImages.slice(0, 11)} direction={1} target={section} />
        <MarqueeRow images={marqueeImages.slice(11)} direction={-1} target={section} />
    </section>;
}

function AnimatedText({ text }: { text: string }) {
    const ref = useRef<HTMLParagraphElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
    return <p className="animated-copy" ref={ref} aria-label={text}>{text.split('').map((character, index) => <AnimatedCharacter key={`${index}-${character}`} character={character} index={index} total={text.length} progress={scrollYProgress} />)}</p>;
}

function AnimatedCharacter({ character, index, total, progress }: { character: string; index: number; total: number; progress: any }) {
    const opacity = useTransform(progress, [index / total, (index + 1) / total], [0.2, 1]);
    const visibleCharacter = character === ' ' ? '\u00a0' : character;
    return <span className="char" aria-hidden="true"><span>{visibleCharacter}</span><motion.span className="char-overlay" style={{ opacity }}>{visibleCharacter}</motion.span></span>;
}

function About() {
    const text = "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!";
    return <section className="about" id="about">
        {decorations.map((item) => <FadeIn key={item.src} className={item.className} delay={item.delay} duration={0.9} x={item.x}><img src={item.src} alt="" loading="lazy" /></FadeIn>)}
        <div className="about-content"><FadeIn><h2 className="hero-heading section-heading">About me</h2></FadeIn><AnimatedText text={text} /><FadeIn className="about-contact" delay={0.15}><ContactButton /></FadeIn></div>
    </section>;
}

function Services() {
    return <section className="services" id="services">
        <FadeIn><h2 className="services-heading">Services</h2></FadeIn>
        <div className="service-list">{services.map(([name, description], index) => <FadeIn key={name} delay={index * 0.1} className="service-row">
            <span className="service-number">{String(index + 1).padStart(2, '0')}</span><div><h3>{name}</h3><p>{description}</p></div>
        </FadeIn>)}</div>
    </section>;
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
    const container = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: container, offset: ['start end', 'start start'] });
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (projects.length - 1 - index) * 0.03]);
    return <div className="project-shell" ref={container}>
        <motion.article className="project-card" style={{ scale, top: `calc(6rem + ${index * 28}px)` }}>
            <div className="project-top"><span className="project-number">{String(index + 1).padStart(2, '0')}</span><div className="project-name"><span>{project.category}</span><h3>{project.name}</h3></div><a className="live-project" href="mailto:hello@mina.studio?subject=Project%20enquiry">Live Project <ArrowUpRight size={17} aria-hidden="true" /></a></div>
            <div className="project-images"><div className="project-stack"><img src={project.images[0]} alt={`${project.name} project detail`} loading="lazy"/><img src={project.images[1]} alt={`${project.name} project detail`} loading="lazy"/></div><img className="project-feature" src={project.images[2]} alt={`${project.name} featured design`} loading="lazy"/></div>
        </motion.article>
    </div>;
}

function Projects() {
    return <section className="projects" id="projects"><FadeIn><h2 className="hero-heading section-heading">Project</h2></FadeIn>{projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
        <footer className="footer" id="contact"><p>Have an idea in mind?</p><ContactButton /><a className="back-top" href="#top">Back to top <ArrowDownRight size={17} /></a></footer>
    </section>;
}

function App() {
    useEffect(() => { document.body.classList.add('mina-page'); return () => document.body.classList.remove('mina-page'); }, []);
    return <main className="mina-main"><Hero /><MarqueeSection /><About /><Services /><Projects /></main>;
}

const root = document.getElementById('root');
if (root) createRoot(root).render(<App />);
