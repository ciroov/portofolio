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
    backgroundColor: "#080908",
    secondaryBackground: "#101210",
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
    heading: "Building Digital Experiences Through Bots & Code.",
    ctaPrimary: "Explore Projects",
    ctaSecondary: "Contact Me",
    terminalMission: "Build useful bots, APIs, and tools."
  },
  about: {
    title: "About Me",
    paragraphs: [
      "Saya adalah seorang Bot Developer yang memulai perjalanan programming sejak 2021. Berfokus pada pengembangan WhatsApp Bot dan Telegram Bot, serta terus memperluas kemampuan di bidang backend development dan web development.",
      "Saya senang membangun project digital, mengembangkan sistem otomatisasi, dan menciptakan solusi yang dapat digunakan banyak orang."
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
    { year: "2021", title: "Started Development", description: "Memulai perjalanan programming dengan mengembangkan WhatsApp Bot dan Telegram Bot.", enabled: true },
    { year: "Growth", title: "Bot Development & Expansion", description: "Mulai memperluas kemampuan dalam backend development, API, dan web development sambil tetap berfokus pada pengembangan bot.", enabled: true },
    { year: "Product", title: "Alice Assistant — Product Development", description: "Membangun dan mengembangkan Alice Assistant hingga memiliki lebih dari 400 pengguna license.", enabled: true },
    { year: "Present", title: "Continuous Development", description: "Terus mengembangkan berbagai project digital, bot, API, dan layanan berbasis web.", enabled: true }
  ],
  achievements: [
    { number: 400, suffix: "+", title: "Licensed Users", description: "Alice Assistant has reached more than 400 licensed users.", enabled: true }
  ],
  // Layanan awal = saran; ubah / matikan lewat enabled.
  services: [
    { name: "Bot Development", description: "Pengembangan WhatsApp Bot dan Telegram Bot.", icon: "bot", enabled: true },
    { name: "REST API Development", description: "Pembuatan layanan REST API untuk aplikasi dan bot.", icon: "server", enabled: true },
    { name: "Web Development", description: "Pembuatan website dan dashboard berbasis web.", icon: "layout", enabled: true }
  ],
  testimonials: [], // { name, role, text, enabled } — kosong agar tidak ada testimoni palsu
  contact: {
    heading: "Let's Build Something Together.",
    description: "Have a project in mind? Let's connect and create something useful."
  },
  footer: { credit: "Designed & Developed by xyroorynzz." }
};
