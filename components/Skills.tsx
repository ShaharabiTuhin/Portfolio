"use client";
import { motion } from "framer-motion";
import Section from "./Section";
import { stagger, rise } from "./Reveal";
import { skillGroups, coreCompetencies } from "@/lib/data";

export default function Skills() {
  return (
    <Section id="skills" title="Skills & AI automation">
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {skillGroups.map((s) => (
          <motion.div key={s.title} variants={rise} className={`glass glass-hover spot p-6 ${s.span ?? ""} ${s.accent ? "ring-1 ring-violet-400/50" : ""}`}>
            <h3 className="font-display text-xl font-semibold">{s.title}</h3>
            {s.note && <p className="tx-2 mt-1 text-sm">{s.note}</p>}
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.items.map((i) => <li key={i} className="chip">{i}</li>)}
            </ul>
          </motion.div>
        ))}
      </motion.div>

      <h3 className="mb-4 mt-12 font-display text-xl font-semibold">Core competencies</h3>
      <ul className="flex flex-wrap gap-2">
        {coreCompetencies.map((c) => (
          <li key={c} className="chip" style={{ background: "var(--accent-soft)" }}>{c}</li>
        ))}
      </ul>
    </Section>
  );
}
