"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, AtSign, Code2, Download, ExternalLink, Layers3, Menu, Palette, Quote, X } from "lucide-react";

const navItems = ["About", "Skills", "Projects", "Certifications", "Education", "Contact"];
const skillGroups = [
  { title: "Languages", icon: Code2, items: ["Java", "C", "SQL", "PL/SQL"] },
  { title: "Backend engineering", icon: Layers3, items: ["Java EE", "Spring", "Spring Boot", "Spring Security", "Hibernate", "REST APIs", "Microservices", "JWT"] },
  { title: "Frontend", icon: Code2, items: ["HTML", "CSS", "JavaScript", "React.js", "Node.js"] },
  { title: "Data · Cloud · DevOps", icon: Layers3, items: ["MySQL", "AWS", "Google Cloud", "CI/CD", "Git", "GitHub", "Postman"] },
  { title: "Design practice", icon: Palette, items: ["Figma", "UI/UX", "Wireframing", "Prototyping", "User research"] },
  { title: "Foundations", icon: Code2, items: ["Data structures", "Algorithms", "Object-oriented programming"] },
];
const projects = [
  { id: "01", title: "EduPulse Academy", type: "BACKEND · MICROSERVICES", description: "A student information and academic performance platform, built around connected services for student profiles, attendance, and results.", tags: ["Java", "Spring Boot", "Spring Security", "MySQL", "Eureka"], detail: "Built Student, Attendance, and Result services. Implemented JWT authentication and role-based access with Spring Security, connected services through an API Gateway and Eureka discovery, and persisted data with Spring Data JPA / Hibernate. Tested REST endpoints in Postman and collaborated on integration, frontend connectivity, testing, and documentation.", visual: "project-visual--code", link: "" },
  { id: "02", title: "Smart Vijayawada", type: "CIVIC SERVICES · WEB PORTAL", description: "A citizen-facing Vijayawada Municipal Corporation portal for civic services, application tracking, city dashboards, and map access.", tags: ["Civic services", "Application tracking", "City dashboards", "City map", "Municipal portal"], detail: "The supplied homepage screenshot shows the Smart Vijayawada Municipal Corporation portal. Its navigation includes Home, About, Services, Dashboards, City Map, and Contact Us, with English language selection and Login. The hero introduces the “Smart Governance, Smart Living” message, with clear actions to explore services and track an application.", visual: "project-visual--design", link: "" },
];
const certificates = [
  { title: "Spring Framework Specialization", issuer: "Coursera · LearnQuest", kind: "COURSERA", date: "Apr 10, 2026", file: "/certificate-spring-framework.pdf", thumbnail: "/certificate-spring-framework-preview.png", verify: "https://coursera.org/verify/specialization/E3GFN18L3LCX" },
  { title: "Spring Boot Web Development with Java", issuer: "Coursera · EDUCBA", kind: "COURSERA", date: "Apr 10, 2026", file: "/certificate-spring-boot.pdf", thumbnail: "/certificate-spring-boot-preview.png", verify: "https://coursera.org/verify/specialization/9JR4F9DPC4CP" },
  { title: "Full-Stack React with Spring Boot", issuer: "Coursera · Pearson", kind: "COURSERA", date: "Apr 10, 2026", file: "/certificate-full-stack-react.pdf", thumbnail: "/certificate-full-stack-react-preview.png", verify: "https://coursera.org/verify/specialization/KHA248BXYSBJ" },
  { title: "Certified Essentials Automation Professional", issuer: "Automation Anywhere", kind: "CERTIFICATION", date: "May 12, 2026 – May 12, 2028", file: "/certificate-automation-essentials.pdf", thumbnail: "/certificate-automation-essentials-preview.png", verify: "" },
];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: reduceMotion ? 0 : 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function SectionHeading({ eyebrow, title, index }: { eyebrow: string; title: string; index: string }) {
  return <div className="section-heading"><span className="section-index">{index}</span><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div></div>;
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", update, { passive: true }); update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}><a className="brand" href="#home" aria-label="Kiran P home"><span>KP</span><i /></a><nav className="desktop-nav" aria-label="Primary navigation">{navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</nav><a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={14} /></a><button className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button><AnimatePresence>{open && <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>{navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>{item}<ArrowUpRight size={15} /></a>)}<a href="#contact" onClick={() => setOpen(false)}>Let&apos;s talk<ArrowUpRight size={15} /></a></motion.nav>}</AnimatePresence></header>;
}

function CursorGlow() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!pointerQuery.matches) return;

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const spotlight = spotlightRef.current;
    if (!cursor || !dot || !ring || !spotlight) return;

    document.body.classList.add("has-custom-cursor");
    cursor.dataset.visible = "false";
    cursor.dataset.active = "false";
    spotlight.style.opacity = "0";
    let targetX = -100;
    let targetY = -100;
    let ringX = targetX;
    let ringY = targetY;
    let frame = 0;
    let previousFrameTime = 0;
    let activeMagnet: HTMLElement | null = null;
    let activeCard: HTMLElement | null = null;

    const resetMagnet = (element: HTMLElement | null) => {
      if (!element) return;
      element.removeAttribute("data-magnetic-active");
      element.style.removeProperty("--magnet-x");
      element.style.removeProperty("--magnet-y");
    };

    const resetCard = (element: HTMLElement | null) => {
      if (!element) return;
      element.style.removeProperty("--pointer-x");
      element.style.removeProperty("--pointer-y");
      element.style.removeProperty("--tilt-x");
      element.style.removeProperty("--tilt-y");
    };

    const render = (time: number) => {
      const delta = previousFrameTime ? Math.min(time - previousFrameTime, 32) : 16.67;
      previousFrameTime = time;
      const easing = 1 - Math.pow(0.78, delta / 16.67);
      ringX += (targetX - ringX) * easing;
      ringY += (targetY - ringY) * easing;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      spotlight.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      if (Math.abs(targetX - ringX) > 0.2 || Math.abs(targetY - ringY) > 0.2) {
        frame = window.requestAnimationFrame(render);
      } else {
        frame = 0;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.dataset.visible = "true";
      spotlight.style.opacity = "1";
      if (!frame) frame = window.requestAnimationFrame(render);

      const target = event.target;
      if (!(target instanceof Element)) return;
      cursor.dataset.active = String(!!target.closest("a, button, [role='button']"));

      const magnet = target.closest(".button, .header-cta, .project-open, .cert-view, .certificate-preview, .menu-toggle") as HTMLElement | null;
      if (magnet !== activeMagnet) {
        resetMagnet(activeMagnet);
        activeMagnet = magnet;
      }
      if (magnet) {
        const bounds = magnet.getBoundingClientRect();
        magnet.dataset.magneticActive = "true";
        magnet.style.setProperty("--magnet-x", `${(event.clientX - bounds.left - bounds.width / 2) * 0.12}px`);
        magnet.style.setProperty("--magnet-y", `${(event.clientY - bounds.top - bounds.height / 2) * 0.12}px`);
      }

      const card = target.closest(".project-card") as HTMLElement | null;
      if (card !== activeCard) {
        resetCard(activeCard);
        activeCard = card;
      }
      if (card) {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        card.style.setProperty("--pointer-x", `${x * 100}%`);
        card.style.setProperty("--pointer-y", `${y * 100}%`);
        card.style.setProperty("--tilt-x", `${(0.5 - y) * 3}deg`);
        card.style.setProperty("--tilt-y", `${(x - 0.5) * 3}deg`);
      }
    };

    const onPointerLeave = () => {
      cursor.dataset.visible = "false";
      cursor.dataset.active = "false";
      spotlight.style.opacity = "0";
      resetMagnet(activeMagnet);
      resetCard(activeCard);
      activeMagnet = null;
      activeCard = null;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
      resetMagnet(activeMagnet);
      resetCard(activeCard);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  return <><div className="cursor-spotlight" ref={spotlightRef} aria-hidden="true" /><div className="cursor-glow" ref={cursorRef} aria-hidden="true"><span className="cursor-ring" ref={ringRef} /><span className="cursor-dot" ref={dotRef} /></div></>;
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const dialogRef = useRef<HTMLElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const dialog = dialogRef.current;
    const focusable = () =>
      Array.from(
        dialog?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );

    const items = focusable();
    (items[0] ?? dialog)?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      const currentItems = focusable();
      if (!currentItems.length) {
        event.preventDefault();
        dialog?.focus();
        return;
      }

      const first = currentItems[0];
      const last = currentItems[currentItems.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, []);

  return (
    <motion.div
      className="modal-backdrop"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.section
        ref={dialogRef}
        tabIndex={-1}
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close dialog">
          <X size={18} />
        </button>
        {children}
      </motion.section>
    </motion.div>
  );
}

function ResumeBlock() {
  return <section className="section resume-showcase"><div className="section-shell"><Reveal><div className="resume-feature"><a className="resume-feature-photo" href="/kiran-portrait.png" target="_blank" rel="noreferrer" aria-label="View full-size portrait"><Image src="/kiran-portrait.png" alt="Black and white portrait of Kiran P." fill sizes="(max-width: 760px) 100vw, 360px" className="resume-feature-image" /><span>PORTRAIT / MONOCHROME <ExternalLink size={12} /></span></a><div className="resume-feature-copy"><p className="eyebrow">PROFILE / DOWNLOAD</p><h2>Experience,<br /><span>in one page.</span></h2><p>A concise overview of my education, technical skills, and project experience—ready to view online or keep for later.</p><div className="resume-feature-actions"><a className="button button-primary" href="/kiran-resume.pdf" target="_blank" rel="noreferrer">View resume <ExternalLink size={15} /></a><a className="button button-quiet" href="/kiran-resume.pdf" download="Kiran-P-Resume.pdf">Download resume <Download size={15} /></a><a className="button button-quiet" href="/kiran-portrait.png" download="Kiran-P-Portrait.png">Download portrait <Download size={15} /></a></div><div className="resume-file-note"><span className="status-dot" /> ORIGINAL RESUME · PDF</div></div></div></Reveal></div></section>;
}

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<(typeof certificates)[number] | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [formState, setFormState] = useState("");
  const roles = ["Java Backend Developer", "Full-Stack Developer", "UI/UX Enthusiast"];
  const reduceMotion = useReducedMotion();
  useEffect(() => { if (reduceMotion) return; const timer = window.setInterval(() => setRoleIndex((current) => (current + 1) % roles.length), 2900); return () => window.clearInterval(timer); }, [reduceMotion, roles.length]);
  const submitContact = (event: React.FormEvent<HTMLFormElement>) => { event.preventDefault(); setFormState("Your message is ready in your email app. Review it there and send when you’re ready."); const data = new FormData(event.currentTarget); const subject = encodeURIComponent(String(data.get("subject"))); const body = encodeURIComponent(`From: ${data.get("name")} (${data.get("email")})\n\n${data.get("message")}`); window.location.href = `mailto:2400031096cseh2@gmail.com?subject=${subject}&body=${body}`; };

  return <><CursorGlow /><Header /><main id="home"><section className="hero"><div className="hero-grid" aria-hidden="true" /><div className="hero-orb hero-orb--one" aria-hidden="true" /><div className="hero-orb hero-orb--two" aria-hidden="true" /><div className="hero-inner"><div className="hero-copy"><motion.p className="eyebrow hero-kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>COMPUTER SCIENCE · BUILDER · DESIGNER</motion.p><motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .24 }}>Kiran <span>P.</span></motion.h1><div className="hero-role"><span className="status-dot" /><AnimatePresence mode="wait" initial={false}><motion.span key={roles[roleIndex]} initial={{ opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .25 }}>{roles[roleIndex]}</motion.span></AnimatePresence></div><motion.p className="hero-statement" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .4 }}>Building scalable backends.<br /><span>Designing meaningful experiences.</span></motion.p><motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .62 }}>I&apos;m a Computer Science undergraduate passionate about building scalable backend systems, developing full-stack applications, and creating intuitive digital experiences.</motion.p><motion.div className="hero-actions" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .75 }}><a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={16} /></a><a className="button button-quiet" href="#contact">Contact me <ArrowUpRight size={16} /></a><a className="button button-quiet" href="/kiran-resume.pdf" download>Download resume <ArrowDown size={15} /></a></motion.div><div className="hero-social"><a href="https://github.com/Kiran6126" target="_blank" rel="noreferrer"><Code2 size={15} /> GitHub <ArrowUpRight size={12} /></a><span className="social-divider" /><a href="mailto:2400031096cseh2@gmail.com"><AtSign size={15} /> Email me <ArrowUpRight size={12} /></a></div></div><motion.div className="hero-art" initial={{ opacity: 0, scale: .96, x: 12 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .85, delay: .3 }}><div className="portrait-frame"><div className="portrait-topline"><span>PROFILE / 01</span><span>INDIA · IST</span></div><a className="portrait-placeholder" href="/kiran-portrait.png" target="_blank" rel="noreferrer" aria-label="Open full-size black and white portrait"><Image src="/kiran-portrait.png" alt="Kiran P. in a black suit and round glasses, shown in monochrome" fill loading="eager" sizes="(max-width: 760px) 82vw, 390px" className="portrait-image" /><div className="portrait-halo" /><div className="portrait-note"><span className="status-dot" /> MONOCHROME · OPEN PORTRAIT</div><div className="portrait-corner portrait-corner--tl" /><div className="portrait-corner portrait-corner--br" /></a><div className="portrait-caption"><span>Engineer by logic.<br /><em>Designer by instinct.</em></span><ArrowUpRight size={16} /></div></div><div className="orbit-label orbit-label--top"><span className="orbit-symbol">✳</span><span>BUILD<br />WITH INTENT</span></div><div className="orbit-label orbit-label--bottom"><span>JAVA · SPRING<br />FIGMA · REACT</span><span className="orbit-spark">✳</span></div></motion.div></div><a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a><div className="hero-index">01 — 06</div></section>

<section className="section about-section" id="about"><div className="section-shell"><Reveal><SectionHeading index="01" eyebrow="A little about me" title="Engineering with a human lens." /></Reveal><div className="about-layout"><Reveal className="about-intro"><p className="lead-copy">I like the part where <span>robust systems</span> meet <span>thoughtful experiences.</span></p><p>I&apos;m Kiran, a Computer Science and Engineering undergraduate at KL University. I&apos;m growing as a backend engineer while exploring the craft of full-stack product building and interface design.</p><p>My work spans Java and Spring-based services, relational data, and the design process—from early research through a clickable prototype. I care about building things that are dependable under the hood and clear to the people using them.</p><a className="text-link" href="#contact">A project in mind? Let&apos;s talk <ArrowUpRight size={15} /></a></Reveal><Reveal className="about-aside" delay={.12}><div className="about-stat"><span className="stat-label">CURRENT CHAPTER</span><strong>B.Tech · Computer Science</strong><span>KL University · 2024—2028</span></div><div className="about-stat"><span className="stat-label">ACADEMIC SCORE</span><strong className="score">8.89 <small>/ 10 CGPA</small></strong></div><div className="about-pill-row"><span>Backend engineering</span><span>Full-stack development</span><span>UI/UX design</span></div></Reveal></div></div></section>

<ResumeBlock /><section className="section skills-section" id="skills"><div className="section-shell"><Reveal><SectionHeading index="02" eyebrow="My toolkit" title="A versatile foundation." /></Reveal><div className="skills-grid">{skillGroups.map((group, index) => <Reveal key={group.title} delay={(index % 3) * .07}><article className="skill-card"><div className="skill-card-head"><span className="skill-icon"><group.icon size={17} /></span><span className="skill-number">0{index + 1}</span></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article></Reveal>)}</div></div></section>

<section className="section projects-section" id="projects"><div className="section-shell"><Reveal><SectionHeading index="03" eyebrow="Selected work" title="Ideas, made tangible." /></Reveal><div className="projects-list">{projects.map((project) => <Reveal key={project.id}><article className="project-card"><div className={`project-visual ${project.visual}`}><div className="visual-grid" /><div className="visual-top"><span>PROJECT / {project.id}</span><span>CASE STUDY</span></div>{project.id === "01" ? <div className="code-window"><div className="code-bar"><i /><i /><i /><span>student-service.java</span></div><div className="code-lines"><span><b>01</b><i>@RestController</i></span><span><b>02</b>public class <em>StudentController</em> {'{'}</span><span><b>03</b>  @GetMapping(<u>&quot;/students&quot;</u>)</span><span><b>04</b>  List&lt;Student&gt; findAll() {'{'}</span><span><b>05</b>    return service.findAll();</span><span><b>06</b>  {'}'}</span><span><b>07</b>{'}'}</span></div><span className="code-glow" /></div> : <Image src="/smart-vijayawada-homepage.png" alt="Screenshot of the Smart Vijayawada Municipal Corporation portal, showing its civic services navigation and Smart Governance hero" fill sizes="(max-width: 760px) 100vw, 50vw" className="project-screenshot" />}<span className="visual-orbit">{project.id === "01" ? "SPRING / JAVA" : "SMART VIJAYAWADA"}</span></div><div className="project-info"><div className="project-meta"><span>{project.type}</span><span>{project.id} / 02</span></div><h3>{project.title}<button aria-label={`View ${project.title} details`} className="project-open" onClick={() => setSelectedProject(project)}><ArrowUpRight size={18} /></button></h3><p>{project.description}</p><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><button className="text-link project-details" onClick={() => setSelectedProject(project)}>Explore case study <ArrowRight size={15} /></button></div></article></Reveal>)}</div><Reveal><div className="projects-footnote"><span className="status-dot" /> Only the supplied project screenshot is shown; live previews and repository links are included only when verified.</div></Reveal></div></section>

<section className="section cert-section" id="certifications"><div className="section-shell"><Reveal><SectionHeading index="04" eyebrow="Learning in practice" title="Credentials & curiosity." /></Reveal><div className="cert-grid">{certificates.map((certificate, index) => <Reveal key={certificate.title} delay={index * .06}><article className="certificate-card"><span className="cert-serial">0{index + 1} / {certificate.kind}</span><button className="certificate-preview" aria-label={`Preview ${certificate.title}`} onClick={() => setSelectedCertificate(certificate)}><Image src={certificate.thumbnail} alt="" fill sizes="(max-width: 760px) 50vw, (max-width: 1000px) 50vw, 25vw" className="certificate-thumbnail" /><span className="certificate-open"><ExternalLink size={14} /> Preview</span></button><span className="cert-issuer">{certificate.issuer}</span><strong>{certificate.title}</strong><span className="cert-date">{certificate.date}</span><div className="cert-actions"><button className="cert-view" onClick={() => setSelectedCertificate(certificate)}>View certificate <ArrowUpRight size={14} /></button>{certificate.verify && <a className="cert-verify" href={certificate.verify} target="_blank" rel="noreferrer">Verify <ExternalLink size={12} /></a>}</div></article></Reveal>)}</div><p className="asset-note">Original certificate PDFs and printed issue dates are shown above. Coursera verification links are taken from the certificates.</p><blockquote className="learning-quote"><Quote size={18} aria-hidden="true" /><p>“Learning doesn&apos;t stop at the certificate—it shows up in what you build next.”</p></blockquote></div></section>

<section className="section education-section" id="education"><div className="section-shell"><Reveal><SectionHeading index="05" eyebrow="The path so far" title="Learning, then building." /></Reveal><div className="timeline"><Reveal><article className="timeline-item"><span className="timeline-pin" /><div className="timeline-date">2024 — 2028 <span>IN PROGRESS</span></div><div className="timeline-content"><p className="eyebrow">EDUCATION</p><h3>B.Tech, Computer Science<br />and Engineering</h3><p>KL University</p><div className="timeline-detail"><span>CGPA</span><strong>8.89 / 10</strong></div></div></article></Reveal><Reveal delay={.12}><article className="timeline-item"><span className="timeline-pin timeline-pin--cyan" /><div className="timeline-date">2 MONTHS <span>TRAINING</span></div><div className="timeline-content"><p className="eyebrow">DESIGN TRAINING</p><h3>UI/UX Design Training</h3><p>Jyesta Corporate Entity</p><div className="timeline-detail"><span>ADDITIONAL LEARNING</span><strong>AWS Foundation</strong></div></div></article></Reveal></div></div></section>

<section className="contact-section" id="contact"><div className="contact-glow" /><div className="section-shell contact-shell"><Reveal><div className="contact-heading"><p className="eyebrow">06 / THE NEXT CHAPTER</p><h2>Let&apos;s build something<br /><span>meaningful together.</span></h2><p>Have a role, collaboration, or thoughtful problem in mind? I&apos;d love to hear about it.</p><a className="contact-email" href="mailto:2400031096cseh2@gmail.com">2400031096cseh2@gmail.com <ArrowUpRight size={17} /></a><div className="contact-links"><a href="https://github.com/Kiran6126" target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub <ArrowUpRight size={12} /></a><a href="#contact" target="_blank" rel="noreferrer" className="linkedin-placeholder" aria-label="LinkedIn profile placeholder; update with verified URL"><span>in</span> LinkedIn <ArrowUpRight size={12} /></a><span className="linkedin-hint">LinkedIn URL: update with verified profile</span></div><p className="contact-phone">PHONE <a href="tel:+919952284914">+91 99522 84914</a></p></div></Reveal><Reveal delay={.15}><form className="contact-form" onSubmit={submitContact}><div className="form-topline"><span>DROP A NOTE</span><span>ALL FIELDS REQUIRED</span></div><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" placeholder="What should I call you?" required maxLength={100} /><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" placeholder="you@company.com" required maxLength={254} /><label htmlFor="contact-subject">Subject</label><input id="contact-subject" name="subject" placeholder="A role, an idea, a hello…" required maxLength={160} /><label htmlFor="contact-message">Your message</label><textarea id="contact-message" name="message" placeholder="Tell me a little about it." rows={4} required maxLength={3000} /><button className="button button-primary form-submit" type="submit">Prepare email <ArrowUpRight size={16} /></button><p className="form-note" aria-live="polite">{formState || "This form opens a prefilled email in your mail app. Nothing is stored or sent by this website."}</p></form></Reveal></div><div className="contact-bottom section-shell"><a className="brand footer-brand" href="#home"><span>KP</span><i /></a><span>© 2025 Kiran P. Built with intent.</span><a href="#home">Back to top <ArrowUpRight size={13} /></a></div></section></main>
<AnimatePresence>{selectedProject && <Modal title={`${selectedProject.title} case study`} onClose={() => setSelectedProject(null)}><div className="modal-eyebrow">PROJECT {selectedProject.id} / CASE STUDY</div><h2 className="modal-title">{selectedProject.title}</h2><p className="modal-description">{selectedProject.description}</p><div className="modal-divider" /><p className="eyebrow">OVERVIEW & CONTRIBUTIONS</p><p className="modal-detail">{selectedProject.detail}</p><div className="project-tags modal-tags">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{selectedProject.id === "02" && <div className="modal-research"><p className="eyebrow">PORTAL FEATURES SHOWN</p><div>{["Civic services", "Track application", "City dashboards", "City map", "Language selection", "Login access"].map((step, i) => <span key={step}><b>0{i + 1}</b>{step}</span>)}</div></div>}<p className="modal-footnote">The supplied screenshot is included as a visual reference. Live site and repository links are shown only when verified.</p></Modal>}{selectedCertificate && <Modal title={selectedCertificate.title} onClose={() => setSelectedCertificate(null)}><div className="modal-eyebrow">CERTIFICATE / ORIGINAL DOCUMENT</div><h2 className="modal-title">{selectedCertificate.title}</h2><p className="modal-description">{selectedCertificate.issuer} · {selectedCertificate.date}</p><div className="certificate-modal-image-wrap"><Image className="certificate-modal-image" src={selectedCertificate.thumbnail} alt={`Preview of ${selectedCertificate.title} certificate`} width={1188} height={918} /></div><div className="certificate-modal-links"><a className="text-link" href={selectedCertificate.file} target="_blank" rel="noreferrer">Open full PDF <ExternalLink size={14} /></a>{selectedCertificate.verify && <a className="text-link" href={selectedCertificate.verify} target="_blank" rel="noreferrer">Verify on Coursera <ExternalLink size={14} /></a>}</div><p className="modal-footnote">This preview is rendered from the original certificate PDF provided with the portfolio materials.</p></Modal>}</AnimatePresence><footer className="sr-only"><a href="https://github.com/Kiran6126">GitHub profile</a></footer></>;
}
