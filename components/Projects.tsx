"use client";
import { motion } from "framer-motion";
import Section from "./Section";
import Reveal from "./Reveal";
import { stagger, rise } from "./Reveal";
import { projects, publications, moreProjects, profile } from "@/lib/data";

function spotlight(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

export default function Projects() {
  return (
    <Section id="projects" title="Research & projects">
      {/* Publications first — for an AI researcher this IS the headline */}
      <div className="mb-10 grid gap-4 md:grid-cols-2">
        {publications.map((p) => (
          <Reveal key={p.title}>
            <article className="glass h-full p-6 sm:p-7" style={{ borderColor: "var(--border-strong)" }}>
              <span className="chip w-fit text-xs font-medium" style={{ background: "var(--accent-soft)" }}>
                📄 {p.status} · {p.venue}
              </span>
              <p className="tx-3 mt-2 text-sm">{p.date}</p>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug sm:text-xl">{p.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => <li key={t} className="chip chip-sm">{t}</li>)}
              </ul>
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer" className="tx-accent mt-4 inline-block font-medium hover:underline">
                  Read paper ↗
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>

      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <motion.article key={p.name} variants={rise} whileHover={{ y: -6 }} onMouseMove={spotlight} className="glass glass-hover spot flex flex-col p-6 sm:p-7">
            <p className="tx-accent text-sm font-medium">{p.period}</p>
            <h3 className="mt-1 font-display text-xl font-semibold sm:text-2xl">{p.name}</h3>
            <p className="tx-2 mt-2 flex-1">{p.desc}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => <li key={t} className="chip chip-sm">{t}</li>)}
            </ul>
            {p.links && p.links.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-4 border-t pt-4" style={{ borderColor: "var(--border)" }}>
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="tx-accent font-medium hover:underline">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </motion.article>
        ))}
      </motion.div>

      <h3 className="mb-6 mt-14 font-display text-2xl font-bold">More projects</h3>
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {moreProjects.map((p) => (
          <motion.article key={p.name} variants={rise} whileHover={{ y: -4 }} className="glass glass-hover flex flex-col p-5 sm:p-6">
            <h4 className="font-display text-lg font-semibold leading-snug">{p.name}</h4>
            <p className="tx-2 mt-2 flex-1 text-sm">{p.desc}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => <li key={t} className="chip chip-sm">{t}</li>)}
            </ul>
            <div className="mt-4 flex flex-wrap gap-4 border-t pt-3" style={{ borderColor: "var(--border)" }}>
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="tx-accent text-sm font-medium hover:underline">{l.label} ↗</a>
              ))}
            </div>
          </motion.article>
        ))}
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
