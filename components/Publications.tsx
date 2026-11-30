"use client";
import { motion } from "framer-motion";
import Section from "./Section";
import { rise, stagger } from "./Reveal";
import { publications } from "@/lib/data";

export default function Publications() {
  return (
    <Section id="publications" title="Research & publications">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-4 md:grid-cols-2"
      >
        {publications.map((paper) => (
          <motion.article
            key={paper.title}
            variants={rise}
            className="glass h-full p-6 sm:p-7"
            style={{ borderColor: "var(--border-strong)" }}
          >
            <span className="chip w-fit text-xs font-medium" style={{ background: "var(--accent-soft)" }}>
              {paper.status} · {paper.venue}
            </span>
            <p className="tx-3 mt-2 text-sm">{paper.date}</p>
            <h3 className="mt-3 font-display text-lg font-semibold leading-snug sm:text-xl">{paper.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {paper.tags.map((tag) => <li key={tag} className="chip chip-sm">{tag}</li>)}
            </ul>
            {paper.link && (
              <a href={paper.link} target="_blank" rel="noreferrer" className="tx-accent mt-4 inline-block font-medium hover:underline">
                Read paper ↗
              </a>
            )}
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
