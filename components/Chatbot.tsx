"use client";

import { useEffect, useRef, useState } from "react";
import { FiMessageCircle, FiSend, FiX } from "react-icons/fi";
import { profile, projects, moreProjects, publications, leadership, skillGroups, education, certifications } from "@/lib/data";

// Lightweight local assistant — no backend. Answers come straight from the
// same lib/data.ts the site renders, so replies can never drift from the page.
function localReply(raw: string): string {
  const q = raw.toLowerCase();
  const all = [...projects, ...moreProjects];
  for (const p of all) {
    const key = p.name.toLowerCase().split("—")[0].split("-")[0].trim();
    if (key.length > 3 && q.includes(key)) {
      const live = p.links.find((l) => /live/i.test(l.label))?.href;
      const code = p.links.find((l) => l.label.toLowerCase() === "code")?.href;
      return `${p.name}: ${p.desc}${live ? `\nLive: ${live}` : ""}${code ? `\nCode: ${code}` : ""}`;
    }
  }
  if (/techshop|e-?commerce|shop/.test(q)) return `TechShop BD is his full-stack e-commerce build (React, Express, MongoDB, Firebase Auth, Gemini AI PC Builder). Live: https://techshop-psi-wine.vercel.app`;
  if (/cover|puc|ustc/.test(q)) return `He built two live cover-page generators: PUC Cover (https://puc-cover.vercel.app) and USTC Cover (https://ustccover.vercel.app) — React + Express + MongoDB, with live A4 preview and PDF export.`;
  if (/project|built|work/.test(q)) return `His featured projects: ${projects.slice(0, 6).map((p) => p.name).join("; ")} — plus ${moreProjects.length} more. Scroll to the Projects section for live previews and links.`;
  if (/paper|publication|research|ieee xplore|doi/.test(q)) return `He has ${publications.length} papers listed: ${publications.map((p) => `${p.title.split(":")[0]} (${p.venue.includes("QPAIN") ? "IEEE QPAIN 2026" : p.venue.includes("ICCIT") ? "IEEE ICCIT 2026" : p.venue.includes("BECITHCON") ? "IEEE BECITHCON 2026" : "ICEEICT 2027"}, ${p.status})`).join("; ")}.`;
  if (/skill|tech|stack|language/.test(q)) return `Skill groups on this site: ${skillGroups.map((g) => `${g.title}: ${g.items.slice(0, 5).join(", ")}…`).join(" | ")}`;
  if (/leader|ieee|chair|club|society/.test(q)) return `Leadership highlights: ${leadership.slice(0, 5).map((l) => `${l.role} — ${l.org}`).join("; ")}.`;
  if (/education|study|university|cgpa|degree/.test(q)) return education.map((e) => `${e.degree}, ${e.school} (${e.period}, ${e.result})`).join(" ");
  if (/certif/.test(q)) return `He holds ${certifications.length} certifications, including ${certifications.slice(0, 4).join("; ")} — see the Credentials section for the full list.`;
  if (/contact|email|hire|reach/.test(q)) return `You can reach ${profile.shortName} at ${profile.email}, or use the contact form at the bottom of this page. LinkedIn: https://www.linkedin.com/in/shaharabi/`;
  if (/resume|cv/.test(q)) return `His resume is on this site: ${profile.resumeUrl} (the Resume / CV button). It matches his most final CV, December 2026.`;
  if (/who|about|introduce/.test(q)) return `${profile.name} — ${profile.titles.join(", ")}. ${profile.about}`;
  if (/hi|hello|hey|salam/.test(q)) return `Hello! Ask me about his projects (try "TechShop" or "cover generator"), research papers, skills, leadership, or how to contact him.`;
  return `I can answer from his portfolio data — try asking about a project (TechShop, DermaScan, the cover generators), his ${publications.length} research papers, skills, leadership roles, certifications, or contact details. For anything else, email ${profile.email}.`;
}

type Message = {
  role: "user" | "model";
  text: string;
};

const welcomeMessage: Message = {
  role: "model",
  text: "Hi! Ask me about Shaharabi's portfolio, projects, research, or skills.",
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const conversationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    conversationRef.current?.scrollTo({
      top: conversationRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, sending, open]);

  async function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text || sending) return;

    const nextMessages = [...messages, { role: "user" as const, text }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setSending(true);

    // Local, instant, backend-free reply.
    window.setTimeout(() => {
      setMessages((current) => [...current, { role: "model", text: localReply(text) }]);
      setSending(false);
    }, 350);
  }

  return (
    <>
      {open && (
        <section
          role="dialog"
          aria-labelledby="chatbot-title"
          className="chat-panel glass fixed z-50 flex flex-col overflow-hidden"
        >
          <header className="flex items-center justify-between border-b border-[var(--border)] p-4">
            <div>
              <h2 id="chatbot-title" className="font-display font-semibold">Portfolio assistant</h2>
              <p className="tx-3 text-xs">Ask about Shaharabi's work and background</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full p-2 hover:bg-[var(--chip-bg)]">
              <FiX aria-hidden="true" className="size-5" />
            </button>
          </header>

          <div ref={conversationRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.length === 0 && (
              <p className="tx-2 w-fit max-w-[88%] rounded-2xl bg-[var(--chip-bg)] px-3 py-2 text-sm leading-relaxed">
                {welcomeMessage.text}
              </p>
            )}
            {messages.map((message, index) => (
              <p
                key={`${index}-${message.role}`}
                className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  message.role === "user"
                    ? "ml-auto bg-[var(--accent)] text-white dark:text-zinc-950"
                    : "tx-2 bg-[var(--chip-bg)]"
                }`}
              >
                {message.text}
              </p>
            ))}
            {sending && <p className="tx-3 text-sm" role="status">Thinking…</p>}
          </div>

          {error && <p role="alert" className="px-4 pb-2 text-sm text-red-500">{error}</p>}

          <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-[var(--border)] p-3">
            <label htmlFor="chatbot-message" className="sr-only">Your message</label>
            <input
              id="chatbot-message"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={2000}
              autoComplete="off"
              placeholder="Type a message…"
              className="field mt-0 min-w-0 flex-1 py-2"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className="btn-primary grid size-11 shrink-0 place-items-center p-0 disabled:opacity-50"
            >
              <FiSend aria-hidden="true" className="size-4" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-expanded={open}
        className="assistant-toggle glass grid size-14 place-items-center rounded-full border-[var(--border-strong)] shadow-xl transition hover:scale-105"
      >
        {open ? <FiX aria-hidden="true" className="size-6" /> : <FiMessageCircle aria-hidden="true" className="size-6" />}
      </button>
    </>
  );
}
