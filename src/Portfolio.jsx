import React, { useState, useEffect, useMemo, useRef } from "react";

/* ============================================================
   MUTAZ EISSA — PORTFOLIO
   Design concept: "The Viewer"
   A dark UI inspired by the medical-imaging workstations Mutaz
   builds for (PACS / DICOM viewers): deep blue-black canvas,
   cyan annotation accent, amber highlight, mono metadata tags,
   corner-bracket ROI frames, and a slow diagnostic scan sweep.
   ============================================================ */

const ACCENT = "#3BE3FF";   // cyan — viewer annotation color
const AMBER = "#FFC24B";    // amber — measurement highlight
const BG = "#070B12";
const PANEL = "#0C1420";
const LINE = "#1A2736";
const TEXT = "#E8EFF6";
const MUTED = "#93A3B5";

/* ---------- Data (from CV) ---------- */

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const FOCUS_AREAS = [
  {
    title: "Cross-Platform Mobile",
    body: "6+ production Flutter apps for Android & iOS — social, IoT, marketplace and healthcare products built end-to-end.",
    icon: "📱",
  },
  {
    title: "Health-Tech Systems",
    body: "Teleradiology & clinical platforms: DICOM pipelines, medical imaging viewers, appointment systems and patient data flows.",
    icon: "🩻",
  },
  {
    title: "Full-Stack Web",
    body: "React front-ends backed by Node.js / NestJS, Django and PHP services, wired together with clean REST APIs.",
    icon: "🕸️",
  },
  {
    title: "Cloud & Delivery",
    body: "Firebase and Google Cloud (Cloud Run, Cloud SQL, GCS) — from requirements to deployment, then ongoing support.",
    icon: "☁️",
  },
];

const SKILL_GROUPS = [
  {
    key: "mobile",
    label: "Mobile",
    skills: ["Flutter", "Dart", "Firebase", "FCM Push", "Biometric Auth", "Cross-Platform"],
  },
  {
    key: "frontend",
    label: "Frontend",
    skills: ["React.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "UI/UX Design"],
  },
  {
    key: "backend",
    label: "Backend",
    skills: ["Node.js", "NestJS", "Python / Django", "PHP", "REST APIs", "SQL", "MongoDB"],
  },
  {
    key: "tools",
    label: "Cloud & Tools",
    skills: ["Google Cloud", "Cloud Run", "Docker", "Git / GitHub", "Odoo ERP", "Terraform"],
  },
];

const SERVICES = [
  {
    icon: "🕸️",
    title: "Web Development",
    body: "Full-stack web applications — React front-ends with Node.js/NestJS, Django or PHP back-ends, connected through clean REST APIs and deployed to the cloud.",
  },
  {
    icon: "📱",
    title: "Mobile Development",
    body: "Cross-platform Android & iOS apps with Flutter — from UI/UX design through store-ready builds, with Firebase or custom back-ends behind them.",
  },
  {
    icon: "🗄️",
    title: "Database Administration",
    body: "Design, configuration and maintenance of MySQL, PostgreSQL and MongoDB — schema design, performance tuning, backups and disaster recovery.",
  },
  {
    icon: "🛠️",
    title: "Support & Maintenance",
    body: "Ongoing care for what I build (and what others built): monitoring, bug fixes, feature updates and infrastructure upkeep after delivery.",
  },
];

const PROJECTS = [
  {
    name: "Sudarad — Teleradiology Platform",
    tag: "(0008,1030) FLAGSHIP",
    desc: "Cloud platform connecting medical centers with radiologists: DICOM ingestion from multiple scanner types, secure OHIF-based image viewing, chunked background uploads and role-based workflows.",
    stack: ["React", "NestJS", "Flutter", "GCP", "DICOM"],
    live: "#",
    code: "#",
    featured: true,
  },
  {
    name: "Back in 249",
    tag: "(0008,1030) SOCIAL",
    desc: "Image-sharing social app for the Sudanese diaspora — scrollable feed, uploads, auth and search, tuned for performance and a clean UX.",
    stack: ["Flutter", "Firebase", "Firestore"],
    img: "https://moatz286.github.io/cv/assets/img/portfolio/8-HPsR6bElpLSrS1q.png",
    live: "https://back-in-249.web.app",
    code: "https://github.com/moatz286",
  },
  {
    name: "Shifa — Healthcare App",
    tag: "(0008,1030) HEALTH",
    desc: "Connects patients with medical services: appointment booking, patient profiles and real-time notifications via Firebase Cloud Messaging.",
    stack: ["Flutter", "Firebase", "FCM"],
    img: "https://moatz286.github.io/cv/assets/img/portfolio/shifa_3.jpg",
    live: "https://moatz286.github.io/cv/shifa.html",
    code: "https://github.com/moatz286",
  },
  {
    name: "Sa3i — Service Marketplace",
    tag: "(0008,1030) MARKETPLACE",
    desc: "Marketplace linking users with local service providers — Node.js/Express API for listings and bookings, with secure multi-role Firebase Auth.",
    stack: ["Flutter", "Node.js", "Express", "Firebase"],
    img: "https://moatz286.github.io/cv/assets/img/portfolio/sa3i.png",
    live: "https://moatz286.github.io/cv/sa3i.html",
    code: "https://github.com/moatz286",
  },
  {
    name: "Smart Home Controller",
    tag: "(0008,1030) IOT",
    desc: "Remote monitoring & control of smart home devices: biometric login, per-device panels, dashboard and an energy usage tracker.",
    stack: ["Flutter", "Firebase RTDB", "IoT"],
    img: "https://moatz286.github.io/cv/assets/img/portfolio/faceID-2.png",
    live: "https://moatz286.github.io/cv/smartHome.html",
    code: "https://github.com/moatz286",
  },
  {
    name: "Farhati",
    tag: "(0008,1030) MOBILE",
    desc: "Mobile app built with Flutter — one of my earlier client deliveries. Full details and screenshots on the project page.",
    stack: ["Flutter", "Firebase"],
    img: "https://moatz286.github.io/cv/assets/img/portfolio/farhati_1.jpg",
    live: "https://moatz286.github.io/cv/farhati.html",
    code: "https://github.com/moatz286",
  },
  {
    name: "Ash's Store",
    tag: "(0008,1030) WEB",
    desc: "E-commerce storefront built as a full-stack web project — product listings, browsing and ordering flow.",
    stack: ["Web", "Full-Stack"],
    img: "https://moatz286.github.io/cv/assets/img/portfolio/ash.jpg",
    live: "https://moatz286.github.io/cv/ash.html",
    code: "https://github.com/moatz286",
  },
  {
    name: "Arabic Gate",
    tag: "(0008,1030) WEB",
    desc: "Web platform project — details and visuals on the project page.",
    stack: ["Web", "Full-Stack"],
    img: "https://moatz286.github.io/cv/assets/img/portfolio/about_gate.jpeg",
    live: "https://moatz286.github.io/cv/gate.html",
    code: "https://github.com/moatz286",
  },
];

const TIMELINE = [
  {
    role: "Freelance Flutter & Full-Stack Developer",
    org: "Self-Employed · Remote",
    dates: "Apr 2021 — Present",
    points: [
      "Designed and delivered 6+ cross-platform Flutter apps for Android & iOS.",
      "Built full-stack systems with Node.js, Django and PHP behind React front-ends.",
      "Sole developer of a cloud teleradiology platform serving medical centers.",
    ],
    current: true,
  },
  {
    role: "IT Specialist",
    org: "IMZ Business Solutions · Remote",
    dates: "Mar 2024 — Dec 2024",
    points: [
      "Tier 1/2 support across software, hardware and network incidents.",
      "Designed backup & disaster-recovery solutions for critical business data.",
    ],
  },
  {
    role: "Technician",
    org: "University of Khartoum",
    dates: "Nov 2019 — Feb 2021",
    points: [
      "Assessed engineering designs for feasibility and standards compliance.",
      "Optimised lab systems, cutting lag time and improving throughput.",
    ],
  },
  {
    role: "Junior Odoo Developer",
    org: "Accel for ERP & Software Solutions",
    dates: "Sep 2019 — Nov 2019",
    points: [
      "Built new Odoo modules and customised existing ones for client needs.",
      "Shipped features and bug fixes that improved ERP stability.",
    ],
  },
  {
    role: "Maintenance & Technical Support",
    org: "Al Baqa'a Computer Sales & Solutions",
    dates: "Dec 2018 — Feb 2019",
    points: [
      "Standardised workstation setup procedures, cutting deployment time.",
      "Diagnosed hardware/software faults with high customer satisfaction.",
    ],
  },
];

/* ---------- Small building blocks ---------- */

/** Mono DICOM-style section eyebrow, e.g. "(0010,0010) ABOUT" */
function Eyebrow({ tag, children }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-tag">{tag}</span>
      <span className="eyebrow-line" />
      <span>{children}</span>
    </div>
  );
}

/** Corner-bracket ROI frame wrapper (the signature device) */
function Roi({ children, className = "", style = {} }) {
  return (
    <div className={`roi ${className}`} style={style}>
      <span className="roi-c roi-tl" />
      <span className="roi-c roi-tr" />
      <span className="roi-c roi-bl" />
      <span className="roi-c roi-br" />
      {children}
    </div>
  );
}

/* ---------- Main component ---------- */

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  /* Scroll-reveal: observe .rv elements, add .rv-in when visible */
  useEffect(() => {
    const els = document.querySelectorAll(".rv");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("rv-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* Hero particles (fixed positions per mount) */
  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        left: `${(i * 37 + 11) % 100}%`,
        top: `${(i * 53 + 7) % 100}%`,
        size: 2 + ((i * 7) % 3),
        delay: `${(i % 9) * 1.1}s`,
        dur: `${9 + (i % 6) * 2}s`,
      })),
    []
  );

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  /* Contact form validation (visual only — no backend wired) */
  const submitForm = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
    setErrors(e);
    if (Object.keys(e).length === 0) setSent(true);
  };

  const visibleGroups =
    filter === "all" ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.key === filter);

  return (
    <div className="site">
      {/* ============ Styles ============ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap');

        :root {
          --accent: ${ACCENT};
          --amber: ${AMBER};
          --bg: ${BG};
          --panel: ${PANEL};
          --line: ${LINE};
          --text: ${TEXT};
          --muted: ${MUTED};
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }

        .site {
          background: var(--bg);
          color: var(--text);
          font-family: 'Inter', system-ui, sans-serif;
          line-height: 1.6;
          overflow-x: hidden;
          min-height: 100vh;
        }

        .display { font-family: 'Chakra Petch', sans-serif; }
        .mono { font-family: 'IBM Plex Mono', monospace; }

        .wrap { max-width: 1100px; margin: 0 auto; padding: 0 20px; }
        section { padding: 88px 0; border-top: 1px solid var(--line); }

        a { color: inherit; }

        /* ---- Eyebrow (DICOM tag) ---- */
        .eyebrow {
          display: flex; align-items: center; gap: 12px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--muted); margin-bottom: 14px;
        }
        .eyebrow-tag { color: var(--accent); }
        .eyebrow-line { width: 34px; height: 1px; background: var(--line); }

        .h2 {
          font-family: 'Chakra Petch', sans-serif;
          font-weight: 700; font-size: clamp(26px, 4vw, 38px);
          letter-spacing: 0.01em; margin-bottom: 28px;
        }

        /* ---- ROI corner brackets (signature) ---- */
        .roi { position: relative; }
        .roi-c {
          position: absolute; width: 14px; height: 14px;
          border-color: var(--accent); border-style: solid; border-width: 0;
          opacity: 0.85; pointer-events: none;
          transition: width .25s ease, height .25s ease;
        }
        .roi-tl { top: 0; left: 0; border-top-width: 2px; border-left-width: 2px; }
        .roi-tr { top: 0; right: 0; border-top-width: 2px; border-right-width: 2px; }
        .roi-bl { bottom: 0; left: 0; border-bottom-width: 2px; border-left-width: 2px; }
        .roi-br { bottom: 0; right: 0; border-bottom-width: 2px; border-right-width: 2px; }
        .roi:hover .roi-c { width: 22px; height: 22px; }

        /* ---- Nav ---- */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 50;
          background: rgba(7, 11, 18, 0.82);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--line);
        }
        .nav-inner {
          max-width: 1100px; margin: 0 auto; padding: 14px 20px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .brand {
          font-family: 'Chakra Petch', sans-serif; font-weight: 700;
          font-size: 17px; letter-spacing: 0.04em; cursor: pointer;
        }
        .brand b { color: var(--accent); }
        .nav-links { display: none; gap: 26px; }
        .nav-link {
          background: none; border: none; cursor: pointer;
          color: var(--muted); font: 500 14px 'Inter', sans-serif;
          letter-spacing: 0.02em; padding: 4px 2px;
          border-bottom: 1px solid transparent;
          transition: color .2s, border-color .2s;
        }
        .nav-link:hover, .nav-link:focus-visible { color: var(--text); border-color: var(--accent); }
        .burger {
          display: flex; flex-direction: column; gap: 5px;
          background: none; border: none; cursor: pointer; padding: 6px;
        }
        .burger span { width: 22px; height: 2px; background: var(--text); transition: transform .25s, opacity .25s; }
        .burger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .burger.open span:nth-child(2) { opacity: 0; }
        .burger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
        .mobile-menu {
          display: flex; flex-direction: column; gap: 4px;
          padding: 10px 20px 18px; border-top: 1px solid var(--line);
        }
        .mobile-menu .nav-link { text-align: left; padding: 10px 4px; font-size: 16px; }
        @media (min-width: 768px) {
          .nav-links { display: flex; }
          .burger, .mobile-menu { display: none; }
        }

        /* ---- Hero ---- */
        .hero {
          position: relative; border-top: none;
          min-height: 92vh; display: flex; align-items: center;
          padding: 140px 0 90px; overflow: hidden;
        }
        .hero-grid {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            linear-gradient(var(--line) 1px, transparent 1px),
            linear-gradient(90deg, var(--line) 1px, transparent 1px);
          background-size: 44px 44px;
          opacity: 0.35;
          mask-image: radial-gradient(ellipse 90% 80% at 50% 40%, black 30%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 90% 80% at 50% 40%, black 30%, transparent 100%);
        }
        .scanline {
          position: absolute; left: 0; right: 0; height: 140px; top: -160px;
          background: linear-gradient(to bottom, transparent, rgba(59,227,255,0.07) 55%, rgba(59,227,255,0.22) 98%, rgba(59,227,255,0.55));
          animation: sweep 7.5s linear infinite;
          pointer-events: none;
        }
        @keyframes sweep {
          0% { transform: translateY(0); opacity: 0; }
          8% { opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translateY(120vh); opacity: 0; }
        }
        .particle {
          position: absolute; border-radius: 50%;
          background: var(--accent); opacity: 0.35;
          animation: floaty linear infinite;
          pointer-events: none;
        }
        @keyframes floaty {
          0% { transform: translateY(0); opacity: 0; }
          15% { opacity: 0.4; }
          85% { opacity: 0.4; }
          100% { transform: translateY(-90px); opacity: 0; }
        }

        .hero-meta {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px; letter-spacing: 0.16em;
          color: var(--muted); margin-bottom: 22px;
          display: flex; flex-wrap: wrap; gap: 8px 18px;
        }
        .hero-meta .on { color: var(--accent); }
        .hero h1 {
          font-family: 'Chakra Petch', sans-serif; font-weight: 700;
          font-size: clamp(38px, 7vw, 72px); line-height: 1.06;
          letter-spacing: 0.01em; margin-bottom: 22px;
        }
        .hero h1 .hl { color: var(--accent); }
        .hero-sub {
          max-width: 620px; color: var(--muted);
          font-size: clamp(15px, 2vw, 18px); margin-bottom: 38px;
        }
        .hero-sub b { color: var(--text); font-weight: 600; }

        .cta-row { display: flex; flex-wrap: wrap; gap: 14px; }
        .btn {
          font-family: 'Chakra Petch', sans-serif; font-weight: 600;
          font-size: 15px; letter-spacing: 0.05em;
          padding: 13px 28px; cursor: pointer;
          border: 1px solid var(--accent); border-radius: 3px;
          transition: transform .18s ease, box-shadow .18s ease, background .18s ease;
        }
        .btn:active { transform: translateY(1px); }
        .btn-solid { background: var(--accent); color: #04121A; }
        .btn-solid:hover, .btn-solid:focus-visible { box-shadow: 0 0 26px rgba(59,227,255,0.45); transform: translateY(-2px); }
        .btn-ghost { background: transparent; color: var(--accent); }
        .btn-ghost:hover, .btn-ghost:focus-visible { background: rgba(59,227,255,0.08); box-shadow: 0 0 18px rgba(59,227,255,0.2); transform: translateY(-2px); }

        /* ---- Reveal ---- */
        .rv { opacity: 0; transform: translateY(22px); transition: opacity .6s ease, transform .6s ease; }
        .rv-in { opacity: 1; transform: none; }

        /* ---- About ---- */
        .about-grid { display: grid; grid-template-columns: 1fr; gap: 40px; }
        @media (min-width: 900px) { .about-grid { grid-template-columns: 1.1fr 1fr; } }
        .about-copy p { color: var(--muted); margin-bottom: 16px; font-size: 16px; }
        .about-copy p b { color: var(--text); font-weight: 600; }
        .focus-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        @media (max-width: 520px) { .focus-grid { grid-template-columns: 1fr; } }
        .focus-card {
          background: var(--panel); border: 1px solid var(--line);
          padding: 20px 18px; border-radius: 4px;
          transition: transform .2s ease, border-color .2s ease;
        }
        .focus-card:hover { transform: translateY(-4px); border-color: rgba(59,227,255,0.5); }
        .focus-card .ic { font-size: 22px; margin-bottom: 10px; }
        .focus-card h3 { font-family: 'Chakra Petch', sans-serif; font-size: 15px; margin-bottom: 6px; letter-spacing: 0.03em; }
        .focus-card p { color: var(--muted); font-size: 13px; line-height: 1.55; }

        /* ---- Skills ---- */
        .filter-row { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 30px; }
        .chip {
          font-family: 'IBM Plex Mono', monospace; font-size: 13px;
          padding: 8px 16px; cursor: pointer; border-radius: 999px;
          background: transparent; color: var(--muted);
          border: 1px solid var(--line);
          transition: all .2s ease;
        }
        .chip:hover { border-color: var(--accent); color: var(--text); }
        .chip.on { background: var(--accent); color: #04121A; border-color: var(--accent); font-weight: 500; }
        .skill-group { margin-bottom: 26px; }
        .skill-group h3 {
          font-family: 'IBM Plex Mono', monospace; font-size: 12px;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--amber); margin-bottom: 12px;
        }
        .badge-row { display: flex; flex-wrap: wrap; gap: 10px; }
        .badge {
          background: var(--panel); border: 1px solid var(--line);
          border-radius: 3px; padding: 9px 16px;
          font-size: 14px; font-weight: 500;
          display: inline-flex; align-items: center; gap: 8px;
          transition: transform .18s ease, border-color .18s ease, box-shadow .18s ease;
        }
        .badge::before { content: "▸"; color: var(--accent); font-size: 11px; }
        .badge:hover {
          transform: translateY(-3px);
          border-color: rgba(59,227,255,0.55);
          box-shadow: 0 6px 18px rgba(0,0,0,0.4);
        }

        /* ---- Services ---- */
        .svc-grid { display: grid; grid-template-columns: 1fr; gap: 16px; }
        @media (min-width: 640px) { .svc-grid { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 1000px) { .svc-grid { grid-template-columns: repeat(4, 1fr); } }
        .svc-card {
          background: var(--panel); border: 1px solid var(--line);
          border-radius: 4px; padding: 26px 22px;
          transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease;
        }
        .svc-card:hover {
          transform: translateY(-5px);
          border-color: rgba(255,194,75,0.5);
          box-shadow: 0 12px 28px rgba(0,0,0,0.45);
        }
        .svc-card .ic { font-size: 26px; margin-bottom: 14px; }
        .svc-card h3 {
          font-family: 'Chakra Petch', sans-serif; font-size: 16px;
          letter-spacing: 0.03em; margin-bottom: 8px;
        }
        .svc-card p { color: var(--muted); font-size: 13.5px; line-height: 1.6; }

        /* ---- Projects ---- */
        .proj-grid { display: grid; grid-template-columns: 1fr; gap: 18px; }
        @media (min-width: 720px) { .proj-grid { grid-template-columns: 1fr 1fr; } }
        .proj-card {
          background: var(--panel); border: 1px solid var(--line);
          padding: 26px 24px 22px; border-radius: 4px;
          display: flex; flex-direction: column; gap: 12px;
          transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease;
        }
        .proj-card:hover {
          transform: translateY(-5px);
          border-color: rgba(59,227,255,0.45);
          box-shadow: 0 14px 34px rgba(0,0,0,0.5), 0 0 22px rgba(59,227,255,0.08);
        }
        .proj-card.featured { grid-column: 1 / -1; background: linear-gradient(140deg, rgba(59,227,255,0.06), var(--panel) 45%); }
        .proj-img-wrap {
          margin: -26px -24px 4px; /* bleed to card edges */
          height: 170px; overflow: hidden;
          border-bottom: 1px solid var(--line);
          background: #05080D;
        }
        .proj-img {
          width: 100%; height: 100%; object-fit: cover; object-position: top;
          filter: saturate(0.9);
          transition: transform .35s ease, filter .35s ease;
        }
        .proj-card:hover .proj-img { transform: scale(1.04); filter: saturate(1.05); }
        .proj-tag { font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: 0.14em; color: var(--amber); }
        .proj-card h3 { font-family: 'Chakra Petch', sans-serif; font-size: 19px; letter-spacing: 0.02em; }
        .proj-card p { color: var(--muted); font-size: 14px; flex: 1; }
        .stack-row { display: flex; flex-wrap: wrap; gap: 8px; }
        .stack-tag {
          font-family: 'IBM Plex Mono', monospace; font-size: 11px;
          color: var(--accent); border: 1px solid rgba(59,227,255,0.3);
          border-radius: 999px; padding: 3px 10px;
        }
        .proj-links { display: flex; gap: 18px; padding-top: 4px; }
        .proj-link {
          font: 600 13px 'Chakra Petch', sans-serif; letter-spacing: 0.06em;
          color: var(--text); text-decoration: none;
          border-bottom: 1px solid var(--line);
          padding-bottom: 2px; transition: color .2s, border-color .2s;
        }
        .proj-link:hover, .proj-link:focus-visible { color: var(--accent); border-color: var(--accent); }

        /* ---- Timeline ---- */
        .tl { position: relative; padding-left: 30px; }
        .tl::before {
          content: ""; position: absolute; left: 7px; top: 6px; bottom: 6px;
          width: 2px; background: linear-gradient(var(--accent), var(--line) 60%);
        }
        .tl-item { position: relative; padding: 0 0 34px 18px; }
        .tl-item:last-child { padding-bottom: 0; }
        .tl-dot {
          position: absolute; left: -30px; top: 5px;
          width: 16px; height: 16px; border-radius: 50%;
          background: var(--bg); border: 2px solid var(--accent);
          transition: box-shadow .2s ease;
        }
        .tl-item:hover .tl-dot { box-shadow: 0 0 14px rgba(59,227,255,0.7); }
        .tl-dot.now::after {
          content: ""; position: absolute; inset: 3px;
          border-radius: 50%; background: var(--accent);
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }
        .tl-dates { font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--amber); letter-spacing: 0.08em; }
        .tl-item h3 { font-family: 'Chakra Petch', sans-serif; font-size: 17px; margin: 4px 0 2px; }
        .tl-org { color: var(--muted); font-size: 14px; margin-bottom: 10px; }
        .tl-item ul { list-style: none; }
        .tl-item li { color: var(--muted); font-size: 14px; padding-left: 16px; position: relative; margin-bottom: 5px; }
        .tl-item li::before { content: "▸"; position: absolute; left: 0; color: var(--accent); font-size: 11px; top: 3px; }

        /* ---- Contact ---- */
        .contact-grid { display: grid; grid-template-columns: 1fr; gap: 40px; }
        @media (min-width: 860px) { .contact-grid { grid-template-columns: 1fr 1fr; } }
        .contact-copy p { color: var(--muted); margin-bottom: 22px; }
        .contact-links { display: flex; flex-direction: column; gap: 12px; }
        .contact-link {
          display: flex; align-items: center; gap: 12px;
          font-family: 'IBM Plex Mono', monospace; font-size: 14px;
          color: var(--text); text-decoration: none;
          padding: 12px 16px; background: var(--panel);
          border: 1px solid var(--line); border-radius: 4px;
          transition: border-color .2s, transform .2s;
        }
        .contact-link:hover, .contact-link:focus-visible { border-color: var(--accent); transform: translateX(4px); }
        .contact-link .k { color: var(--amber); font-size: 12px; min-width: 74px; }

        .field { margin-bottom: 16px; }
        .field label {
          display: block; font-family: 'IBM Plex Mono', monospace;
          font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--muted); margin-bottom: 7px;
        }
        .field input, .field textarea {
          width: 100%; background: var(--panel);
          border: 1px solid var(--line); border-radius: 4px;
          color: var(--text); font: 400 15px 'Inter', sans-serif;
          padding: 12px 14px; outline: none;
          transition: border-color .2s, box-shadow .2s;
        }
        .field input:focus, .field textarea:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(59,227,255,0.12);
        }
        .field.err input, .field.err textarea {
          border-color: #FF6B6B;
          box-shadow: 0 0 0 3px rgba(255,107,107,0.12);
        }
        .field .msg { color: #FF6B6B; font-size: 12px; margin-top: 6px; }
        .sent-box {
          border: 1px solid var(--accent); background: rgba(59,227,255,0.06);
          border-radius: 4px; padding: 28px; text-align: center;
          font-family: 'Chakra Petch', sans-serif;
        }
        .sent-box .mono { display: block; color: var(--muted); font-size: 12px; margin-top: 8px; }

        /* ---- Footer ---- */
        footer {
          border-top: 1px solid var(--line);
          padding: 26px 0; text-align: center;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px; color: var(--muted); letter-spacing: 0.08em;
        }
        footer .on { color: var(--accent); }

        /* ---- Focus visibility & reduced motion ---- */
        :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .scanline, .particle, .tl-dot.now::after { animation: none !important; }
          .rv { opacity: 1; transform: none; transition: none; }
          * { transition-duration: 0.01ms !important; }
        }
      `}</style>

      {/* ============ Nav ============ */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="brand display" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            MUTAZ<b>.</b>EISSA
          </div>
          <div className="nav-links">
            {NAV.map((n) => (
              <button key={n.id} className="nav-link" onClick={() => scrollTo(n.id)}>
                {n.label}
              </button>
            ))}
          </div>
          <button
            className={`burger ${menuOpen ? "open" : ""}`}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span /><span />
          </button>
        </div>
        {menuOpen && (
          <div className="mobile-menu">
            {NAV.map((n) => (
              <button key={n.id} className="nav-link" onClick={() => scrollTo(n.id)}>
                {n.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ============ Hero ============ */}
      <header className="hero">
        <div className="hero-grid" />
        <div className="scanline" />
        {particles.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: p.left, top: p.top,
              width: p.size, height: p.size,
              animationDelay: p.delay, animationDuration: p.dur,
            }}
          />
        ))}
        <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
          <div className="hero-meta">
            <span><span className="on">●</span> AVAILABLE FOR PROJECTS</span>
            <span>LOC: KHARTOUM, SD (+249)</span>
            <span>MODE: FULL-STACK / MOBILE</span>
          </div>
          <h1>
            Building health-tech &<br />
            mobile products, <span className="hl">end to end</span>.
          </h1>
          <p className="hero-sub">
            I'm <b>Mutaz Eissa</b> — a Flutter & full-stack developer with <b>4+ years</b> of experience
            shipping cross-platform apps and cloud systems. From medical imaging platforms to social
            apps, I take products from <b>requirements to deployment</b>, solo when needed.
          </p>
          <div className="cta-row">
            <button className="btn btn-solid" onClick={() => scrollTo("projects")}>VIEW WORK</button>
            <button className="btn btn-ghost" onClick={() => scrollTo("contact")}>CONTACT ME</button>
          </div>
        </div>
      </header>

      {/* ============ About ============ */}
      <section id="about">
        <div className="wrap">
          <div className="rv">
            <Eyebrow tag="(0010,0010)">About</Eyebrow>
            <h2 className="h2">The full lifecycle, one developer.</h2>
          </div>
          <div className="about-grid">
            <div className="about-copy rv">
              <p>
                I'm a deadline-driven developer from Khartoum who likes owning problems whole:
                gathering requirements, designing the architecture, writing the code, deploying
                the infrastructure, and supporting what ships.
              </p>
              <p>
                My current focus is <b>healthcare technology</b> — I'm the sole developer of a
                cloud teleradiology platform connecting medical centers with radiologists,
                covering everything from <b>DICOM ingestion pipelines</b> to a React viewer
                front-end and Google Cloud infrastructure.
              </p>
              <p>
                Before that: 6+ Flutter apps across social media, IoT, marketplaces and health,
                plus years of hands-on systems work that taught me how software behaves in the
                real world — on real hardware, on unreliable networks, for real users.
              </p>
            </div>
            <div className="focus-grid rv">
              {FOCUS_AREAS.map((f) => (
                <div className="focus-card" key={f.title}>
                  <div className="ic">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ Skills ============ */}
      <section id="skills">
        <div className="wrap">
          <div className="rv">
            <Eyebrow tag="(0018,1020)">Skills</Eyebrow>
            <h2 className="h2">Tech stack</h2>
          </div>
          <div className="filter-row rv">
            <button className={`chip ${filter === "all" ? "on" : ""}`} onClick={() => setFilter("all")}>
              all
            </button>
            {SKILL_GROUPS.map((g) => (
              <button
                key={g.key}
                className={`chip ${filter === g.key ? "on" : ""}`}
                onClick={() => setFilter(g.key)}
              >
                {g.label.toLowerCase()}
              </button>
            ))}
          </div>
          <div className="rv">
            {visibleGroups.map((g) => (
              <div className="skill-group" key={g.key}>
                <h3>{g.label}</h3>
                <div className="badge-row">
                  {g.skills.map((s) => (
                    <span className="badge" key={s}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Services ============ */}
      <section id="services">
        <div className="wrap">
          <div className="rv">
            <Eyebrow tag="(0008,0060)">Services</Eyebrow>
            <h2 className="h2">What I can do for you</h2>
          </div>
          <div className="svc-grid">
            {SERVICES.map((s) => (
              <div className="svc-card rv" key={s.title}>
                <div className="ic">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Projects ============ */}
      <section id="projects">
        <div className="wrap">
          <div className="rv">
            <Eyebrow tag="(0008,1030)">Projects</Eyebrow>
            <h2 className="h2">Featured work</h2>
          </div>
          <div className="proj-grid">
            {PROJECTS.map((p) => (
              <Roi key={p.name} className={`proj-card rv ${p.featured ? "featured" : ""}`}>
                {p.img && (
                  <div className="proj-img-wrap">
                    <img className="proj-img" src={p.img} alt={`${p.name} screenshot`} loading="lazy" />
                  </div>
                )}
                <span className="proj-tag">{p.tag}</span>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="stack-row">
                  {p.stack.map((s) => (
                    <span className="stack-tag" key={s}>{s}</span>
                  ))}
                </div>
                <div className="proj-links">
                  <a className="proj-link" href={p.live} target="_blank" rel="noreferrer">LIVE DEMO ↗</a>
                  <a className="proj-link" href={p.code} target="_blank" rel="noreferrer">GITHUB ↗</a>
                </div>
              </Roi>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Experience ============ */}
      <section id="experience">
        <div className="wrap">
          <div className="rv">
            <Eyebrow tag="(0008,0020)">Experience</Eyebrow>
            <h2 className="h2">Career timeline</h2>
          </div>
          <div className="tl">
            {TIMELINE.map((t) => (
              <div className="tl-item rv" key={t.role + t.dates}>
                <span className={`tl-dot ${t.current ? "now" : ""}`} />
                <span className="tl-dates">{t.dates}</span>
                <h3>{t.role}</h3>
                <div className="tl-org">{t.org}</div>
                <ul>
                  {t.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Contact ============ */}
      <section id="contact">
        <div className="wrap">
          <div className="rv">
            <Eyebrow tag="(0008,0090)">Contact</Eyebrow>
            <h2 className="h2">Let's build something.</h2>
          </div>
          <div className="contact-grid">
            <div className="contact-copy rv">
              <p>
                Open to freelance projects, contract roles and collaborations — especially in
                health-tech, mobile and full-stack systems. I usually reply within a day.
              </p>
              <div className="contact-links">
                <a className="contact-link" href="mailto:azizaalrhman@gmail.com">
                  <span className="k">EMAIL</span> azizaalrhman@gmail.com
                </a>
                <a className="contact-link" href="https://github.com/moatz286" target="_blank" rel="noreferrer">
                  <span className="k">GITHUB</span> github.com/moatz286
                </a>
                <a className="contact-link" href="https://linkedin.com/in/mutaz-abd-alrhman-3ab086191" target="_blank" rel="noreferrer">
                  <span className="k">LINKEDIN</span> /in/mutaz-abd-alrhman
                </a>
                <a className="contact-link" href="https://www.twitter.com/Mutaz_Gabsha" target="_blank" rel="noreferrer">
                  <span className="k">TWITTER</span> @Mutaz_Gabsha
                </a>
                <a className="contact-link" href="https://www.facebook.com/moatz286/" target="_blank" rel="noreferrer">
                  <span className="k">FACEBOOK</span> /moatz286
                </a>
                <a className="contact-link" href="tel:+249905924389">
                  <span className="k">PHONE</span> +249 905 924 389
                </a>
              </div>
            </div>
            <div className="rv">
              {sent ? (
                <Roi className="sent-box">
                  Message received — thank you!
                  <span className="mono">STATUS: TRANSMITTED · I'll get back to you shortly.</span>
                </Roi>
              ) : (
                <div>
                  <div className={`field ${errors.name ? "err" : ""}`}>
                    <label htmlFor="f-name">Name</label>
                    <input
                      id="f-name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                    />
                    {errors.name && <div className="msg">{errors.name}</div>}
                  </div>
                  <div className={`field ${errors.email ? "err" : ""}`}>
                    <label htmlFor="f-email">Email</label>
                    <input
                      id="f-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                    />
                    {errors.email && <div className="msg">{errors.email}</div>}
                  </div>
                  <div className={`field ${errors.message ? "err" : ""}`}>
                    <label htmlFor="f-msg">Message</label>
                    <textarea
                      id="f-msg"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your project…"
                    />
                    {errors.message && <div className="msg">{errors.message}</div>}
                  </div>
                  <button className="btn btn-solid" onClick={submitForm}>SEND MESSAGE</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============ Footer ============ */}
      <footer>
        © {new Date().getFullYear()} MUTAZ EISSA · BUILT WITH REACT <span className="on">·</span> KHARTOUM → THE CLOUD
      </footer>
    </div>
  );
}
