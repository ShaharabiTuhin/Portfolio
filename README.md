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
- 2026-12-30: Reel bundle (safe subset) — theme-toggle squash + icon spin,
  nav pill glide with scrollspy active link, count-up hero stats (6/18/11+/17),
  pop-in + stagger reveal for headings/project/skill/education cards,
  heading line-draw, subtle light sweep on primary buttons, preview-image
  skeleton shimmer handoff, async image decoding, Download Resume success
  feedback. All respect `prefers-reduced-motion`; reveal is JS-added so the
  page stays fully visible without JS. Skipped on purpose: magnetic button /
  tilt / glitch / confetti / liquid heart (glass backdrop-blur repaint cost
  and professional tone), Redis/load balancer/circuit breaker/Brotli/CAPTCHA
  (static single file on Vercel — host handles compression).
  `resume.pdf` is byte-identical to the 2026-12-29 ZIP.
  This ZIP (`portfolio-reel-bundle-2026-12-30.zip`) supersedes
  `portfolio-newcv-smooth-2026-12-29.zip`. Deploy blocker unchanged: the repo
  is a Next.js app, so Vercel must serve this static file from the repo root
  (`vercel.json` framework null / outputDirectory ".", or Framework Preset
  "Other" with output ".") before stuhin.tech shows this version.
- 2026-12-31: Live-link update — Ei Bhai card now links the live demo
  (https://eivhai.vercel.app, was "Launching soon") and DermaScan AI gained
  its Live link (https://dermascan-ai-ten.vercel.app) beside Code. Verified
  HTTP 200 the same day: TechShop, DermaScan, Ei Bhai demo, AI ChatBot
  (https://ai-ml-chat-bot.vercel.app), PUC Cover, USTC Cover, Graph
  Visualizer, Deadlock Simulator, N-Queen, ZeroG Ignis, stuhin.tech.
  CNG Wala (https://cng-wala-kappa.vercel.app) also verified 200 but has no
  card on this page yet — add one only on request. No other content changed.
- 2026-12-31 (full update): Added CNG Wala card (সিএনজি ওয়ালা,
  https://cng-wala-kappa.vercel.app + Code github.com/ShaharabiTuhin/cng-wala);
  Ei Bhai card gained Code link (github.com/ShaharabiTuhin/restaurant-qr-ordering)
  and "Flagship · Live demo" label; TechShop BD gained Code link
  (github.com/ShaharabiTuhin/techshop). Live count corrected Eight → Eleven
  (section intro + AI-chat knowledge), project stat 18 → 19, chat knowledge
  no longer says Ei Bhai is "launching soon" and now lists DermaScan + CNG Wala.
  Footer developer line now links Portfolio / GitHub / LinkedIn (no phone).
  All project Live/Code URLs re-verified HTTP 200 on 2026-12-31: Ei Bhai demo
  + repo, TechShop + repo, PUC/USTC covers, AI ChatBot (redirects to
  /Frontend/index.html), DermaScan, CNG Wala + repo, Graph Visualizer,
  Deadlock, N-Queen, ZeroG Ignis, stuhin.tech. Design, font, animations,
  loading/ID-card and resume.pdf unchanged (same-to-same rule).
- 2026-12-31 (previews): All 11 project cards now show a fresh screenshot of
  the current live site (captured 2026-12-31, embedded as JPEG data URIs,
  auto-scroll pan + hover/touch pause kept). Ei Bhai, DermaScan AI and
  CNG Wala previously had text panels only — they now have browser-bar +
  live screenshot previews like the other cards. The 8 older screenshots
  (TechShop BD, PUC/USTC covers, AI ChatBot, Graph Visualizer, Deadlock,
  N-Queen, ZeroG Ignis) were re-captured from the live sites so they match
  the current design. No design/content otherwise changed; resume.pdf
  untouched.
- 2027-01-02: Education results temporarily hidden at owner's request —
  the click-to-reveal result buttons (and the values) were removed from
  the markup, so clicking shows nothing; the reveal CSS/JS stays in place,
  so restoring the previous buttons (see prior commit) re-enables it
  exactly as before. DermaScan AI, Graph Algorithm Visualizer, Deadlock
  Detection Simulator and The N-Queen Game moved from the main project
  grid into "More projects" (9 → 13; cards unchanged, previews/links
  kept). Added Lead Researcher — Reasoning Matrix Research Lab (RMRL),
  Jan 2027 – Present, to Professional Experience (now 3 roles), About,
  hero role rotation and AI-chat knowledge. Footer year → 2027.
  `resume.pdf` untouched (same-to-same rule) — note it still contains
  the results, so replace it separately if they must be hidden there too.
