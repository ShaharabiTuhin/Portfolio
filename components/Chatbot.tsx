"use client";

import { useEffect, useRef, useState } from "react";
import { FiMessageCircle, FiSend, FiX } from "react-icons/fi";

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

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-12) }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "The assistant couldn't reply.");
      setMessages((current) => [...current, { role: "model", text: result.reply }]);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The assistant couldn't reply.");
      setMessages((current) => current.slice(0, -1));
      setInput(text);
    } finally {
      setSending(false);
    }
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
