/* ==========================================================
   config.js — SATU-SATUNYA file yang perlu Anda edit.
   File ini PUBLIK: jangan simpan API key, token, atau password.
   Kosongkan (""/null) sebuah URL untuk menyembunyikan tombolnya.
   ========================================================== */
window.SITE_CONFIG = {
  personal: {
    name: "xyroorynzz",
    username: "xyroorynzz",
    profession: "Bot Developer",
    tagline: "Developing a Bot Project",
    description: "Bot Developer yang berfokus pada pengembangan WhatsApp Bot, Telegram Bot, REST API, dan berbagai solusi digital.",
    location: "Indonesia, Banten",
    email: "xyroorynzz@gmail.com",
    phone: "",
    profileInitial: "XY",
    started: "2021",
    availabilityStatus: "AVAILABLE FOR PROJECTS",
    copyright: { year: "auto", text: "All Rights Reserved." } // year: "auto" atau angka, mis. 2026
  },
  social: {
    github: "https://github.com/ciroov",
    telegram: "https://t.me/xyroorynzz",
    instagram: "https://instagram.com/xyroorynzz_",
    whatsapp: "https://wa.me/6285135441066",
    email: "xyroorynzz@gmail.com",
    website: ""
  },
  website: {
    websiteTitle: "xyroorynzz — Bot Developer",
    websiteDescription: "Portfolio xyroorynzz, Bot Developer dari Indonesia.",
    websiteUrl: "",
    language: "id",
    favicon: "assets/icons/favicon.svg",
    logo: "",                       // kosong = pakai inisial
    theme: "dark",
    seoTitle: "xyroorynzz — Bot Developer | WhatsApp Bot, Telegram Bot & REST API",
    seoDescription: "Bot Developer asal Banten, Indonesia. Mengembangkan WhatsApp Bot, Telegram Bot, REST API, dan solusi digital.",
    ogImage: ""
  },
  theme: {
    primaryColor: "#B6FF35",
    accentColor: "#B6FF35",
    backgroundColor: "#050505",
    secondaryBackground: "#0b0d0b",
    primaryText: "#F5F5F5",
    secondaryText: "#929892",
    borderColor: "rgba(255,255,255,0.08)"
  },
  display: {
    showAbout: true, showSkills: true, showProjects: true, showExperience: true,
    showAchievements: true, showServices: true, showTestimonials: false,
    showContact: true, showAvailabilityBadge: true, showBackToTop: true
  },
  hero: {
    greeting: "< Hello, I'm />",
    ctaPrimary: "View My Work",
    ctaSecondary: "Contact Me",
    terminalMission: "Build useful bots, APIs, and tools."
  },
  about: {
    title: "About Me",
    headline: "I'm xyroorynzz, a bot developer who values {automation} and {reliability}.",
    paragraphs: [
      "Saya adalah seorang Bot Developer yang memulai perjalanan programming sejak 2021. Berfokus pada pengembangan WhatsApp Bot dan Telegram Bot, serta terus memperluas kemampuan di bidang backend development dan web development.",
      "Saya senang membangun project digital, mengembangkan sistem otomatisasi, dan menciptakan solusi yang dapat digunakan banyak orang."
    ],
    avatar: "", // path foto/logo, mis. "assets/images/avatar.png"; kosong = inisial
    stats: [ // number: "years" (otomatis dari personal.started), "projects" (jumlah project aktif), atau angka
      { icon: "terminal", number: "years", suffix: "+", label: "Years Coding" },
      { icon: "code", number: "projects", suffix: "", label: "Featured Projects" },
      { icon: "users", number: "400", suffix: "+", label: "Licensed Users" }
    ]
  },
  skills: [
    { name: "JavaScript", category: "Language", icon: "code", enabled: true },
    { name: "Node.js", category: "Runtime", icon: "server", enabled: true },
    { name: "HTML", category: "Frontend", icon: "layout", enabled: true },
    { name: "CSS", category: "Frontend", icon: "layout", enabled: true },
    { name: "React.js", category: "Frontend", icon: "code", enabled: true },
    { name: "Express.js", category: "Backend", icon: "server", enabled: true },
    { name: "Baileys", category: "WhatsApp Bot", icon: "bot", enabled: true },
    { name: "Telegram Bot API", category: "Telegram Bot", icon: "bot", enabled: true },
    { name: "Git & GitHub", category: "Tools", icon: "git", enabled: true },
    { name: "Vercel", category: "Deployment", icon: "cloud", enabled: true }
  ],
  projects: [
    { id: "alice-assistant", name: "Alice Assistant", category: "WhatsApp Bot",
      description: "WhatsApp Bot yang dikembangkan menggunakan Node.js dan Baileys dengan berbagai fitur dan sistem otomatisasi.",
      thumbnail: "", technologies: ["JavaScript", "Node.js", "Baileys"], githubUrl: "", demoUrl: "", featured: true, enabled: true, status: "Active" },
    { id: "licwbot", name: "LICWBot", category: "Telegram Bot",
      description: "Telegram Bot dengan berbagai fitur downloader, utilities, dan tools.",
      thumbnail: "", technologies: ["JavaScript", "Node.js", "Telegram Bot API"], githubUrl: "", demoUrl: "", featured: true, enabled: true, status: "Active" },
    { id: "restapi", name: "RestAPI", category: "API Development",
      description: "Layanan REST API untuk mendukung berbagai kebutuhan pengembangan aplikasi dan bot.",
      thumbnail: "", technologies: ["JavaScript", "Node.js", "Express.js"], githubUrl: "", demoUrl: "", featured: true, enabled: true, status: "Active" },
    { id: "alice-dashboard", name: "Alice Dashboard", category: "Web Application",
      description: "Dashboard web untuk pengelolaan dan monitoring ekosistem Alice.",
      thumbnail: "", technologies: ["HTML", "CSS", "JavaScript"], githubUrl: "", demoUrl: "", featured: true, enabled: true, status: "Active" },
    { id: "alice-api-docs", name: "Alice API Documentation", category: "Documentation",
      description: "Dokumentasi API yang menyajikan informasi endpoint dan panduan penggunaan layanan API.",
      thumbnail: "", technologies: ["HTML", "CSS", "JavaScript"], githubUrl: "", demoUrl: "", featured: true, enabled: true, status: "Active" }
  ],
  experience: [
    { year: "2021", title: "Started Development", subtitle: "Bot Development", icon: "code", description: "Memulai perjalanan programming dengan mengembangkan WhatsApp Bot dan Telegram Bot.", enabled: true },
    { year: "Growth", title: "Bot Development & Expansion", subtitle: "Backend & Web", icon: "server", description: "Mulai memperluas kemampuan dalam backend development, API, dan web development sambil tetap berfokus pada pengembangan bot.", enabled: true },
    { year: "Product", title: "Product Development", subtitle: "Alice Assistant", icon: "bot", description: "Membangun dan mengembangkan Alice Assistant hingga memiliki lebih dari 400 pengguna license.", enabled: true },
    { year: "Present", title: "Continuous Development", subtitle: "Alice Ecosystem", icon: "cloud", description: "Terus mengembangkan berbagai project digital, bot, API, dan layanan berbasis web.", enabled: true }
  ],
  achievements: [
    { number: 400, suffix: "+", title: "Licensed Users", description: "Alice Assistant has reached more than 400 licensed users.", enabled: true }
  ],
  // Kartu "Skills & Services" (6 kartu). Ubah / matikan lewat enabled.
  services: [
    { name: "WhatsApp Bot", description: "Bots built with Node.js and Baileys, with automation features.", icon: "bot", enabled: true },
    { name: "Telegram Bot", description: "Bots with downloader, utility, and tool features.", icon: "telegram", enabled: true },
    { name: "REST API", description: "Designing and building APIs with Express.js.", icon: "server", enabled: true },
    { name: "Backend Development", description: "Server-side logic and integrations for bots and web apps.", icon: "db", enabled: true },
    { name: "Web Development", description: "Responsive websites and dashboards in HTML, CSS, and JavaScript.", icon: "layout", enabled: true },
    { name: "Deployment", description: "Shipping projects with Git & GitHub and Vercel.", icon: "cloud", enabled: true }
  ],
  testimonials: [], // { name, role, text, enabled } — kosong agar tidak ada testimoni palsu
  contact: {
    heading: "Let's Build Something Together.",
    description: "Have a project in mind? Let's connect and create something useful.",
    projectTypes: ["WhatsApp Bot", "Telegram Bot", "REST API", "Web Development", "Other"]
  },
  footer: { credit: "Designed & Developed by xyroorynzz." }
};
