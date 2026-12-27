/* ---------- Projects data (from CV) ----------
   Projects with a `slug` have a full in-app case-study page
   (see ProjectDetail.jsx), reachable at #/project/<slug>.
   `live` is the public site, `code` a public repository, and `links`
   any extra buttons such as app-store pages. Omit what does not exist. */

export const PROJECTS = [
  {
    name: "Sudarad — Teleradiology Platform",
    tag: "(0008,1030) FLAGSHIP",
    desc: "Cloud platform connecting medical centers with radiologists: DICOM ingestion from multiple scanner types, secure OHIF-based image viewing, chunked background uploads and role-based workflows.",
    stack: ["React", "TypeScript", "NestJS", "PostgreSQL", "Flutter", "GCP", "Terraform", "DICOM"],
    img: "img/portfolio/sudarad-1.jpg",
    live: "https://sudarad.io",
    featured: true,
    slug: "sudarad",
    category: "Full-Stack Health-Tech",
    client: "Own product",
    date: "2024 — Present",
    detailDesc:
      "Sudarad lets medical centers in Sudan send scans to radiologists and get reports back online. I build the whole stack: a React and TypeScript web app with a dashboard for each role, a NestJS API on PostgreSQL, a Flutter Android app, and Google Cloud infrastructure managed with Terraform. Centers upload DICOM studies in chunks or through an on-site agent, radiologists claim and read them in the OHIF viewer, and the platform handles reporting, turnaround deadlines, payments and radiologist payouts.",
    gallery: [{ src: "img/portfolio/sudarad-1.jpg", caption: "sudarad.io" }],
  },
  {
    name: "RADIUS Billing — Internet Vouchers",
    tag: "(0008,1030) ISP / BILLING",
    desc: "Multi-tenant platform for ISPs and hotspot operators to sell prepaid internet vouchers, with a web portal and a Flutter point-of-sale app for resellers. In active development.",
    stack: ["NestJS", "Next.js", "Flutter", "PostgreSQL", "Redis", "FreeRADIUS", "Terraform"],
    slug: "radius-billing",
    category: "Full-Stack & Networking",
    client: "Own product",
    date: "2026 — In development",
    detailDesc:
      "A prepaid internet billing platform. Providers create plans and vouchers, resellers sell from a prepaid wallet, and FreeRADIUS signs users in on MikroTik routers and enforces their time and data limits. Background workers handle voucher expiry, usage reports and live disconnects, and payment receipts are read with OCR. Resellers use a Flutter Android app to sell and print vouchers on a Bluetooth printer, run cash shifts and top up their wallet, with safeguards against charging twice on a poor connection. The backend is NestJS on PostgreSQL and Redis, the web portal is Next.js, and the Google Cloud infrastructure is defined in Terraform.",
  },
  {
    name: "SudaCare — Patient & Technician Apps",
    tag: "(0008,1030) HEALTH",
    desc: "Two Flutter apps: one for patients to view their scans and reports, and one for technicians to manage home visits. In active development.",
    stack: ["Flutter", "Riverpod", "NestJS", "PostgreSQL", "GCP"],
    slug: "sudacare",
    category: "Mobile & Back-End Development",
    client: "Own product",
    date: "2026 — In development",
    detailDesc:
      "SudaCare is a pair of Flutter apps. In the patient app, people sign in with a phone code to follow their imaging studies, see key images and download the finished report once their center releases it, in Arabic or English. In the technician app, home-visit technicians submit their documents for review, set their availability, accept or decline ultrasound and catheter jobs, and upload results. The patient app connects to the Sudarad platform, and the technician app to a separate NestJS service for patient identity and consent, with encrypted identifiers and an access audit log.",
  },
  {
    name: "Back in 249",
    tag: "(0008,1030) SOCIAL",
    desc: "Image-sharing social app for the Sudanese diaspora — scrollable feed, uploads, auth and search, tuned for performance and a clean UX.",
    stack: ["Flutter", "Riverpod", "Firebase"],
    img: "img/portfolio/back-in-249-cover.jpg",
    imgPosition: "center",
    live: "https://back-in-249.web.app",
    code: "https://github.com/moatz286/back-in-249",
    links: [
      { label: "GOOGLE PLAY", href: "https://play.google.com/store/apps/details?id=com.t2h2soft.back_in_249" },
      { label: "TESTFLIGHT", href: "https://testflight.apple.com/join/9J1eTnfS" },
    ],
    slug: "back-in-249",
    category: "Mobile Development",
    client: "Own product",
    date: "March 2024 — Present",
    detailDesc:
      "Back in 249 is a social app where Sudanese people share photos and memories of home. It has a feed that can be filtered by place and date, an interactive map, profiles and following, reactions, search and push notifications, in Arabic and English. Built with Flutter and Riverpod on Firebase, it is on Google Play, with the iOS version in TestFlight. The current design pairs a Khartoum skyline logo with a teal and sand palette, and hand-drawn Sudanese doodles in the app background.",
    gallery: [
      { src: "img/portfolio/back-in-249-2.jpg", caption: "Feed" },
      { src: "img/portfolio/back-in-249-6.jpg", caption: "Search" },
      { src: "img/portfolio/back-in-249-3.jpg", caption: "Profile" },
      { src: "img/portfolio/back-in-249-5.jpg", caption: "New memory" },
      { src: "img/portfolio/back-in-249-7.jpg", caption: "Reactions", position: "bottom" },
      { src: "img/portfolio/back-in-249-4.jpg", caption: "Notifications" },
    ],
  },
  {
    name: "Shifa — Online Pharmacy",
    tag: "(0008,1030) HEALTH",
    desc: "Online pharmacy app: find the medicine you need and have it delivered to your door, with an Arabic interface throughout.",
    stack: ["Flutter", "Firebase", "Google Maps"],
    img: "img/portfolio/shifa-3.jpg",
    slug: "shifa",
    category: "Mobile Development",
    client: "Fathi Mohammed",
    date: "09 June, 2021",
    detailDesc:
      "Shifa is an online pharmacy Android application developed with Flutter, using Firebase for user authentication and Google Maps for location features.",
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
    name: "Sa3i — Online Shopping",
    tag: "(0008,1030) E-COMMERCE",
    desc: "Shopping app with product categories, search, new releases, offers, favourites and a cart, with separate buyer and seller screens.",
    stack: ["Flutter", "Provider"],
    img: "img/portfolio/sa3i-2.jpg",
    slug: "sa3i",
    category: "Mobile Development",
    client: "Al Sa3i E-Commerce",
    date: "2021",
    detailDesc:
      "Sa3i is an e-commerce Android application for online shopping, developed with Flutter, using Provider for state management. Buyers browse categories, new releases and offers, save favourites and fill a cart, and sellers have their own store and product screens. Sign-in and sign-up are available in English and Arabic.",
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
    desc: "Remote monitoring & control of smart home devices: biometric login, per-device panels and an energy usage tracker, talking to ESP32 hardware and sensors.",
    stack: ["Flutter", "Firebase RTDB", "ESP32", "IoT"],
    img: "img/portfolio/smart-home-2.png",
    slug: "smart-home",
    category: "Mobile Development",
    client: "Personal initiative",
    date: "06 April, 2025",
    detailDesc:
      "A Flutter app with a Firebase back-end for managing residential automation: biometric (Face ID) login, a home dashboard, per-device control panels, configurable settings and an energy usage tracker. The app talks through Firebase to an ESP32 that drives lights and a fan and reads motion, water and distance sensors, with an ESP32-CAM for monitoring.",
    gallery: [
      { src: "img/portfolio/smart-home-1.png", caption: "Face ID login" },
      { src: "img/portfolio/smart-home-2.png", caption: "Home dashboard" },
      { src: "img/portfolio/smart-home-3.png", caption: "Device selection" },
      { src: "img/portfolio/smart-home-4.png", caption: "Settings" },
      { src: "img/portfolio/smart-home-5.png", caption: "Energy usage" },
    ],
  },
  {
    name: "Phobia Diagnostics",
    tag: "(0008,1030) HEALTH",
    desc: "Health app to support phobia diagnosis and recovery, with separate sign-in for patients and doctors.",
    stack: ["Flutter", "Firebase", "Firestore"],
    slug: "phobia-diagnostics",
    category: "Mobile Development",
    date: "2022",
    detailDesc:
      "Phobia Diagnostics is a health app designed to support the diagnosis of phobias and recovery from them. Patients and doctors sign in separately, and patients have a dedicated diagnosis screen. It uses Firebase, with Firestore as the database.",
  },
  {
    name: "Farhati",
    tag: "(0008,1030) MOBILE",
    desc: "Booking app for wedding and event halls: browse venues, reserve a date and review past bookings, in Arabic.",
    stack: ["Flutter", "Firebase"],
    img: "img/portfolio/farhati-1.jpg",
    code: "https://github.com/moatz286/farhati",
    slug: "farhati",
    category: "Mobile Development",
    client: "Jaffar Ahmed",
    date: "03 April, 2022",
    detailDesc:
      "Farhati is an Android application for booking and reserving event halls, built with Flutter, using Provider for state management and Firebase for authentication.",
    gallery: [
      "img/portfolio/farhati-1.jpg",
      "img/portfolio/farhati-2.jpg",
      "img/portfolio/farhati-3.jpg",
    ],
  },
  {
    name: "Ash's Store",
    tag: "(0008,1030) WEB",
    desc: "Online store for a florist and gift shop — product listings, browsing and ordering, with a React front-end and an Express API.",
    stack: ["React", "SASS", "Express", "MySQL"],
    img: "img/portfolio/ash-store-1.jpg",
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
    desc: "Arabic-learning platform with a hand-built front-end and a PHP and MySQL back-end.",
    stack: ["PHP", "MySQL", "JavaScript"],
    img: "img/portfolio/arabic-gate-1.jpeg",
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
