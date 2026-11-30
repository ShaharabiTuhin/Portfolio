# Gazi Shaharabi Anwar Tuhin — Portfolio

Personal portfolio for my AI/ML research, publications, software projects, experience, education, and leadership.

**Live site:** [stuhin.tech](https://www.stuhin.tech)

## Features

- Responsive single-page portfolio with separate **Research & Publications** and **Projects** sections.
- Publication cards show venue, date, and status (published, scheduled, or under review).
- Every project has **Code** and **Live** actions. Add URLs when they are ready; actions without a URL are shown as disabled “coming soon” buttons.
- Light/dark theme toggle, animated section reveals, and reduced-motion support.
- Profile links for GitHub, LinkedIn, Google Scholar, ResearchGate, and the personal website.
- Contact form with MongoDB and optional n8n webhook delivery, plus an email fallback.

## Tech stack

- Next.js 15 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Framer Motion
- React Icons
- MongoDB Node.js driver

## Run locally

Requirements: Node.js 20.19 or later and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production build:

```bash
npm run build
npm run start
```

## Updating portfolio content

Most portfolio content is kept in [`lib/data.ts`](./lib/data.ts):

- Update profile details and social links in `profile`.
- Update papers in `publications`.
- Update featured projects in `projects` and additional projects in `moreProjects`.
- Update education, skills, experience, leadership, certifications, and achievements in their corresponding data arrays.

Project links are stored in each project's `links` array. Use the `Code` label for a source-code URL and `Live Demo` for a deployed project URL. For example:

```ts
links: [
  { label: "Code", href: "https://github.com/username/project" },
  { label: "Live Demo", href: "https://project.example.com" },
],
```

Either link can be added independently. The matching button appears automatically; when a URL is not yet available, its disabled button remains visible.

Replace `public/profile.jpg` and `public/resume.pdf` to update the profile photo or downloadable resume.

## Contact form configuration

The contact API is available at `/api/contact`. Configure these environment variables in a local `.env.local` file or in the deployment platform:

- `MONGODB_URI` — MongoDB connection string (required for database delivery).
- `N8N_WEBHOOK_URL` — optional n8n webhook URL.
- `N8N_WEBHOOK_SECRET` — optional shared secret sent to the webhook.

The API attempts MongoDB and n8n delivery; the form offers a pre-filled email fallback if both delivery methods fail. Never commit credentials or secrets.

## Project structure

```text
app/
  api/contact/route.ts    Contact form endpoint
  globals.css             Theme tokens and shared styles
  layout.tsx              Root layout and metadata
  page.tsx                Page composition and navigation
components/
  Publications.tsx        Research and paper cards
  Projects.tsx            Project cards and Code/Live actions
  ...                     Portfolio sections and UI components
lib/
  data.ts                 Portfolio content
public/
  profile.jpg             Profile photo
  resume.pdf              Downloadable resume
```
