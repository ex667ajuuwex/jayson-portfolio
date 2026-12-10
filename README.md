# Jayson Rusia - Portfolio (v3, optimized)

**React 18 · Vite · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis smooth scroll · react-icons**

Dark mode by default (sun/moon toggle top-right). No photos - the site is all about skills.

## What's inside

| Section | Animations |
|---|---|
| **Preloader** | Skills flash by (HTML5 → CSS3 → … → your name), counter 000→100, screen splits open |
| **Cursor** | Dot + lagging ring + soft glow; grows on links; shows labels like “Drag” / “Hire me” |
| **Navbar** | Morphs into a floating glass pill on scroll; highlight slides to the section you're on; links scramble on hover |
| **Hero** | Canvas “silk ribbon” that flows and bends toward your mouse, 3D word reveal, headline tilts with the mouse, role text decodes/scrambles, floating skill chips, magnetic buttons |
| **Tech strip** | Two logo rows that speed up + skew with scroll velocity, slow down on hover |
| **About** | Statement un-blurs word by word as you scroll, a `jayson.config.js` code file types itself out as you scroll, 3D-tilt stat cards with counters |
| **Skills - sphere** | Interactive 3D sphere of 24 skills - leans toward the mouse, drag to spin with inertia |
| **Skills - showcase** | Pinned section: each core skill flips in with its logo, description and progress bar (snaps between skills) |
| **Projects** | 3D curved carousel of 8 live demos (drag, swipe, arrows, keyboard, trackpad). Cards fly in on scroll; the details panel animates on every change |
| **Expertise** | Cards reveal with a clip-path wipe, 3D tilt + glare, mouse spotlight, rotating border beam, chips pop in |
| **Services** | Huge rows that scramble on hover + a floating preview card that follows (and tilts with) the cursor |
| **How I work** | Section grows from a rounded card to full-screen, then scrolls sideways while a path draws through the steps |
| **Résumé** | Dedicated download section (stylised document card), plus a Résumé button in the navbar, mobile menu and contact section |
| **Why me / FAQ** | Hover fills + scramble, FAQ answers animate in word by word |
| **Contact** | Letters get bolder/orange as the mouse gets close (variable font), spinning magnetic “Say hello” orb, moving band, live PH clock, giant gradient name |
| **Everywhere** | Giant outlined section numbers drifting, headings flipping up in 3D, floating “Available for work” + back-to-top with a scroll-progress ring |

Animations switch off automatically for visitors who turn on “reduce motion”.

## Demo projects

Each project is its own small app inside `projects/` and is built together with the portfolio
(Vite multi-page build, see `vite.config.js`). After deploying, they live at `/projects/<name>/`.

| Folder | Stack | What it is |
|---|---|---|
| `projects/admin-dashboard` | React | Sales dashboard with KPIs, revenue chart and a sortable orders table |
| `projects/gadget-store` | React | Online store with filters, cart drawer, promo codes and checkout |
| `projects/weather-app` | React + Open-Meteo API | Live weather search with hourly and 7-day forecasts |
| `projects/budget-tracker` | React | Budget and expense tracker with SVG charts |
| `projects/barbershop-booking` | React | Appointment booking app for a barbershop |
| `projects/vue-taskboard` | Vue 3 | Drag-and-drop Kanban board |
| `projects/driftwood-cafe` | HTML, CSS, JS | Responsive café landing page |
| `projects/invoice-generator` | Vanilla JS | Invoice maker with live preview and print to PDF |

- Their cards on the portfolio come from `projects` in `src/data/resume.js`.
- Screenshots are in `public/images/projects/`. Retake one if you change a project's look.
- Vue was added for the task board, so run `npm install` once after pulling these changes.
- In dev, open e.g. `http://localhost:5173/projects/vue-taskboard/`.

## Résumé download

- The PDF lives at `public/Jayson_Rusia_Resume.pdf` and is configured once in `src/data/resume.js` → `profile.resumeUrl`.
- To update it, replace the file in `public/` (keep the same name).
- Every Download button first checks the file really is a PDF. If it's missing, visitors see
  "The PDF isn't uploaded yet - email me for a copy" instead of downloading a broken file.
- Set `resumeUrl: ""` to hide the download buttons entirely (the section then offers "Request my résumé" by email).

## Performance

The site is tuned to stay smooth with all the effects on:

- The hero ribbon shares its math across all lines, caps canvas resolution and stops drawing when off-screen or when the tab is hidden.
- The skill sphere only touches the DOM when a value actually changes (no per-frame blur or stacking rewrites).
- Looping animations (marquees, rotating rings, floating chips, gradient shine, border beams) pause automatically when they're off-screen.
- No film-grain overlay, no mass `will-change` layers, no background blur on moving elements, leftover blur filters are cleared after reveals.
- Mouse-driven effects are throttled to once per frame.
- Simple loops (floating chips, rotating rings, the "Say hello" text, the contact band) are CSS animations, so they run on the GPU compositor, not in JavaScript.
- Headings reveal word-by-word (not letter-by-letter), with no blur.
- The "How I work" section uses a single ScrollTrigger for the pin, movement, path and progress bar; its grow-in is a transform (no clip-path).
- The code card types once when it comes into view instead of on every scroll frame.
- The logo strip's scroll-speed effect uses one ticker function (no tweens created per scroll event).
- Phones: the ribbon and sphere update every other frame.
- The preloader is ~1.8s on the first visit and ~0.6s on repeat visits in the same session.

**Tips when testing:**
- `npm run dev` is always slower (development React + double effects). Judge smoothness with `npm run build` then `npm run preview`.
- Make sure your browser's hardware acceleration is on (Brave/Chrome: Settings → System → *Use graphics acceleration when available*).

## 1. Install (one time)

Install **Node.js 18 or newer** (LTS): https://nodejs.org

```bash
node -v
npm -v
```

## 2. Run it

Open a terminal **inside this folder** (the one with `package.json`):

```bash
npm install      # first time, and after every update
npm run dev      # start the dev server
```

Open **http://localhost:5173**. Stop it with `Ctrl + C`.

## 3. Edit your content

Everything is in **`src/data/resume.js`**: hero roles, skills, sphere words, showcase slides, expertise cards, services, FAQ, contact.

- **Resume download button:** put a PDF in `public/` and set `resumeUrl`.
- **GitHub / LinkedIn:** fill in `socials` - buttons appear in the contact section.
- **Colors:** change `--color-accent` (and `-2`, `-3`) in `src/index.css`.

## 4. Build & deploy

```bash
npm run build     # creates dist/
npm run preview   # test the production build
```

- **Vercel / Netlify:** push to GitHub, import the repo (build `npm run build`, output `dist`).
- **Hestia / cPanel:** upload the *contents* of `dist/` to `public_html`.
