# Pujan Patel — Portfolio

A production-ready personal portfolio for a security analyst / VAPT background, built with **React + TypeScript + Vite + Tailwind CSS**.

Concept: the whole site is framed as a **case file** — sections are "Exhibits," projects are "Case files," experience is a "Chain of custody" timeline, and severity-style colour coding (borrowed from real vulnerability-scanner reports) is used to tag project categories. It's a design language pulled from the subject matter itself rather than a generic dark-hacker template.

---

## Tech stack

- **React 18 + TypeScript** — components, typed content model
- **Vite** — dev server & build
- **Tailwind CSS** — styling, custom design tokens (see `tailwind.config.js`)
- No backend, no CMS, no server required — it's a static site.

## Folder structure

```
portfolio/
├─ index.html              # document shell, SEO/OG meta tags, fonts
├─ public/
│  ├─ favicon.svg
│  ├─ og-cover.svg         # social share image (replace with a PNG — see note below)
│  └─ Pujan-Patel-Resume.pdf   # the file the "Download resume" buttons link to
├─ src/
│  ├─ main.tsx              # entry point
│  ├─ App.tsx               # assembles all sections
│  ├─ index.css             # Tailwind layers + small custom utilities
│  ├─ data/
│  │  └─ content.ts         # ← ALL site copy lives here (see below)
│  └─ components/
│     ├─ Navbar.tsx, Hero.tsx, About.tsx, Skills.tsx,
│     │  Experience.tsx, Projects.tsx, Certifications.tsx,
│     │  Contact.tsx, Footer.tsx
│     └─ ui/
│        ├─ Container.tsx, SectionHeading.tsx, Chip.tsx, Reveal.tsx
├─ tailwind.config.js       # color/type tokens
├─ vite.config.ts
└─ tsconfig.json
```

## Editing content

**You should almost never need to touch a component file.** Everything — your bio, skills, experience bullets, projects, certifications, contact links — lives in one place:

```
src/data/content.ts
```

Open it and edit the plain objects/arrays. Every section reads from this file, so a change there updates the whole site. A few examples:

- Change your one-line pitch → edit `profile.tagline`
- Add a new project → add an object to the `projects` array (pick a `category` of `"VAPT" | "SOC" | "Network" | "DFIR" | "AI"` — this drives the colour tag)
- Add a certification → add to the `certifications` array
- Update social links → edit `profile.github` / `profile.linkedin` / `profile.email`

## Local development

Requires Node.js 18+.

```bash
npm install
npm run dev       # starts a local dev server, usually http://localhost:5173
```

```bash
npm run build      # type-checks + builds to dist/
npm run preview    # serves the production build locally to sanity-check it
```

## Replacing the résumé PDF

The "Download resume" buttons link to `/public/Pujan-Patel-Resume.pdf`. To update it, replace that file with your latest export **using the same filename**, or update the path in `profile.resumeFile` in `src/data/content.ts`.

## Swapping the contact form for a real backend (optional)

The contact form currently builds a `mailto:` link on submit (opens the visitor's email client — no backend, no data stored, works anywhere). If you'd rather receive submissions directly, the entire form's submit logic is isolated in `handleSubmit()` inside `src/components/Contact.tsx`. Two common free options if you want a "real" hosted form instead:

- **Formspree** (formspree.io) — swap the `<form>`'s `onSubmit` for a plain POST to your Formspree endpoint.
- **Web3Forms** (web3forms.com) — same idea, fetch POST with your access key.

Both have free tiers and require no server of your own.

## SEO / social preview note

`public/og-cover.svg` is an SVG placeholder for social link previews. Some platforms (iMessage, older LinkedIn crawlers) don't render SVG `og:image` reliably — for best results, export it as a 1200×630 PNG (screenshot the SVG or recreate it in Figma/Canva) and update the two `og:image` / `twitter:image` tags in `index.html` to point at the PNG.

## Deployment

See the deployment guide provided alongside this project for step-by-step instructions for **Vercel**, **Netlify**, and **GitHub Pages**. Short version: this is a standard Vite app, so on Vercel/Netlify the build command is `npm run build` and the output directory is `dist`. For GitHub Pages, set `base` in `vite.config.ts` to `/your-repo-name/` before building.
