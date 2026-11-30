# Portfolio Update Guide — ShaharabiTuhin/Portfolio
### From AI-generated draft → professional, CV-accurate, dark/light, responsive, animated portfolio

**Stack you already have (no change needed):** Next.js 15 · React 19 · Tailwind CSS v4 · Framer Motion 12 · TypeScript.
No new package is required. Do **not** install `next-themes` — the theme system below is ~40 lines of your own code.

**✅ Verified:** all files in this package were dropped into a fresh clone of your repo and
`npm run build` passed successfully (production build, type-check clean).

---

## 1. What is wrong with the current repo (the audit)

| # | Problem | Evidence |
|---|---------|----------|
| 1 | **Dark-mode only, hard-coded** | `app/globals.css`: `:root{color-scheme:dark}`, `body{@apply bg-ink text-zinc-100}`. Every component uses `text-zinc-200/300`, `border-white/20`, `bg-white/5` — these are invisible/wrong on a light background. |
| 2 | **~60% of your CV is missing** | `lib/data.ts` is only 30 lines. Missing: Education, Certifications, Achievements, References, 3 of 7 projects, 7 of 11 leadership roles, the full YSSE progression, location, core competencies. |
| 3 | **Publications buried as projects** | LMFNet & KG-Sepsis are shown as ordinary project cards. For a researcher, papers must be a separate, first-class section. |
| 4 | **Experience is flattened** | YSSE shows one line ("Associate") — your Intern → Trainee → Jr. Associate → Associate climb and 5 monthly awards are gone. |
| 5 | **Nav breaks on small phones** | Fixed pill nav with 5 links at `text-xs` already crowds a 360px screen; adding sections makes it overflow. |
| 6 | **LinkedIn URL is probably wrong** | `data.ts` uses `linkedin.com/in/shaharabi`. Your CV's social row uses a longer slug. Verify which one opens your profile and keep only that in `data.ts`. |
| 7 | **Old resume on the site** | `public/resume.pdf` is the previous version. |

### ❌ Never publish these from your CV on the open web
- Your **date of birth**
- Your **referees' phone numbers** (names + titles only, "details on request")
- Anyone else's personal phone/email

---

## 2. File-by-file: what to change

Copy the files from this package over the same paths in your repo. Nothing else moves.

| File | Action | Why |
|------|--------|-----|
| `lib/data.ts` | **Replace** | Complete CV: profile + stats, education, publications, 5 projects + 2 papers, skill groups, core competencies, YSSE progression, 10 leadership roles, 9 certifications, 7 achievements, references (names only). Site text now lives in ONE file. |
| `app/globals.css` | **Replace** | Theme-token system (see §3), theme-aware `.glass`, `.chip`, `.field`, `.btn-primary`, `.tx / .tx-2 / .tx-3` text helpers. |
| `app/layout.tsx` | **Replace** | Adds the pre-paint theme script (no flash), `suppressHydrationWarning`, `metadataBase` + OG tags. |
| `components/ThemeToggle.tsx` | **New** | Sun/moon button, saves choice to `localStorage`. |
| `app/page.tsx` | **Replace** | New section order + scrollable responsive nav + toggle. |
| `components/Hero.tsx` | **Replace** | Fluid type (`clamp()`), availability badge, stats strip (2 papers / 7+ projects / 11+ roles / 10+ certs), reduced-motion-safe typewriter. |
| `components/About.tsx` | **Replace** | Token colours + location/email line. |
| `components/Education.tsx` | **New** | BSc (CGPA 3.32) · HSC (4.67) · Dakhil (5.00). |
| `components/Skills.tsx` | **Replace** | Token colours + Core Competencies row from the CV. |
| `components/Projects.tsx` | **Replace** | Publications block first, then all projects with periods. |
| `components/Experience.tsx` | **Replace** | YSSE card with all 4 roles + awards, then the animated leadership timeline with all 10 roles. |
| `components/Credentials.tsx` | **New** | Certifications + Achievements + references line. |
| `components/Contact.tsx` | **Replace** | Token colours (form works in light mode now), all socials from data. |
| `components/Section.tsx` | **Replace** | Responsive padding (`py-16 sm:py-24`), fluid heading size, `scroll-mt-20` so the fixed nav never covers headings. |
| `components/Reveal.tsx`, `Magnetic.tsx` | **Keep as-is** | They are already good. |
| `public/resume.pdf` | **Replace file** | Put `Tuhin_Resume_-_261026.pdf` here, renamed to `resume.pdf`. |
| `server/`, `app/api/contact/`, `lib/mongodb.ts` | **Keep** | Contact backend untouched. |

---

## 3. How dark / light mode works (the core idea)

**One rule: components never name a colour. They use a token.**

```css
:root  { --bg:#f6f7fb; --text:#101828; --muted:#475467; --surface:rgb(255 255 255/.72); --border:rgb(16 24 40/.12); --accent:#0891b2; }
.dark  { --bg:#05060f; --text:#f4f4f5; --muted:#d4d4d8; --surface:rgb(255 255 255/.10); --border:rgb(255 255 255/.14); --accent:#22d3ee; }
body { background:var(--bg); color:var(--text); transition: background-color .35s, color .35s; }
```

1. `layout.tsx` runs a tiny inline script **before first paint**: saved `localStorage.theme` → else OS `prefers-color-scheme` → else dark. It adds/removes the `.dark` class on `<html>`. No flash, no hydration error (`suppressHydrationWarning`).
2. `ThemeToggle.tsx` flips that class and saves the choice.
3. `@custom-variant dark (&:where(.dark, .dark *));` in `globals.css` makes Tailwind's `dark:` variant follow the class (Tailwind v4 defaults to media-query, so this line is mandatory if you ever use `dark:` classes).
4. Accent changes per mode on purpose: cyan-300 on black, cyan-600 on white — same brand, both pass contrast.

**Find-and-replace cheat sheet** (if you restyle any old component yourself):
`text-zinc-100/200` → `tx` · `text-zinc-300` → `tx-2` · `text-zinc-400` → `tx-3` · `border-white/20` chip → `chip` · form inputs → `field` · cyan button → `btn-primary`.

---

## 4. Responsive rules used everywhere

| Rule | Implementation |
|------|----------------|
| Fluid headings, no jumpy breakpoints | `text-[clamp(2.4rem,7vw,4.5rem)]` (hero), `clamp(1.7rem,4.5vw,2.4rem)` (sections) |
| Grids collapse gracefully | `grid-cols-2 sm:grid-cols-4` (stats), `sm:grid-cols-2` (projects), `md:grid-cols-3` (education), `lg:grid-cols-2` (credentials) |
| Nav never overflows | pill becomes a horizontally scrollable row on phones, scrollbar hidden, toggle pinned outside the scroll area |
| Hero fits phone screens | `min-h-[100svh]` (not `100vh` — mobile browser chrome), `pt-28 sm:pt-24` clears the fixed nav |
| Touch targets | buttons/links ≥ 44px tall (`py-3` + text) |
| Anchor offset | `scroll-mt-20` on every section |

Test at **360px, 768px, 1280px** before you push (DevTools device toolbar).

---

## 5. Animation (all Framer Motion — already installed)

Kept: typewriter hero, magnetic buttons, scroll-progress timeline, stagger/rise card entrances, cursor spotlight, hover lift.
Added discipline — the "human, professional" part:
- Every animation honours `prefers-reduced-motion` (mesh freezes in CSS, typewriter prints instantly).
- Animations are **entrance-only** (`whileInView`, `once:true`) — nothing loops or distracts while reading.
- Duration 0.6–0.8s, one easing curve `[0.22, 1, 0.36, 1]` everywhere. Consistency reads as "designed by a human", random durations read as AI-generated.

### The human touch checklist
- [x] Real numbers up front (stats strip) instead of adjectives like "passionate"
- [x] Period on every project and role — timelines feel lived, not generated
- [x] One accent colour + one display font, used consistently
- [x] Location + "available for…" line in the hero — recruiters scan for this
- [ ] Add one real photo (hero or About) — the single biggest anti-AI-template signal
- [ ] Add GitHub / live-demo links per project in `data.ts` when you have them
- [ ] Write 1–2 lines in your own words in each project `desc` about *what was hard* — generators write features, humans write problems

---

## 6. Steps to apply

```bash
git clone https://github.com/ShaharabiTuhin/Portfolio && cd Portfolio
# copy the package files over the matching paths, then:
cp /path/to/Tuhin_Resume_-_261026.pdf public/resume.pdf
npm install
npm run dev        # check 360px / 768px / 1280px, toggle dark/light on every section
npm run build      # must pass before pushing
git add -A && git commit -m "Rebuild portfolio from CV: full data, dark/light theme, responsive, new Education & Credentials sections" && git push
```
Then in Vercel: confirm the deployment finished, open the live URL in an incognito window, toggle the theme once, and test the contact form.

## 7. Verify before you publish ⚠️
1. **LinkedIn slug** — open both candidate URLs, keep the real one in `lib/data.ts`.
2. **Certification issuers** — the first three entries in `certifications` were reconstructed from a text-scrambled PDF; match them word-for-word against your certificates.
3. **Reference names** — confirm the spelling of both professors' names.
4. **HSC period** — shown as Jun 2019 – Feb 2022; correct it in `data.ts` if your certificate differs.
