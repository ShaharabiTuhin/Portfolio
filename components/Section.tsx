import Reveal from "./Reveal";

export default function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-16 sm:py-24">
      <Reveal>
        <h2 id={`${id}-h`} className="mb-8 font-display font-bold tracking-tight text-[clamp(1.7rem,4.5vw,2.4rem)] sm:mb-10">
          {title}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}
