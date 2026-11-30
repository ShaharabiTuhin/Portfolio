"use client";
import { motion } from "framer-motion";
import Section from "./Section";
import { stagger, rise } from "./Reveal";
import { certifications, achievements, references } from "@/lib/data";

// NEW SECTION — certifications, achievements and references were missing.
export default function Credentials() {
  return (
    <Section id="credentials" title="Certifications & achievements">
      <div className="grid gap-4 lg:grid-cols-2">
        <motion.ul variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="space-y-3">
          {certifications.map((c) => (
            <motion.li key={c} variants={rise} className="glass glass-hover p-5">
              <span aria-hidden="true" className="tx-accent mr-2">🏅</span>{c}
            </motion.li>
          ))}
        </motion.ul>

        <motion.ul variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="space-y-3">
          {achievements.map((a) => (
            <motion.li key={a.title + a.detail} variants={rise} className="glass glass-hover p-5">
              <span className="font-display font-semibold">🏆 {a.title}</span>
              <span className="tx-2"> — {a.detail}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <p className="tx-3 mt-10 text-sm">
        References: {references.map((r) => `${r.name} (${r.title})`).join(" · ")} — full contact details available on request.
      </p>
    </Section>
  );
}
