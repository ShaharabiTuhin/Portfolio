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

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? ""}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result: unknown = await res.json();
      if (!res.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "The contact server rejected your message.";
        throw new Error(message);
      }
      form.reset();
      setStatus("ok");
    } catch (reason) {
      // Fallback: never lose the visitor's message — offer it as a pre-filled email.
      const subject = encodeURIComponent(`Portfolio contact from ${data.name ?? "a visitor"}`);
      const body = encodeURIComponent(`${data.message ?? ""}\n\n— ${data.name ?? ""} (${data.email ?? ""})`);
      setMailto(`mailto:${profile.email}?subject=${subject}&body=${body}`);
      setErrorMessage(reason instanceof Error ? reason.message : "The contact server could not be reached.");
      setStatus("error");
    }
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
            {status === "ok" && "Message sent. I'll reply soon."}
            {status === "error" && errorMessage}
          </p>
          {status === "error" && mailto && (
            <a href={mailto} className="btn-primary">Send it by email instead</a>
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
