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
];

// Big scroll-reveal statement in the About section
export const aboutStatement =
  "I'm a BSIT graduate and Software Engineer who turns designs into fast, responsive websites and keeps them running smoothly long after launch.";

export const aboutDetails = [
  "I work across the full web stack: HTML, CSS, JavaScript and PHP, modern frameworks like React.js and Vue.js, and platforms like WordPress and Webflow.",
  "Years of customer-facing work before tech taught me to listen, communicate clearly and show up every day. I learn fast and I'm comfortable with AI-assisted development.",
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
  design: "Figma → pixel-perfect code",
  speaks: ["English", "Filipino"],
  openTo: ["on-site", "hybrid", "remote"],
};

export default jayson;`,
};

export const stats = [
  { value: 2, suffix: "+", label: "Years of professional experience" },
  { value: 9, suffix: "", label: "Core technologies" },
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
  { name: "Hestia CP", icon: "server" },
  { name: "Responsive", icon: "responsive" },
  { name: "AI-assisted dev", icon: "ai" },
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
  "Avada",
  "Webflow",
  "Figma",
  "Responsive",
  "Hestia CP",
  "Deployment",
  "Debugging",
  "UI Build",
  "Figma → Code",
  "AI-assisted",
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
    color: "#ff7a3d",
    text: "Semantic, accessible markup, the clean foundation every page is built on.",
  },
  {
    name: "CSS3",
    icon: "css",
    color: "#ffa94d",
    text: "Responsive layouts, animation and pixel-accurate styling on every screen size.",
  },
  {
    name: "JavaScript",
    icon: "js",
    color: "#ffd166",
    text: "Interactivity, logic and dynamic behaviour that makes a site feel alive.",
  },
  {
    name: "React.js",
    icon: "react",
    color: "#ff7a3d",
    text: "Component-based interfaces and web apps that stay fast as they grow.",
  },
  {
    name: "Vue.js",
    icon: "vue",
    color: "#ffa94d",
    text: "Reactive, approachable frontends built with clean, readable components.",
  },
  {
    name: "PHP",
    icon: "php",
    color: "#ffd166",
    text: "Server-side logic and the engine behind WordPress themes and features.",
  },
  {
    name: "WordPress",
    icon: "wordpress",
    color: "#ff7a3d",
    text: "Custom builds and theme customization (including Avada) that clients can update.",
  },
  {
    name: "Webflow",
    icon: "webflow",
    color: "#ffa94d",
    text: "Visually polished, CMS-driven sites marketing teams can edit themselves.",
  },
  {
    name: "Figma",
    icon: "figma",
    color: "#ffd166",
    text: "Reading designs precisely and turning every frame into working code.",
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
      { name: "Avada theme", icon: "layers" },
      { name: "Webflow", icon: "webflow" },
    ],
  },
  {
    title: "Design to Code",
    icon: "pen",
    text: "Turning Figma designs into pixel-accurate, responsive pages that match the design.",
    chips: [
      { name: "Figma", icon: "figma" },
      { name: "Figma-to-code", icon: "pen" },
      { name: "Pixel-accurate UI", icon: "grid" },
    ],
  },
  {
    title: "Hosting & Ops",
    icon: "server",
    text: "Getting sites live and keeping them healthy with deployment, server panels and debugging.",
    chips: [
      { name: "Hestia CP", icon: "server" },
      { name: "Deployment", icon: "rocket" },
      { name: "Troubleshooting", icon: "wrench" },
    ],
  },
  {
    title: "Ways of Working",
    icon: "workflow",
    text: "Modern, accountable workflows that keep teams and clients in the loop.",
    chips: [
      { name: "AI-assisted development", icon: "ai" },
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
    text: "Pixel-accurate, responsive pages built straight from your designs.",
    tags: ["Figma", "HTML/CSS", "JavaScript"],
  },
  {
    title: "WordPress Sites",
    text: "Custom builds and theme customization your team can update.",
    tags: ["WordPress", "Avada", "PHP"],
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
    tags: ["Hestia CP", "Deployment", "Debugging"],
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
    text: "Figma frames become clean, responsive pages, matched pixel for pixel.",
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
    text: "New stack? I pick it up quickly, AI tools included.",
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
    a: "HTML, CSS, JavaScript, PHP, React.js, Vue.js, WordPress (including the Avada theme), Webflow and Figma, plus hosting and deployment on Hestia Control Panel.",
  },
  {
    q: "Can you build from my Figma designs?",
    a: "Yes. Turning Figma designs into responsive, pixel-accurate pages is one of my core strengths.",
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
