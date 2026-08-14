/* ---------- Projects data (from CV) ----------
   Projects with a `slug` have a full in-app case-study page
   (see ProjectDetail.jsx), reachable at #/project/<slug>. */

export const PROJECTS = [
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
    img: "img/portfolio/back-in-249-1.png",
    live: "https://back-in-249.web.app",
    code: "https://github.com/moatz286",
  },
  {
    name: "Shifa — Healthcare App",
    tag: "(0008,1030) HEALTH",
    desc: "Connects patients with medical services: appointment booking, patient profiles and real-time notifications via Firebase Cloud Messaging.",
    stack: ["Flutter", "Firebase", "FCM"],
    img: "img/portfolio/shifa-3.jpg",
    code: "https://github.com/moatz286",
    slug: "shifa",
    category: "Mobile Development",
    client: "Fathi Mohammed",
    date: "09 June, 2021",
    detailDesc:
      "Shifa is an online pharmacy Android application developed with Flutter, using Provider for state management, Firebase for user authentication, Firestore as the database, and Google Maps for location features.",
    gallery: [
      "img/portfolio/shifa-1.jpg",
      "img/portfolio/shifa-2.jpg",
      "img/portfolio/shifa-3.jpg",
      "img/portfolio/shifa-4.jpg",
      "img/portfolio/shifa-5.jpg",
      "img/portfolio/shifa-6.jpg",
    ],
  },
  {
    name: "Sa3i — Service Marketplace",
    tag: "(0008,1030) MARKETPLACE",
    desc: "Marketplace linking users with local service providers — Node.js/Express API for listings and bookings, with secure multi-role Firebase Auth.",
    stack: ["Flutter", "Node.js", "Express", "Firebase"],
    img: "img/portfolio/sa3i-1.png",
    code: "https://github.com/moatz286",
    slug: "sa3i",
    category: "Mobile Development",
    client: "Al Sa3i E-Commerce",
    date: "24 December, 2020",
    detailDesc:
      "Sa3i is an e-commerce Android application for online shopping, developed with Flutter using Provider for state management, Firebase for user authentication, and Google Maps for delivery locations.",
    gallery: [
      "img/portfolio/sa3i-1.png",
      "img/portfolio/sa3i-2.jpg",
      "img/portfolio/sa3i-3.jpg",
      "img/portfolio/sa3i-4.jpg",
      "img/portfolio/sa3i-5.jpg",
    ],
  },
  {
    name: "Smart Home Controller",
    tag: "(0008,1030) IOT",
    desc: "Remote monitoring & control of smart home devices: biometric login, per-device panels, dashboard and an energy usage tracker.",
    stack: ["Flutter", "Firebase RTDB", "IoT"],
    img: "img/portfolio/smart-home-1.png",
    code: "https://github.com/moatz286",
    slug: "smart-home",
    category: "Mobile Development",
    client: "Personal initiative",
    date: "06 April, 2025",
    detailDesc:
      "A Flutter app with a Firebase back-end for managing residential automation: biometric (Face ID) login, a home dashboard, per-device control panels, configurable settings and an energy usage tracker.",
    gallery: [
      { src: "img/portfolio/smart-home-1.png", caption: "Face ID login" },
      { src: "img/portfolio/smart-home-2.png", caption: "Home dashboard" },
      { src: "img/portfolio/smart-home-3.png", caption: "Device selection" },
      { src: "img/portfolio/smart-home-4.png", caption: "Settings" },
      { src: "img/portfolio/smart-home-5.png", caption: "Energy usage" },
    ],
  },
  {
    name: "Farhati",
    tag: "(0008,1030) MOBILE",
    desc: "Mobile app built with Flutter — one of my earlier client deliveries. Full details and screenshots on the project page.",
    stack: ["Flutter", "Firebase"],
    img: "img/portfolio/farhati-1.jpg",
    code: "https://github.com/moatz286",
    slug: "farhati",
    category: "Mobile Development",
    client: "Jaffar Ahmed",
    date: "03 April, 2022",
    detailDesc:
      "Farhati is an Android application for booking and reserving event halls, built with Flutter, Provider for state management, Firebase for authentication and Firestore as the database.",
    gallery: [
      "img/portfolio/farhati-1.jpg",
      "img/portfolio/farhati-2.jpg",
      "img/portfolio/farhati-3.jpg",
    ],
  },
  {
    name: "Ash's Store",
    tag: "(0008,1030) WEB",
    desc: "E-commerce storefront built as a full-stack web project — product listings, browsing and ordering flow.",
    stack: ["Web", "Full-Stack"],
    img: "img/portfolio/ash-store-1.jpg",
    code: "https://github.com/moatz286",
    slug: "ash-store",
    category: "Web Development",
    client: "Ash's Store Florist & Gift Shop",
    date: "26 July, 2022",
    detailDesc:
      "Ash's Store is a web-based e-commerce system built with Express.js on the back-end and React.js with SASS on the front-end, backed by a MySQL database.",
    gallery: [
      "img/portfolio/ash-store-1.jpg",
      "img/portfolio/ash-store-2.png",
      "img/portfolio/ash-store-3.png",
      "img/portfolio/ash-store-4.png",
    ],
  },
  {
    name: "Arabic Gate",
    tag: "(0008,1030) WEB",
    desc: "Web platform project — details and visuals on the project page.",
    stack: ["Web", "Full-Stack"],
    img: "img/portfolio/arabic-gate-1.jpeg",
    code: "https://github.com/moatz286",
    slug: "arabic-gate",
    category: "Web Development",
    client: "Doaa' Mohammed",
    date: "12 March, 2022",
    detailDesc:
      "Arabic Gate is a platform for learning Arabic, built with HTML, CSS and JavaScript on the front-end and PHP on the back-end, backed by a MySQL database.",
    gallery: [
      "img/portfolio/arabic-gate-1.jpeg",
      "img/portfolio/arabic-gate-2.png",
      "img/portfolio/arabic-gate-3.png",
      "img/portfolio/arabic-gate-4.png",
      "img/portfolio/arabic-gate-5.png",
      "img/portfolio/arabic-gate-6.png",
    ],
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
