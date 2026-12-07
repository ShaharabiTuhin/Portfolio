"use client";
import { useState } from "react";
import Section from "./Section";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";
import {
  FaEnvelope,
  FaFacebook,
  FaGlobe,
  FaLinkedin,
  FaLocationDot,
} from "react-icons/fa6";
import {
  SiGithub,
  SiGooglescholar,
  SiOrcid,
  SiResearchgate,
} from "react-icons/si";

type Status = "idle" | "sending" | "ok" | "error";

const socialIcons = {
  github: SiGithub,
  linkedin: FaLinkedin,
  facebook: FaFacebook,
  scholar: SiGooglescholar,
  orcid: SiOrcid,
  researchgate: SiResearchgate,
  website: FaGlobe,
};

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [mailto, setMailto] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    // No backend: open the visitor's email app with the message pre-filled.
    const subject = encodeURIComponent(`Portfolio contact from ${data.name ?? "a visitor"}`);
    const body = encodeURIComponent(`${data.message ?? ""}\n\n— ${data.name ?? ""} (${data.email ?? ""})`);
    const link = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setMailto(link);
    window.location.href = link;
    setStatus("ok");
  }

  return (
    <Section id="contact" title="Let's work together">
      <Reveal className="grid gap-6 md:grid-cols-[1fr_auto]">
        <form onSubmit={onSubmit} className="glass space-y-5 p-6 sm:p-8">
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <label className="tx-2 block text-sm">Name<input name="name" required maxLength={100} autoComplete="name" className="field" placeholder="Your name" /></label>
          <label className="tx-2 block text-sm">Email<input name="email" type="email" required autoComplete="email" className="field" placeholder="you@example.com" /></label>
          <label className="tx-2 block text-sm">Message<textarea name="message" required minLength={5} maxLength={2000} rows={5} className="field" placeholder="What are you working on?" /></label>
          <button disabled={status === "sending"} className="btn-primary disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" aria-live="polite" className={status === "error" ? "text-red-500" : "text-emerald-500"}>
            {status === "ok" && "Opening your email app — your message is pre-filled, just press send. Nothing is stored on a server."}
            {status === "error" && errorMessage}
          </p>
          {status === "ok" && mailto && (
            <a href={mailto} className="btn-primary">Open the pre-filled email again</a>
          )}
        </form>

        <ul className="glass h-fit space-y-1 p-6 sm:p-8">
          {profile.socials.map((s) => {
            const Icon = socialIcons[s.icon];
            return (
              <li key={s.label}>
                <a className="flex min-h-11 items-center gap-3 hover:text-[var(--accent)]" href={s.href} target="_blank" rel="noreferrer">
                  <Icon aria-hidden="true" className="tx-accent size-5 shrink-0" />
                  <span>{s.label}</span>
                </a>
              </li>
            );
          })}
          <li>
            <a className="flex min-h-11 items-center gap-3 hover:text-[var(--accent)]" href={`mailto:${profile.email}`}>
              <FaEnvelope aria-hidden="true" className="tx-accent size-5 shrink-0" />
              <span>{profile.email}</span>
            </a>
          </li>
          <li className="tx-3 flex items-center gap-3 text-sm">
            <FaLocationDot aria-hidden="true" className="tx-accent size-5 shrink-0" />
            <span>{profile.location}</span>
          </li>
        </ul>
      </Reveal>
    </Section>
  );
}
