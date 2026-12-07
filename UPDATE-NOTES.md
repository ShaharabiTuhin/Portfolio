# Lightweight Portfolio — same look, no backend (7 Dec 2026)

Built from your current live repo (bc8a864). Verified: `npm run build`
passes and exports a fully static site (First Load JS ~164 kB).

## Removed (the heavy parts)
- `app/api/` (chat + contact routes), `lib/mongodb.ts`, `server/` (Express),
  `.env.example`, and the `mongodb` dependency — no database, no API keys,
  no server to run. Nothing about the design changed.
- `next.config.mjs` sets `output: "export"` — the build emits plain static
  files into `out/`. Deploy it anywhere static (Vercel/Netlify/GitHub Pages).
- Your old 300 MB+ zip problem was `node_modules` — never zip or commit it;
  this package excludes it (recreate any time with `npm install`).

## What replaced the backend (look & behaviour unchanged)
- Chatbot: same UI, but answers are generated locally from `lib/data.ts`
  (projects, papers, skills, leadership, contact). Instant, free, offline.
- Contact form: same form; submitting opens the visitor's email app with
  the message pre-filled to shaharabituhin@gmail.com. No server storage.

## Content — updated to your most final CV (5 Dec 2026)
- Projects rebuilt around the CV: TechShop BD, DermaScan AI and Graph
  Algorithm Visualizer added; CureSphere removed (not in the CV).
- LIVE PREVIEWS: TechShop, PUC Cover, USTC Cover, ZeroG Ignis and Deadlock
  cards now show a live screenshot preview of the real site (loaded from
  the live URL, so it always matches) with a Live button.
- PUC + USTC cover generators added as projects (live + code links).
- New skills group: IT Support & Operations (VLAN, PABX, CCTV, AD, GPO…);
  Design adds Adobe Illustrator + Logo Design.
- Leadership per CV (Vice Chairperson (Technical)/(Admin) titles, IEEE
  global roles, progressions) + Ek Takay Shikkha.
- Certifications 10 → 17 (CV list + Machine Learning with Python +
  Communication Secrets from LinkedIn); Achievements per CV (adds Best
  IEEE CS BDC Volunteer 2025, Best Executive, SecWrite, ISSB Twice, …).
- References: Jamil As-Ad added as Assistant Professor (per CV).
- public/resume.pdf = your 5 Dec 2026 CV (this one has no NID/DOB — safe
  for a public site, unlike the 3 Dec version).

## Deploy
Push this folder to GitHub (without node_modules) → Vercel redeploys.
If Vercel asks, Framework Preset: Next.js. No env vars are needed anymore.

## One link I still need from you
DermaScan AI and Graph Algorithm Visualizer are marked "Live" in your CV
but I don't have their live URLs, so their cards show only the Code link.
Send me the two URLs and I'll add Live buttons + previews.
