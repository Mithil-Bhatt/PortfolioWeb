import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
const portraitAsset = Object.values(
  import.meta.glob("../public/images/mithil-bhatt.webp", {
    eager: true,
    query: "?url",
    import: "default",
  }),
)[0];
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Menu,
  X,
  Code2,
  Database,
  Radio,
  Layers3,
  MoveUpRight,
  TrendingUp,
  Stethoscope,
  GraduationCap,
  FlaskConical,
  MapPinned,
  BedDouble,
  ScanEye,
} from "lucide-react";
import "./style.css";
import SpriteJourney from "./SpriteJourney";
import InvestmentCaseStudy from "./InvestmentCaseStudy";
import ProjectCaseStudy, { caseStudies } from "./ProjectCaseStudy";

const projects = [
  {
    n: "01",
    title: "Investment Platform",
    type: "FINTECH / BACKEND",
    stack: "Laravel · Socket.IO · MySQL · FCM",
    description:
      "A secure backend powering an interactive investment experience, with REST APIs, authentication, real-time in-app chat and push notifications.",
    mark: "IP",
    icon: TrendingUp,
    tone: "lime",
    slug: "investment-platform",
  },
  {
    n: "02",
    title: "Clinic Management",
    type: "HEALTHCARE / PLATFORM",
    stack: "Laravel · MySQL · REST APIs · ReactJs",
    description:
      "A multi-role platform for doctors, staff and patients, bringing patient management, treatments, reporting and mobile-ready APIs together.",
    mark: "CM",
    icon: Stethoscope,
    tone: "blue",
    slug: "clinic-management",
  },
  {
    n: "03",
    title: "Tuition Management System",
    type: "EDUCATION / MANAGEMENT PLATFORM",
    stack: "NodeJs · MySQL · REST APIs · ReactJs",
    description:
      "A tuition management system with separate portals for administrators, faculty and students. Admins can manage attendance and tests; faculty can mark attendance for their batches and record exam results; students can view their attendance and test records.",
    mark: "TM",
    icon: GraduationCap,
    tone: "pink",
    slug: "tuition-management-system",
  },
  {
    n: "04",
    title: "Chemical Manufacturing",
    type: "OPERATIONS / BACKEND",
    stack: "Laravel · MySQL",
    description:
      "A private manufacturing system for product inquiries, price tracking, and administration of products, users and sales information.",
    mark: "CH",
    icon: FlaskConical,
    tone: "orange",
    slug: "chemical-manufacturing",
  },
  {
    n: "05",
    title: "Ghana Tourism",
    type: "TRAVEL / BOOKING PLATFORM",
    stack: "Laravel · React Native · MySQL",
    description:
      "A tourism booking platform for Ghana where travelers can explore and book hotels, resorts and travel packages across web and mobile, supported by destination listings, booking management and REST APIs.",
    mark: "GT",
    icon: MapPinned,
    tone: "purple",
    slug: "ghana-tourism",
  },
  {
    n: "06",
    title: "StayFinder",
    type: "HOSPITALITY / WEB APP",
    stack: "Django · MySQL · ReactJs",
    description:
      "A hostel discovery and booking platform built with a secure Django backend and a responsive user interface.",
    mark: "SF",
    icon: BedDouble,
    tone: "purple",
    slug: "stayfinder",
  },
  {
    n: "07",
    title: "Computer Vision Assistant",
    type: "EXPERIMENT / COMPUTER VISION",
    stack: "Python · OpenCV",
    description:
      "A gesture-based computer control application using OpenCV hand tracking to translate physical gestures into system interactions.",
    mark: "CV",
    icon: ScanEye,
    tone: "pink",
    slug: "computer-vision-assistant",
  },
];
const services = [
  {
    icon: Layers3,
    title: "Web products",
    text: "End-to-end applications using Laravel, Django, Node.js and modern frontend tooling.",
  },
  {
    icon: Database,
    title: "Mobile-ready backends",
    text: "Secure APIs, application integrations, authentication and push notification systems.",
  },
  {
    icon: Radio,
    title: "Real-time systems",
    text: "Chat, live updates and event-driven communication using Node.js and Socket.IO.",
  },
  {
    icon: Code2,
    title: "Production delivery",
    text: "Git workflows, server configuration, staging environments and production deployment.",
  },
];
const stack = [
  ["Languages", "PHP", "JavaScript", "Python", "Java", "SQL"],
  [
    "Frameworks",
    "Laravel",
    "Django",
    "Express.js",
    "Flask",
    "NodeJs",
    "ReactJs",
  ],
  ["Data & backend", "MySQL", "MongoDB", "REST APIs", "Socket.IO"],
  [
    "Tools & systems",
    "Git",
    "GitHub",
    "Firebase / FCM",
    "OpenCV",
    "Docker",
    "Linux",
  ],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    const onScroll = () =>
      setScroll(
        (window.scrollY /
          (document.documentElement.scrollHeight - innerHeight)) *
          100 || 0,
      );
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return (
    <>
      <div
        className="progress"
        style={{ transform: `scaleX(${scroll / 100})` }}
      />
      <header className="site-header">
        <div className="wrap header-inner">
          <a href="#home" className="brand" onClick={closeMenu}>
            <span className="brand-mark">
              M<span>B</span>
            </span>
            <span>
              MITHIL BHATT
              <span className="brand-sub">FULL STACK DEVELOPER</span>
            </span>
          </a>
          <nav
            className={menuOpen ? "nav open" : "nav"}
            aria-label="Main navigation"
          >
            {["About", "Work", "Experience", "Stack"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
                {item}
              </a>
            ))}
            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              Let's talk <ArrowUpRight size={15} />
            </a>
          </nav>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="home">
        <SpriteJourney />
        <section className="hero wrap">
          <div className="hero-top">
            <div className="eyebrow">
              <span className="live-dot" /> AVAILABLE FOR SELECTED OPPORTUNITIES
            </div>
            <span className="hero-location">
              BASED IN AHMEDABAD, INDIA <span>↗</span>
            </span>
          </div>
          <div className="hero-content">
            <div className="hero-kicker">
              HELLO, I'M MITHIL <span>✳</span>
            </div>
            <p className="hero-nerd-line">
              A nerd who believes great code can be a kind of superpower.
            </p>
            <h1>
              Building digital
              <br />
              <span className="outlined">things that</span>{" "}
              <span className="accent-script">work.</span>
            </h1>
            <p className="hero-desc">
              Full Stack Developer focused on scalable web products, secure
              APIs, real-time experiences and mobile-ready applications — from
              architecture to production deployment.
            </p>
            <div className="hero-actions">
              <a className="pill primary" href="#work">
                Explore my work <ArrowUpRight size={18} />
              </a>
              <a
                className="pill secondary"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=mithildbhatt%40gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get in touch <ArrowRight size={18} />
              </a>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="hero-scroll">
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown size={17} />
            </div>
            <div className="hero-index">01 / 06</div>
          </div>
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-star star-one">✳</div>
          <div className="hero-star star-two">✳</div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>
                DESIGN MINDED <b>✳</b> ENGINEERING DRIVEN <b>✳</b> BUILT TO
                SCALE <b>✳</b>{" "}
              </span>
            ))}
          </div>
        </div>

        <section id="about" className="section about-section wrap">
          <SectionHead number="01" label="ABOUT ME" />
          <div className="about-layout">
            <div className="about-title reveal">
              <h2>
                Good software
                <br />
                starts with
                <br />
                <em>curiosity.</em>
              </h2>
              <div className="portrait-frame">
                <img
                  src={portraitAsset}
                  alt="Mithil Bhatt smiling"
                  loading="lazy"
                />
                <span className="portrait-caption">
                  THE PERSON BEHIND THE CODE <span>↗</span>
                </span>
                <span className="portrait-sticker">✳</span>
              </div>
            </div>
            <div className="about-right reveal">
              <p className="lead">
                I work across the stack to turn product ideas into reliable
                software.
              </p>
              <p className="muted">
                My focus is clean architecture, secure APIs, thoughtful database
                design and systems that can evolve without becoming difficult to
                maintain. I enjoy solving the details that make a product feel
                effortless to use.
              </p>
              <div className="service-grid">
                {services.map(({ icon: Icon, title, text }, i) => (
                  <article className="service" key={title}>
                    <span className="service-icon">
                      <Icon size={20} />
                    </span>
                    <span className="service-number">0{i + 1}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="section work-section">
          <div className="wrap">
            <SectionHead number="02" label="SELECTED WORK" />
            <div className="section-title-row reveal">
              <h2 className="work-heading">
                Things I've <em>built.</em>
              </h2>
              <p>
                A selection of platforms and experiments built for real people
                and real problems.
              </p>
            </div>
            <div className="project-list">
              {projects.map((p, i) => (
                <article
                  className={`project-row ${activeProject === i ? "expanded" : ""}`}
                  key={p.n}
                >
                  {(
                    <a className="project-main" href={`#/projects/${p.slug}`} aria-label={`View ${p.title} case study`}>
                      <span className="project-num">{p.n} / {String(projects.length).padStart(2, "0")}</span>
                      <span className={`project-art ${p.tone}`}><p.icon aria-hidden="true" strokeWidth={1.7} /><i>✳</i></span>
                      <span className="project-meta"><small>{p.type}</small><strong>{p.title}</strong><span>{p.stack}</span></span>
                      <span className="project-arrow"><ArrowUpRight size={25} /></span>
                    </a>
                  )}
                  <div className="project-detail">
                    <p>{p.description}</p>
                    <span>PROJECT OVERVIEW</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section experience-section wrap">
          <SectionHead number="03" label="EXPERIENCE" />
          <div className="split-heading reveal">
            <h2>
              From idea to
              <br />
              <em>production.</em>
            </h2>
            <p>
              Building beyond localhost, with a focus on dependable systems and
              thoughtful delivery.
            </p>
          </div>
          <div className="timeline">
            <article className="timeline-row reveal">
              <div className="timeline-period">JUN 2026 — PRESENT</div>
              <div className="timeline-dot" />
              <div className="timeline-info">
                <span>BM CODER · AHMEDABAD</span>
                <h3>Backend Developer</h3>
                <p>
                  Developing and maintaining production applications using
                  Laravel, Node.js, MySQL and Tailwind CSS. Working across
                  scalable REST APIs, database architecture, authentication,
                  RBAC, Socket.IO, Firebase Cloud Messaging and production
                  deployments.
                </p>
              </div>
              <MoveUpRight size={20} />
            </article>
            <article className="timeline-row reveal">
              <div className="timeline-period">JAN 2026 — JUN 2026</div>
              <div className="timeline-dot" />
              <div className="timeline-info">
                <span>BM CODER · AHMEDABAD</span>
                <h3>Backend Developer Intern</h3>
                <p>
                  Built production-ready Laravel APIs for healthcare, investment
                  and manufacturing applications. Worked with authentication,
                  secure data handling, real-time communication, FCM, MySQL
                  optimisation and application deployment.
                </p>
              </div>
              <MoveUpRight size={20} />
            </article>
          </div>
        </section>

        <section id="stack" className="section stack-section">
          <div className="wrap">
            <SectionHead number="04" label="MY TOOLKIT" />
            <div className="stack-heading reveal">
              <h2>
                Tools are choices.
                <br />
                <em>Engineering is the skill.</em>
              </h2>
              <p>A practical toolkit shaped by the problems I've solved.</p>
            </div>
            <div className="stack-grid">
              {stack.map((group, i) => (
                <div className="stack-card reveal" key={group[0]}>
                  <span className="stack-card-num">0{i + 1} / 04</span>
                  <h3>{group[0]}</h3>
                  <div>
                    {group.slice(1).map((item) => (
                      <span className="tech" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <span className="stack-card-star">✳</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section education-section wrap">
          <SectionHead number="05" label="EDUCATION" />
          <div className="education-layout reveal">
            <h2>
              Always
              <br />
              <em>learning.</em>
            </h2>
            <div>
              <div className="education-row">
                <span>2024 — 2026</span>
                <div>
                  <h3>Master of Computer Applications</h3>
                  <p>GLS University · Ahmedabad</p>
                </div>
                <strong>8.2 CGPA</strong>
              </div>
              <div className="education-row">
                <span>2021 — 2024</span>
                <div>
                  <h3>Bachelor of Computer Applications</h3>
                  <p>LJ University · Ahmedabad</p>
                </div>
                <strong>7.96 CGPA</strong>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="wrap">
            <SectionHead number="06" label="LET'S CONNECT" />
            <div className="contact-content reveal">
              <span className="contact-intro">
                HAVE SOMETHING WORTH BUILDING?
              </span>
              <h2>
                Let's make it
                <br />
                <em>happen.</em>
                <span className="contact-asterisk">✳</span>
              </h2>
              <a
                className="email-link"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=mithildbhatt%40gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                mithildbhatt@gmail.com <ArrowUpRight size={30} />
              </a>
            </div>
            <footer className="footer">
              <span>© {new Date().getFullYear()} MITHIL BHATT</span>
              <span>BUILT WITH PURPOSE IN AHMEDABAD, INDIA</span>
              <div>
                <a
                  href="https://www.linkedin.com/in/mithil-bhatt-a00152169/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="https://github.com/Mithil-Bhatt"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
                <a href="#home" aria-label="Back to top">
                  <ArrowUpRight size={20} />
                </a>
              </div>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
function SectionHead({ number, label }) {
  return (
    <div className="section-head">
      <span>
        <b>{number}</b> / {label}
      </span>
      <span className="section-head-line" />
      <span>MB — PORTFOLIO</span>
    </div>
  );
}
function Root() {
  const [route, setRoute] = useState(window.location.hash);
  useEffect(() => {
    const onHashChange = () => {
      const showingCaseStudy = window.location.hash.startsWith("#/projects/");
      setRoute(window.location.hash);
      if (showingCaseStudy) window.scrollTo(0, 0);
      else if (window.location.hash === "#work") {
        requestAnimationFrame(() => document.getElementById("work")?.scrollIntoView());
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  const slug = route.startsWith("#/projects/") ? route.slice("#/projects/".length) : null;
  if (slug === "investment-platform") return <InvestmentCaseStudy />;
  if (slug && caseStudies[slug]) return <ProjectCaseStudy key={slug} study={caseStudies[slug]} />;
  return <App />;
}
createRoot(document.getElementById("root")).render(<Root />);
