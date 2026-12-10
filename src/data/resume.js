// ─────────────────────────────────────────────────────────────
//  ALL portfolio content lives in this file.
//  Edit text here and the whole site updates.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Jayson Rusia",
  firstName: "Jayson",
  lastName: "Rusia",
  initials: "JR",
  role: "Software Engineer",
  location: "Botolan, Zambales, PH",
  timezone: "Asia/Manila",
  availability: "Available for work",
  email: "ex667ajuywex@gmail.com",
  phone: "+63 954 466 2685",
  // Résumé PDF - lives in /public. Replace the file to update it (keep the same name),
  // or set this to "" to hide the download buttons and fall back to "request by email".
  resumeUrl: "/Jayson_Rusia_Resume.pdf",
  resumeFileName: "Jayson_Rusia_Resume.pdf",
  // Optional: add links (leave "" to hide)
  socials: {
    github: "",
    linkedin: "",
  },
};

// Projects section (3D carousel). Each demo lives in /projects/<slug>/ and deploys with the site.
// Screenshots live in /public/images/projects/<slug>.jpg
export const projects = [
  {
    slug: "admin-dashboard",
    title: "Northwind Admin",
    type: "Dashboard",
    stack: ["React.js", "useMemo", "SVG charts"],
    summary:
      "A sales dashboard for an online store: KPIs with trends, an interactive revenue chart and an orders table you can search, sort, filter, page through and export.",
    highlights: [
      "Sortable, paginated table with bulk actions and CSV export",
      "Revenue chart with hover tooltip, 7 / 30 / 90 day ranges",
      "Order details drawer and a sidebar that slides in on mobile",
    ],
    accent: "#4338ca",
  },
  {
    slug: "gadget-store",
    title: "Volt Store",
    type: "E-commerce",
    stack: ["React.js", "Context", "useReducer"],
    summary:
      "An online gadget shop with filters, a slide-out cart, promo codes, free-shipping meter and a validated checkout. The cart is saved between visits.",
    highlights: [
      "Global cart state with Context and a reducer",
      "Category, price, wishlist and sort filters that combine",
      "Quick-view modal, toasts and a full checkout flow",
    ],
    accent: "#ea580c",
  },
  {
    slug: "weather-app",
    title: "Skycast",
    type: "Weather app",
    stack: ["React.js", "REST API", "Async state"],
    summary:
      "Live weather for any city using the Open-Meteo API, with search suggestions, current conditions, a 24-hour forecast and a 7-day outlook.",
    highlights: [
      "Debounced city search with keyboard navigation",
      "Loading skeletons, error states and request cancelling",
      "°C / °F toggle, my-location button and recent searches",
    ],
    accent: "#0369a1",
  },
  {
    slug: "budget-tracker",
    title: "Pocket Budget",
    type: "Finance app",
    stack: ["React.js", "useReducer", "SVG charts"],
    summary:
      "A personal budget tracker. Add income and expenses, see where the money goes with charts and keep each category inside its monthly budget.",
    highlights: [
      "Donut and bar charts drawn from scratch in SVG",
      "Monthly budgets with over-budget warnings",
      "Search, filters, undo delete and data saved on the device",
    ],
    accent: "#6d28d9",
  },
  {
    slug: "barbershop-booking",
    title: "Barbershop Booking",
    type: "Booking app",
    stack: ["React.js", "Hooks", "Forms"],
    summary:
      "An appointment booking app for a barbershop. Customers pick a service and a free time slot, fill in their details and get a booking reference.",
    highlights: [
      "Custom calendar and time slots that respect opening hours",
      "Form validation, confirmation screen and My bookings page",
      "One data file to reuse it for any salon, clinic or studio",
    ],
    accent: "#0f766e",
  },
  {
    slug: "vue-taskboard",
    title: "Taskboard",
    type: "Productivity app",
    stack: ["Vue.js 3", "Composition API", "Drag and drop"],
    summary:
      "A Kanban board for website tasks. Drag cards between columns, filter by priority, search and pick up where you left off.",
    highlights: [
      "Native drag and drop with a drop indicator between cards",
      "Shared state in a composable, saved automatically",
      "Overdue dates, progress bar and an N shortcut for new tasks",
    ],
    accent: "#15803d",
  },
  {
    slug: "driftwood-cafe",
    title: "Driftwood Coffee",
    type: "Landing page",
    stack: ["HTML5", "CSS3", "JavaScript"],
    summary:
      "A responsive website for a seaside café, built with plain HTML, CSS and JavaScript. No frameworks, no libraries.",
    highlights: [
      "Menu filtered by category and an Open now badge",
      "Reservation form with validation and a mobile menu",
      "Custom SVG illustration and scroll animations",
    ],
    accent: "#c8602d",
  },
  {
    slug: "invoice-generator",
    title: "Invoice Generator",
    type: "Tool",
    stack: ["JavaScript", "Intl API", "Print CSS"],
    summary:
      "A free invoice maker for freelancers. Fill in the form, watch the invoice update live and save it as a clean PDF.",
    highlights: [
      "Live totals with tax and discount in 4 currencies",
      "Auto-saved drafts and automatic invoice numbers",
      "Print stylesheet that outputs a clean A4 page",
    ],
    accent: "#0e7490",
  },
].map((p) => ({ ...p, demo: `/projects/${p.slug}/`, image: `/images/projects/${p.slug}.jpg` }));

// The hero line cycles (with a scramble effect) through these
export const heroRoles = [
  "Software Engineer",
  "Web Developer",
  "Frontend Developer",
  "WordPress Developer",
  "Figma-to-Code Specialist",
];

export const heroChips = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Vue.js",
  "PHP",
  "WordPress",
  "Webflow",
  "Figma",
  "Canva",
];

// Big scroll-reveal statement in the About section
export const aboutStatement =
  "I'm a BSIT graduate and Software Engineer who turns designs into fast, responsive websites and keeps them running smoothly long after launch.";

export const aboutDetails = [
  "I work across the full web stack: HTML, CSS, JavaScript and PHP, modern frameworks like React.js and Vue.js, and platforms like WordPress and Webflow.",
  "Years of customer-facing work before tech taught me to listen, communicate clearly and show up every day. I learn fast and pick up new tools quickly.",
];

// The animated "code file" in the About section
export const codeCard = {
  filename: "jayson.config.js",
  code: `const jayson = {
  role: "Software Engineer",
  based: "Botolan, Zambales, PH",
  degree: "BS Information Technology",
  core: ["HTML5", "CSS3", "JavaScript", "PHP"],
  frameworks: ["React.js", "Vue.js"],
  platforms: ["WordPress", "Webflow"],
  design: ["Figma", "Canva"],
  speaks: ["English", "Filipino"],
  openTo: ["on-site", "hybrid", "remote"],
};

export default jayson;`,
};

export const stats = [
  { value: 2, suffix: "+", label: "Years of professional experience" },
  { value: 10, suffix: "", label: "Core technologies" },
  { value: 2023, suffix: "", label: "BSIT graduate" },
  { value: 2, suffix: "", label: "Languages spoken" },
];

// Logo strip - icon keys are mapped in components/icons.jsx
export const techStrip = [
  { name: "HTML5", icon: "html" },
  { name: "CSS3", icon: "css" },
  { name: "JavaScript", icon: "js" },
  { name: "React.js", icon: "react" },
  { name: "Vue.js", icon: "vue" },
  { name: "PHP", icon: "php" },
  { name: "WordPress", icon: "wordpress" },
  { name: "Webflow", icon: "webflow" },
  { name: "Figma", icon: "figma" },
  { name: "Canva", icon: "canva" },
  { name: "Responsive", icon: "responsive" },
];

// Words that orbit in the 3D skill sphere
export const sphereSkills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Vue.js",
  "PHP",
  "WordPress",
  "Webflow",
  "Figma",
  "Canva",
  "Responsive",
  "Deployment",
  "Debugging",
  "UI Build",
  "Figma → Code",
  "Teamwork",
  "Communication",
  "Fast learner",
  "Time management",
  "English",
  "Filipino",
  "Client care",
];

// Pinned "skill showcase" - one slide per core skill
export const showcase = [
  {
    name: "HTML5",
    icon: "html",
    color: "#4c6ef5",
    text: "Semantic, accessible markup, the clean foundation every page is built on.",
  },
  {
    name: "CSS3",
    icon: "css",
    color: "#748ffc",
    text: "Responsive layouts, animation and clean styling on every screen size.",
  },
  {
    name: "JavaScript",
    icon: "js",
    color: "#a5b6fc",
    text: "Interactivity, logic and dynamic behaviour that makes a site feel alive.",
  },
  {
    name: "React.js",
    icon: "react",
    color: "#4c6ef5",
    text: "Component-based interfaces and web apps that stay fast as they grow.",
  },
  {
    name: "Vue.js",
    icon: "vue",
    color: "#748ffc",
    text: "Reactive, approachable frontends built with clean, readable components.",
  },
  {
    name: "PHP",
    icon: "php",
    color: "#a5b6fc",
    text: "Server-side logic and the engine behind WordPress themes and features.",
  },
  {
    name: "WordPress",
    icon: "wordpress",
    color: "#4c6ef5",
    text: "Custom builds and theme customization that clients can update.",
  },
  {
    name: "Webflow",
    icon: "webflow",
    color: "#748ffc",
    text: "Visually polished, CMS-driven sites marketing teams can edit themselves.",
  },
  {
    name: "Figma",
    icon: "figma",
    color: "#a5b6fc",
    text: "Reading designs precisely and turning every frame into working code.",
  },
  {
    name: "Canva",
    icon: "canva",
    color: "#748ffc",
    text: "Quick, on-brand graphics, social posts and visuals to go with the sites I build.",
  },
];

// Expertise grid
export const expertise = [
  {
    title: "Frontend Development",
    icon: "code",
    text: "Responsive, interactive interfaces built with modern HTML, CSS and JavaScript frameworks.",
    chips: [
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" },
      { name: "JavaScript", icon: "js" },
      { name: "React.js", icon: "react" },
      { name: "Vue.js", icon: "vue" },
      { name: "Responsive design", icon: "responsive" },
    ],
  },
  {
    title: "Backend & CMS",
    icon: "database",
    text: "Server-side PHP and content platforms that are easy for clients to manage.",
    chips: [
      { name: "PHP", icon: "php" },
      { name: "WordPress", icon: "wordpress" },
      { name: "Webflow", icon: "webflow" },
    ],
  },
  {
    title: "Design to Code",
    icon: "pen",
    text: "Turning Figma designs into responsive pages that match the design, plus graphics in Canva.",
    chips: [
      { name: "Figma", icon: "figma" },
      { name: "Figma-to-code", icon: "pen" },
      { name: "Canva", icon: "canva" },
    ],
  },
  {
    title: "Hosting & Ops",
    icon: "server",
    text: "Getting sites live and keeping them healthy with deployment, server panels and debugging.",
    chips: [
      { name: "Deployment", icon: "rocket" },
      { name: "Troubleshooting", icon: "wrench" },
    ],
  },
  {
    title: "Ways of Working",
    icon: "workflow",
    text: "Modern, accountable workflows that keep teams and clients in the loop.",
    chips: [
      { name: "Daily progress reporting", icon: "report" },
      { name: "Client coordination", icon: "users" },
    ],
  },
  {
    title: "Soft Skills",
    icon: "heart",
    text: "The people side of the job, built through years of customer-facing work.",
    chips: [
      { name: "Client communication", icon: "chat" },
      { name: "Customer service", icon: "heart" },
      { name: "Teamwork", icon: "users" },
      { name: "Time management", icon: "clock" },
      { name: "Fast learner", icon: "zap" },
      { name: "English · Filipino", icon: "globe" },
    ],
  },
];

// Hover-reveal services list
export const services = [
  {
    title: "Figma to Code",
    text: "Responsive pages built straight from your designs.",
    tags: ["Figma", "HTML/CSS", "JavaScript"],
  },
  {
    title: "WordPress Sites",
    text: "Custom builds and theme customization your team can update.",
    tags: ["WordPress", "PHP"],
  },
  {
    title: "React & Vue Apps",
    text: "Interactive frontends and components built to scale.",
    tags: ["React.js", "Vue.js"],
  },
  {
    title: "Webflow Builds",
    text: "Polished, CMS-driven sites with no developer needed to edit.",
    tags: ["Webflow", "CMS"],
  },
  {
    title: "Launch & Support",
    text: "Deployment, hosting setup and fast troubleshooting.",
    tags: ["Deployment", "Hosting", "Debugging"],
  },
];

export const process = [
  {
    step: "01",
    title: "Understand",
    text: "Learn what you need, who it's for, and what “done” looks like.",
  },
  {
    step: "02",
    title: "Design to code",
    text: "Figma frames become clean, responsive pages that match the design.",
  },
  {
    step: "03",
    title: "Build & test",
    text: "Features come together and get tested across devices and browsers.",
  },
  {
    step: "04",
    title: "Launch",
    text: "Deployment and server setup, then a careful check after go-live.",
  },
  {
    step: "05",
    title: "Support",
    text: "Fixes and updates, with daily progress reports so you're never guessing.",
  },
];

export const whyMe = [
  {
    title: "Design-accurate",
    text: "Your Figma, built exactly on every screen size.",
  },
  {
    title: "Production-ready",
    text: "I write code meant to stay online, not just demo well.",
  },
  {
    title: "Clear communicator",
    text: "Daily reports and straight answers, every time.",
  },
  {
    title: "Fast learner",
    text: "New stack or tool? I pick it up quickly.",
  },
];

// FAQ - edit the answers so they match how you want to work
export const faq = [
  {
    q: "Are you open to remote work?",
    a: "Yes. I'm open to on-site, hybrid and remote roles. I'm based in Botolan, Zambales, Philippines (UTC+8).",
  },
  {
    q: "What technologies do you work with?",
    a: "HTML, CSS, JavaScript, PHP, React.js, Vue.js, WordPress, Webflow, Figma and Canva, plus hosting and deployment.",
  },
  {
    q: "Can you build from my Figma designs?",
    a: "Yes. Turning Figma designs into responsive pages that match the design is one of my core strengths.",
  },
  {
    q: "Can you work on an existing website?",
    a: "Yes. I'm comfortable picking up existing WordPress, Webflow and custom sites to fix issues, make updates and keep them running.",
  },
  {
    q: "How do you keep teams updated?",
    a: "I send daily progress reports covering what was done and the time spent, so everyone knows where things stand.",
  },
];
