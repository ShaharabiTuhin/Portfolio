# Portfolio — Gazi Shaharabi Anwar Tuhin

AI Engineer portfolio. Single-file static site (`index.html`): dark theme by
default with light toggle, glass UI, cursor-reactive background, hover/tap
details, live project previews, 6 published papers, professional experience +
leadership, 60 certificates linked to Drive files, references with university
profile links, floating top/bottom button, AI chat assistant.

## Run locally
Open `index.html`, or `python3 -m http.server 8000`

## Deploy note
This is a static single file. The GitHub repo is currently a Next.js app —
to serve this version on stuhin.tech, either set Vercel framework to "Other"
(output = repo root) or deploy this file as its own Vercel project and point
the domain. Keep `resume.pdf` reachable for the Download Resume link.
The chat tries `/api/chat` first, then falls back to a local assistant.

## Changelog
- 2026-12-29: Full redesign (deep teal, glass, dark default) + references,
  floating scroll button, AI chat, mobile/tablet/desktop verified.
  Every update must include a README edit.
