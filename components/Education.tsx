import Section from "./Section";
import Reveal from "./Reveal";
import { education } from "@/lib/data";

// NEW SECTION — education was completely missing from the old site.
export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-4 md:grid-cols-3">
        {education.map((e, i) => (
          <Reveal key={e.degree} className={i === 0 ? "md:col-span-1" : ""}>
            <article className="glass glass-hover h-full p-6 sm:p-7">
              <p className="tx-accent text-sm font-medium">{e.period}</p>
              <h3 className="mt-2 font-display text-lg font-semibold leading-snug">{e.degree}</h3>
              <p className="tx-2 mt-2">{e.school}</p>
              <p
                className="chip mt-4 w-fit cursor-help text-xs font-medium blur-sm transition-[filter] duration-200 hover:blur-none focus:blur-none"
                tabIndex={0}
                aria-label={`Hover or focus to reveal result: ${e.result}`}
                title="Hover or focus to reveal"
              >
                {e.result}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
