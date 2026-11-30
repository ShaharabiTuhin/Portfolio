import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Publications from "@/components/Publications";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Credentials from "@/components/Credentials";
import Contact from "@/components/Contact";
import ThemeToggle from "@/components/ThemeToggle";

const links = ["about", "education", "skills", "publications", "projects", "experience", "credentials", "contact"];

export default function Page() {
  return (
    <>
      <a href="#main" className="sr-only rounded bg-white px-3 py-2 text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]">
        Skip to content
      </a>

      {/* Responsive nav: scrollable row on phones, centred pill on desktop */}
      <nav aria-label="Primary" className="primary-nav glass fixed left-1/2 top-3 z-50 flex max-w-[96vw] -translate-x-1/2 items-center gap-2 px-3 py-2 sm:top-4 sm:px-5">
        <ul className="flex gap-3 overflow-x-auto whitespace-nowrap text-xs sm:gap-5 sm:text-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l}`} className="tx-2 capitalize transition hover:text-[var(--text)]">{l}</a>
            </li>
          ))}
        </ul>
        <span aria-hidden="true" className="h-5 w-px shrink-0" style={{ background: "var(--border)" }} />
        <ThemeToggle />
      </nav>

      <main id="main">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Publications />
        <Projects />
        <Experience />
        <Credentials />
        <Contact />
      </main>
      <footer className="tx-3 py-10 px-5 text-center text-sm">
        © 2026 Gazi Shaharabi Anwar Tuhin · Chattogram, Bangladesh
      </footer>
    </>
  );
}
