"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Section from "./Section";
import Reveal from "./Reveal";
import { experience, leadership } from "@/lib/data";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <Section id="experience" title="Experience & leadership">
      {/* Professional experience with the full YSSE progression + awards */}
      {experience.map((job) => (
        <Reveal key={job.org}>
          <article className="glass mb-10 max-w-3xl p-6 sm:p-8">
            <p className="tx-accent text-sm font-medium">{job.date}</p>
            <h3 className="mt-1 font-display text-xl font-semibold sm:text-2xl">{job.role}</h3>
            <p className="tx-2">{job.org}</p>
            <ul className="tx-2 mt-4 list-disc space-y-2 pl-5">
              {job.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </article>
        </Reveal>
      ))}

      <h3 className="mb-8 font-display text-2xl font-bold">Leadership &amp; additional experience</h3>
      <div ref={ref} className="relative ml-3 max-w-3xl">
        <span aria-hidden="true" className="absolute left-0 top-0 h-full w-px" style={{ background: "var(--border)" }} />
        <motion.span aria-hidden="true" style={{ scaleY }} className="absolute left-0 top-0 h-full w-0.5 origin-top bg-gradient-to-b from-cyan-400 to-violet-500" />
        <ol className="space-y-4 pl-6 sm:space-y-6 sm:pl-8">
          {leadership.map((t) => (
            <motion.li key={t.org + t.role} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .6 }} className="glass relative p-5 sm:p-6">
              <span aria-hidden="true" className="absolute -left-[31px] top-7 h-3 w-3 rounded-full bg-[var(--accent)] sm:-left-[37px]" style={{ boxShadow: "0 0 0 4px var(--accent-soft)" }} />
              <p className="tx-3 text-sm">{t.date}</p>
              <h4 className="mt-1 font-display text-lg font-semibold sm:text-xl">{t.role}</h4>
              <p className="tx-2">{t.org}</p>
              {t.note && <p className="tx-3 mt-1 text-sm">{t.note}</p>}
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
