"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Magnetic from "./Magnetic";
import { profile } from "@/lib/data";

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setText(words[0]); return; }
    let w = 0, i = 0, del = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      let d = del ? 40 : 80;
      if (!del && i === word.length) { del = true; d = 1400; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; d = 300; }
      t = setTimeout(tick, d);
    };
    t = setTimeout(tick, 400);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

export default function Hero() {
  const typed = useTypewriter(profile.titles);
  return (
    <section id="home" className="mx-auto flex min-h-[100svh] w-full max-w-6xl items-center px-5 pb-16 pt-28 sm:pt-24">
      <div className="w-full">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}
          className="chip mb-6 w-fit text-xs sm:text-sm">
          ● Available for research &amp; engineering opportunities · {profile.location.split(",")[0]}
        </motion.p>

        {/* Fluid type: scales with screen, no breakpoint jumps */}
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}
          className="max-w-4xl font-display font-bold leading-[1.05] tracking-tight text-[clamp(2.4rem,7vw,4.5rem)]">
          {profile.name}
        </motion.h1>

        <p className="tx-accent mt-6 h-9 font-display text-[clamp(1.35rem,4vw,1.9rem)]">
          <span className="sr-only">{profile.titles.join(", ")}</span>
          <span aria-hidden="true">{typed}<span className="ml-0.5 inline-block w-0.5 animate-pulse bg-[var(--accent)]">&nbsp;</span></span>
        </p>

        <p className="tx-2 mt-4 max-w-xl text-base sm:text-lg">{profile.tagline}</p>

        <div className="mt-10 flex flex-wrap gap-3 sm:gap-4">
          <Magnetic><a href="#projects" className="btn-primary">View Projects</a></Magnetic>
          <Magnetic><a href={profile.resumeUrl} download className="glass glass-hover inline-block rounded-full px-7 py-3 font-medium">Download Resume</a></Magnetic>
        </div>
          </div>

          {/* Photo — plain <img> (no next/image config needed), lazy + sized for CLS */}
          <motion.figure
            initial={{ opacity: 0, scale: .96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .8, delay: .15 }}
            className="glass mx-auto w-64 p-2 sm:w-72 lg:w-full"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.photo}
              alt={profile.photoAlt}
              width={660}
              height={880}
              loading="eager"
              className="aspect-[3/4] w-full rounded-[1rem] object-cover object-top"
            />
            <figcaption className="tx-3 px-2 py-2 text-center text-xs">
              IEEE conference, 2026 · Vice Chairperson, IEEE CS IIUC
            </figcaption>
          </motion.figure>
        </div>

        {/* Stats strip — the "human touch": proof, not adjectives */}
        <dl className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {profile.stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35 + i * .1, duration: .6 }} className="glass p-4 sm:p-5">
              <dt className="tx-3 order-2 mt-1 block text-xs sm:text-sm">{s.label}</dt>
              <dd className="font-display text-2xl font-bold sm:text-3xl">{s.value}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
