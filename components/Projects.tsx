"use client";
import { motion } from "framer-motion";
import Section from "./Section";
import { stagger, rise } from "./Reveal";
import { projects, moreProjects, profile } from "@/lib/data";
import { FaArrowUpRightFromSquare, FaCode } from "react-icons/fa6";

type Project = {
  name: string;
  period?: string;
  desc: string;
  tags: string[];
  links: { label: string; href: string }[];
  preview?: string;
};

function spotlight(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

function ProjectCard({ project }: { project: Project }) {
  const codeHref = project.links.find((link) => link.label.toLowerCase() === "code")?.href;
  const liveHref = project.links.find((link) => /live/i.test(link.label))?.href;

  return (
    <motion.article
      variants={rise}
      whileHover={{ y: -5 }}
      onMouseMove={spotlight}
      className="glass glass-hover spot flex flex-col p-6 sm:p-7"
    >
      {project.preview && (
        <a href={liveHref} target="_blank" rel="noreferrer" className="mb-5 block overflow-hidden rounded-xl border" style={{ borderColor: "var(--border)" }} aria-label={`${project.name} live preview`}>
          <img src={project.preview} alt={`${project.name} — live site preview`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition duration-500 hover:scale-[1.03]" />
        </a>
      )}
      {project.period && <p className="tx-accent text-sm font-medium">{project.period}</p>}
      <h3 className="mt-1 font-display text-xl font-semibold sm:text-2xl">{project.name}</h3>
      <p className="tx-2 mt-2 flex-1">{project.desc}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => <li key={tag} className="chip chip-sm">{tag}</li>)}
      </ul>
      <div className="mt-5 flex flex-wrap gap-3 border-t pt-4" style={{ borderColor: "var(--border)" }}>
        <ProjectButton href={codeHref} label="Code" icon="code" />
        <ProjectButton href={liveHref} label="Live" icon="live" />
      </div>
    </motion.article>
  );
}

function ProjectButton({ href, label, icon }: { href?: string; label: string; icon: "code" | "live" }) {
  const Icon = icon === "code" ? FaCode : FaArrowUpRightFromSquare;
  const className = "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition";

  if (!href) {
    return (
      <span aria-disabled="true" title={`${label} link coming soon`} className={`${className} tx-3 opacity-60`}>
        <Icon aria-hidden="true" className="size-3.5" />
        {label}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${className} tx-accent hover:border-[var(--border-strong)] hover:bg-[var(--accent-soft)]`}
    >
      <Icon aria-hidden="true" className="size-3.5" />
      {label}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export default function Projects() {
  const allProjects: Project[] = [...projects, ...moreProjects];

  return (
    <Section id="projects" title="Projects">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {allProjects.map((project) => <ProjectCard key={project.name} project={project} />)}
      </motion.div>

      <p className="tx-3 mt-8 text-sm">
        Plus coursework and experiments —{" "}
        <a href={profile.github} target="_blank" rel="noreferrer" className="tx-accent font-medium hover:underline">
          view all repositories on GitHub ↗
        </a>
      </p>
    </Section>
  );
}
