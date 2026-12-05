"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Atom, ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Cloud, Database, GitBranch, GitFork, Mail, MapPin, Menu, Moon, Sun, Triangle, X, Play } from "lucide-react";
import { MouseEvent, useEffect, useRef, useState } from "react";
import { achievements, events, milestones, projects, roles } from "./content";

const nav = ["Home", "About", "Stack", "Projects", "Experience", "Contact"];
const techItems = [
  { name: "Python", group: "Languages", glyph: "Py", color: "#4e90ca" },
  { name: "Java", group: "Languages", glyph: "J", color: "#d86645" },
  { name: "C++", group: "Languages", glyph: "C+", color: "#5d8cf7" },
  { name: "JavaScript", group: "Languages", glyph: "JS", color: "#d8b836" },
  { name: "TypeScript", group: "Languages", glyph: "TS", color: "#3178c6" },
  { name: "HTML / CSS", group: "Languages", glyph: "</>", color: "#e25b41" },
  { name: "FastAPI", group: "Frameworks", glyph: "F", color: "#159875" },
  { name: "React", group: "Frameworks", glyph: <Atom size={34} strokeWidth={1.8} />, color: "#2baed5" },
  { name: "Next.js", group: "Frameworks", glyph: "N", color: "currentColor" },
  { name: "Tailwind CSS", group: "Frameworks", glyph: "tw", color: "#22b8cf" },
  { name: "Vite", group: "Frameworks", glyph: "V", color: "#8b6cf6" },
  { name: "Electron", group: "Frameworks", glyph: <Atom size={34} strokeWidth={1.8} />, color: "#47848f" },
  { name: "PostgreSQL", group: "Data & Cloud", glyph: <Database size={32} strokeWidth={1.85} />, color: "#4169e1" },
  { name: "SQLite", group: "Data & Cloud", glyph: <Database size={32} strokeWidth={1.85} />, color: "#2f7fb8" },
  { name: "Supabase", group: "Data & Cloud", glyph: <Triangle size={30} fill="currentColor" strokeWidth={0} />, color: "#3ecf8e" },
  { name: "AWS", group: "Data & Cloud", glyph: "aws", color: "#ff9900" },
  { name: "Vercel", group: "Data & Cloud", glyph: <Triangle size={29} fill="currentColor" strokeWidth={0} />, color: "currentColor" },
  { name: "Render", group: "Data & Cloud", glyph: <Cloud size={34} strokeWidth={1.8} />, color: "#46e3c2" },
  { name: "Git", group: "Tools", glyph: <GitBranch size={32} strokeWidth={1.85} />, color: "#f1502f" },
  { name: "GitHub", group: "Tools", glyph: <GitFork size={33} strokeWidth={1.85} />, color: "currentColor" },
  { name: "Gemini API", group: "Tools", glyph: "✦", color: "#8e75b2" },
  { name: "Telegram Bot API", group: "Tools", glyph: "TG", color: "#26a5e4" },
] as const;

const recognitionGroups = [
  { title: "Scholarships", items: achievements.filter((item) => item.includes("Scholarship")) },
  { title: "Academic", items: achievements.filter((item) => item.includes("Baccalaureate") || item.includes("Mathematics")) },
  { title: "Leadership", items: achievements.filter((item) => item.includes("Youth Leadership")) },
];

const aboutPhotos = [
  { src: "./assets/profile/gallery-study.jpg", alt: "Sang Sokewin by a lake", position: "50% 58%" },
  { src: "./assets/profile/portrait-primary.jpg", alt: "Sang Sokewin in a striped shirt", position: "50% 37%" },
  { src: "./assets/profile/portrait-secondary-converted.jpg", alt: "Sang Sokewin taking a mirror selfie", position: "50% 57%" },
] as const;

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Portfolio() {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [experience, setExperience] = useState<"roles" | "events">("roles");
  const [techFilter, setTechFilter] = useState("All");
  const [activeEvent, setActiveEvent] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<"synctype" | "dubify" | "urbannest" | null>(null);
  const [aboutPhotoIndex, setAboutPhotoIndex] = useState(0);
  const cursorFollower = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("sokewin-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (reduceMotion) return;
    const rotation = window.setInterval(() => setAboutPhotoIndex((index) => (index + 1) % aboutPhotos.length), 4600);
    return () => window.clearInterval(rotation);
  }, [reduceMotion]);

  useEffect(() => {
    const cursor = cursorFollower.current;
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!cursor || !finePointer.matches) return;

    const moveCursor = (event: PointerEvent) => {
      cursor.style.setProperty("--cursor-x", `${event.clientX}px`);
      cursor.style.setProperty("--cursor-y", `${event.clientY}px`);
      cursor.classList.add("is-visible");
    };
    const hideCursor = () => cursor.classList.remove("is-visible");

    window.addEventListener("pointermove", moveCursor);
    window.addEventListener("blur", hideCursor);
    document.addEventListener("visibilitychange", hideCursor);
    return () => {
      window.removeEventListener("pointermove", moveCursor);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("visibilitychange", hideCursor);
    };
  }, []);

  const changeAboutPhoto = (direction: 1 | -1) => {
    setAboutPhotoIndex((index) => (index + direction + aboutPhotos.length) % aboutPhotos.length);
  };

  return (
    <main>
      <div ref={cursorFollower} className="cursor-follower" aria-hidden="true" />
      <header className="nav-wrap">
        <a href="#home" className="monogram" aria-label="Back to home">SK.</a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
        </nav>
        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          </button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              {nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <section id="home" className="section-shell hero">
        <span className="hero-dot hero-dot-one" aria-hidden="true" />
        <span className="hero-dot hero-dot-two" aria-hidden="true" />
        <span className="hero-dot hero-dot-three" aria-hidden="true" />
        <span className="hero-dot hero-dot-four" aria-hidden="true" />
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <p className="eyebrow">SOFTWARE · SYSTEMS · COMMUNITY</p>
          <h1>Hi, I&apos;m Sang<br /><span>Sokewin.</span></h1>
          <p className="hero-description">An IT Management and Computer Science student who enjoys turning practical ideas into dependable, people-centred software.</p>
          <div className="hero-facts" aria-label="Personal summary">
            <div><span>Based in</span><strong>Phnom Penh, Cambodia</strong></div>
            <div><span>Currently</span><strong>AUPP + Fort Hays State</strong></div>
          </div>
          <div className="hero-signoff"><span><i /> Open to meaningful opportunities</span><a href="#about">Scroll to explore <ArrowDown size={15} /></a></div>
        </motion.div>
        <motion.aside className="hero-profile" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.65, delay: 0.08 }}>
          <img className="hero-portrait" src="./assets/profile/gallery-campus.jpg" alt="Sang Sokewin holding a certificate" />
        </motion.aside>
      </section>

      <section id="about" className="section-shell about">
        <Reveal className="section-heading section-heading-split">
          <div><p className="eyebrow">01 / ABOUT</p><h2>A curious mind,<br /><em>rooted in useful work.</em></h2></div>
          <p>I work at the intersection of software, systems thinking, and community-led work.</p>
        </Reveal>
        <div className="about-layout">
          <Reveal className="about-mark">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={aboutPhotos[aboutPhotoIndex].src}
                className="about-portrait"
                src={aboutPhotos[aboutPhotoIndex].src}
                alt={aboutPhotos[aboutPhotoIndex].alt}
                style={{ objectPosition: aboutPhotos[aboutPhotoIndex].position }}
                initial={{ opacity: 0, scale: 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
              />
            </AnimatePresence>
            <div className="about-gallery-controls" aria-label="About photo gallery controls">
              <button type="button" onClick={() => changeAboutPhoto(-1)} aria-label="Show previous photo"><ChevronLeft size={18} /></button>
              <button type="button" onClick={() => changeAboutPhoto(1)} aria-label="Show next photo"><ChevronRight size={18} /></button>
            </div>
            <div className="about-location"><b><MapPin size={17} /> Phnom Penh, Cambodia</b></div>
          </Reveal>
          <Reveal className="about-copy" delay={0.1}>
            <p className="lead">I&apos;m pursuing a dual degree in IT Management and Computer Science at the American University of Phnom Penh and Fort Hays State University.</p>
            <p>I enjoy creating software that makes a clear difference—whether that means streamlining a workflow, supporting language technology, or helping an event run well. My academic work has taken me from full-stack development to cloud foundations and intelligent robotics.</p>
            <div className="stat-grid"><div><strong>3.79</strong><span>GPA / 4.00</span></div><div><strong>2028</strong><span>Expected graduation</span></div><div><strong>04</strong><span>Software projects</span></div></div>
          </Reveal>
        </div>
        <div className="milestone-grid">
          {milestones.map((item, index) => <Reveal className="milestone" key={item.title} delay={index * 0.06}><p>{item.eyebrow}</p><h3>{item.title}</h3><span>{item.text}</span></Reveal>)}
        </div>
      </section>

      <section id="stack" className="section-shell stack-section">
        <Reveal className="section-heading stack-heading"><p className="eyebrow">02 / TECH STACK</p><h2>Technologies I work with.</h2><p>Tools and languages I use to take an idea from outline to working software.</p></Reveal>
        <div className="tech-filters" role="tablist" aria-label="Technology category">
          {["All", "Languages", "Frameworks", "Data & Cloud", "Tools"].map((filter) => <button key={filter} className={techFilter === filter ? "active" : ""} onClick={() => setTechFilter(filter)} role="tab" aria-selected={techFilter === filter}>{filter}</button>)}
        </div>
        <div className="tech-card-grid">
          {techItems.filter((item) => techFilter === "All" || item.group === techFilter).map((item, index) => <motion.article className="tech-card" key={item.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22, delay: index * 0.025 }}><span className="tech-glyph" style={{ color: item.color }}>{item.glyph}</span><p>{item.name}</p><small>{item.group}</small></motion.article>)}
        </div>
      </section>

      <section id="projects" className="section-shell projects-section">
        <Reveal className="section-heading section-heading-split"><div><p className="eyebrow">03 / SELECTED WORK</p><h2>Ideas, made<br /><em>useful.</em></h2></div><p>Four projects shaped around practical language technology, AI automation, business workflows, and web platforms.</p></Reveal>
        <div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} wide={project.id === "synctype"} onOpen={project.id === "synctype" || project.id === "dubify" || project.id === "urbannest" ? () => setActiveProject(project.id as "synctype" | "dubify" | "urbannest") : undefined} />)}</div>
      </section>

      <section id="experience" className="section-shell experience-section">
        <Reveal className="section-heading section-heading-split experience-heading"><div><p className="eyebrow">04 / EXPERIENCE</p><h2>Leadership that<br /><em>keeps things moving.</em></h2></div><p>Experience across student governance, communications, and events—where clear coordination matters.</p></Reveal>
        <div className="experience-control"><p>Explore</p><div className="experience-tabs" role="tablist" aria-label="Experience type"><button className={experience === "roles" ? "active" : ""} onClick={() => setExperience("roles")} role="tab" aria-selected={experience === "roles"}>Roles <span>{roles.length}</span></button><button className={experience === "events" ? "active" : ""} onClick={() => setExperience("events")} role="tab" aria-selected={experience === "events"}>Events <span>{events.length}</span></button></div></div>
        <AnimatePresence mode="wait">
          {experience === "roles" ? (
            <motion.div key="roles" className="experience-list" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              {roles.map((role, index) => <article className="experience-card" key={role.organization}><span className="experience-number">0{index + 1}</span><div className="experience-title"><p>{role.period}</p><h3>{role.title}</h3><strong>{role.organization}</strong></div><p className="experience-summary">{role.text}</p><ArrowUpRight aria-hidden="true" /></article>)}
            </motion.div>
          ) : (
            <motion.div key="events" className="events-grid" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              {events.map((event, index) => <article className="event-card" key={event.name}><div className="event-top"><span>0{index + 1}</span><time>{event.date}</time></div><p className="event-role">{event.role}</p><h3>{event.name}</h3><p className="event-detail">{event.detail}</p><button onClick={() => setActiveEvent(event.name)}>View details <ChevronRight size={16} /></button></article>)}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="section-shell recognition-section">
        <Reveal className="section-heading recognition-heading"><p className="eyebrow">05 / RECOGNITION</p><h2>Progress worth<br /><em>showing up for.</em></h2><p>Academic achievements and opportunities that mark a steady commitment to learning.</p></Reveal>
        <div className="recognition-grid">
          {recognitionGroups.map((group, index) => <Reveal className="recognition-card" key={group.title} delay={index * 0.07}><div className="recognition-card-top"><span>0{index + 1}</span><p>{group.title}</p></div><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></Reveal>)}
        </div>
      </section>

      <section id="contact" className="section-shell contact-section">
        <Reveal className="contact-main"><p className="eyebrow">06 / CONTACT</p><h2>Open to meaningful<br /><em>opportunities.</em></h2><p>I&apos;m glad to hear about professional opportunities, collaborations, and technology or student-led initiatives.</p><a className="contact-email" href="mailto:sokewinsang@gmail.com"><Mail size={19} /> sokewinsang@gmail.com <ArrowUpRight size={18} /></a><br /><a className="contact-email contact-linkedin" href="https://www.linkedin.com/in/sokewin-sang-a9b0a2340" target="_blank" rel="noreferrer"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg> LinkedIn <ArrowUpRight size={18} /></a></Reveal>
        <Reveal className="contact-details" delay={0.1}><div><span>Location</span><strong><MapPin size={16} /> Phnom Penh, Cambodia</strong></div><div><span>Best for</span><strong>Projects · opportunities · collaboration</strong></div><div><span>Availability</span><strong><i /> Open to connect</strong></div></Reveal>
      </section>

      <footer><span>© 2026 SANG Sokewin</span><a href="#home">Back to top <ArrowUpRight size={14} /></a></footer>

      <AnimatePresence>
        {activeEvent && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveEvent(null)}><motion.div className="event-modal" initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 18, opacity: 0 }} onClick={(event) => event.stopPropagation()}><button aria-label="Close event details" onClick={() => setActiveEvent(null)}><X /></button><p className="eyebrow">EVENT DETAILS</p><h3>{activeEvent}</h3><p>{events.find((event) => event.name === activeEvent)?.detail}</p></motion.div></motion.div>}
        {activeProject === "synctype" && <motion.div className="modal-backdrop project-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveProject(null)}><motion.article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="synctype-modal-title" initial={{ y: 24, opacity: 0, scale: 0.985 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 24, opacity: 0, scale: 0.985 }} onClick={(event) => event.stopPropagation()}><button className="project-modal-close" aria-label="Close Synctype project details" onClick={() => setActiveProject(null)}><X /></button><header className="project-modal-header"><p className="eyebrow">SELECTED WORK / 03</p><h2 id="synctype-modal-title">Synctype</h2><p>Romanized Khmer to Khmer Script Translator</p></header><div className="synctype-preview"><SynctypeHomepagePreview alt="Synctype homepage" /></div><div className="project-modal-content"><section><h3>Overview</h3><p>Synctype is a full-stack language tool that converts Romanized Khmer into Khmer script through dictionary lookup and MarianMT-powered translation modes.</p><div className="project-modal-tags">{projects[2].technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></section><div className="project-story"><section><h3>The problem</h3><p>Romanized Khmer is often typed with phonetic Latin letters, but dependable conversion into native Khmer script is difficult without the right language tools.</p></section><section><h3>The solution</h3><p>Synctype brings translation modes, a clear web interface, and keyboard shortcuts together so users can move from Romanized text to Khmer script more easily.</p></section></div><div className="project-modal-actions"><a className="project-code-link" href="https://github.com/asapqlead/SyncType" target="_blank" rel="noreferrer">View code <ArrowUpRight size={17} /></a><a className="project-demo-link" href="https://synctype-translator.vercel.app/" target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={17} /></a></div></div></motion.article></motion.div>}{activeProject === "dubify" && <motion.div className="modal-backdrop project-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveProject(null)}><motion.article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="dubify-modal-title" initial={{ y: 24, opacity: 0, scale: 0.985 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 24, opacity: 0, scale: 0.985 }} onClick={(event) => event.stopPropagation()}><button className="project-modal-close" aria-label="Close Dubify project details" onClick={() => setActiveProject(null)}><X /></button><header className="project-modal-header"><p className="eyebrow">SELECTED WORK / 02</p><h2 id="dubify-modal-title">Dubify</h2><p>AI-Powered Video Dubbing & Content Automation</p></header><div className="synctype-preview dubify-preview"><img className="dubify-full-preview" src="./assets/projects/dubify/app-screenshot.png" alt="Dubify app interface" /></div><div className="project-modal-content"><section><h3>Overview</h3><p>Dubify is a collaborative AI video dubbing application with an event-driven pipeline that uses the Gemini and Telegram APIs to generate Khmer content and send automatic video completion notifications.</p><div className="project-modal-tags">{projects[1].technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></section><div className="project-story"><section><h3>My role</h3><p>Collaborated on the application, contributing to feature planning, UI/UX refinement, testing, and debugging.</p></section><section><h3>Engineering highlights</h3><p>Built an event-driven automation pipeline integrating the Gemini and Telegram APIs, with model fallback, multilingual content validation, background processing, and API error handling.</p></section></div></div></motion.article></motion.div>}{activeProject === "urbannest" && <motion.div className="modal-backdrop project-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveProject(null)}><motion.article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="urbannest-modal-title" initial={{ y: 24, opacity: 0, scale: 0.985 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 24, opacity: 0, scale: 0.985 }} onClick={(event) => event.stopPropagation()}><button className="project-modal-close" aria-label="Close UrbanNest project details" onClick={() => setActiveProject(null)}><X /></button><header className="project-modal-header"><p className="eyebrow">SELECTED WORK / 01</p><h2 id="urbannest-modal-title">UrbanNest Cambodia</h2><p>Real Estate Discovery & Lead Management Platform</p></header><div className="synctype-preview dubify-preview"><video id="urbannest-demo-video" className="project-demo-video" controls playsInline preload="none" poster="./assets/projects/urbannest/demo-poster.jpg" aria-label="UrbanNest Cambodia demo video, 3 minutes, with captions"><source src="./assets/projects/urbannest/demo.mp4" type="video/mp4" /></video></div><div className="project-modal-content"><section><h3>Overview</h3><p>UrbanNest Cambodia is a fictional real estate platform, built as a portfolio demonstration. Visitors can search properties, ask a property chat in English or Khmer and send enquiries, and an administrator follows them up in a dashboard.</p><div className="project-modal-tags">{projects[0].technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></section><div className="project-story"><section><h3>My role</h3><p>Built with AI assistance: I wrote the requirements, set up the services, tested the product and approved each release. AI wrote the code, tests and documentation from my briefs.</p></section><section><h3>Engineering highlights</h3><p>Database access rules protect private records, new enquiries trigger Telegram alerts, and the chat answers from the listings database with a non-AI fallback.</p></section></div><div className="project-modal-actions"><button type="button" className="project-watch-button" onClick={() => { const video = document.getElementById("urbannest-demo-video") as HTMLVideoElement | null; video?.scrollIntoView({ behavior: "smooth", block: "center" }); void video?.play(); }}><Play size={16} /> Watch demo video</button><a className="project-code-link" href="https://github.com/SANG-SOKEWIN/UrbanNest" target="_blank" rel="noreferrer">View code <ArrowUpRight size={17} /></a><a className="project-demo-link" href="https://urbannest-five.vercel.app" target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={17} /></a></div></div></motion.article></motion.div>}
      </AnimatePresence>
    </main>
  );
}

function ProjectCard({ project, wide, onOpen }: { project: (typeof projects)[number]; wide: boolean; onOpen?: () => void }) {
  const ref = useRef<HTMLElement>(null);
  function tilt(event: MouseEvent<HTMLElement>) {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--rx", `${((event.clientY - rect.top) / rect.height - 0.5) * -3}deg`);
    element.style.setProperty("--ry", `${((event.clientX - rect.left) / rect.width - 0.5) * 3}deg`);
  }
  return (
    <Reveal>
      <article ref={ref} className={`project-card ${wide ? "project-wide" : ""} ${onOpen ? "project-card-interactive" : ""}`} onMouseMove={tilt} onMouseLeave={() => { ref.current?.style.setProperty("--rx", "0deg"); ref.current?.style.setProperty("--ry", "0deg"); }} onClick={onOpen} onKeyDown={(event) => { if (onOpen && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); onOpen(); } }} role={onOpen ? "button" : undefined} tabIndex={onOpen ? 0 : undefined} aria-label={onOpen ? `Open ${project.name} project details` : undefined}>
        <div className={`project-visual ${project.id}`}>{project.id === "synctype" ? <><SynctypeHomepagePreview /><span className="project-preview-number">{project.number}</span></> : project.id === "dubify" ? <><img className="project-preview-image" src="./assets/projects/dubify/app-screenshot.png" alt="Dubify app interface" /><span className="project-preview-number">{project.number}</span></> : project.id === "urbannest" ? <><img className="project-preview-image" src={project.image} alt="UrbanNest Cambodia home page" /><span className="project-preview-number">{project.number}</span></> : <><span>{project.number}</span><p>{project.label}</p><div aria-hidden="true" /></>}</div>
        <div className="project-info"><div><p>{project.label}</p><h3>{project.name}</h3></div><ArrowUpRight /></div>
        <p className="project-description">{project.description}</p><p className="project-details">{project.details}</p>
        <div className="tag-list">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
      </article>
    </Reveal>
  );
}

function SynctypeHomepagePreview({ alt = "" }: { alt?: string }) {
  return <img className="synctype-homepage-preview" src="./assets/projects/synctype/homepage-screenshot.png" alt={alt} />;
}
