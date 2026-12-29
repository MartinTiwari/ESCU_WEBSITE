"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import type { getChatReply } from "@/lib/chatbot";

type Reply = ReturnType<typeof getChatReply>;
type Message = Reply & { role: "assistant" | "user" };
const welcome: Message = {
  role: "assistant",
  text: "Namaste! What can we help you find? Ask about our products, pack sizes, delivery or job openings.",
};
const suggestions = ["Find a product", "Pool chemicals", "Water treatment", "Cleaning products", "Request a price", "Job openings"];

export default function SupplyAssistant() {
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const conversation = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const pending = useRef(false);
  const lastQuestion = messages.findLast(message => message.role === "user")?.text;

  useEffect(() => {
    if (conversation.current) conversation.current.scrollTop = conversation.current.scrollHeight;
  }, [messages, busy]);

  function close() {
    dialog.current?.close();
    launcher.current?.focus();
  }

  async function ask(value: string) {
    const text = value.trim().slice(0, 500);
    if (!text || pending.current) return;
    pending.current = true;
    setBusy(true);
    setError("");
    setQuestion("");
    setMessages(previous => [...previous.slice(-38), { role: "user", text }]);
    try {
      const { getChatReply } = await import("@/lib/chatbot");
      const reply = getChatReply(text);
      setMessages(previous => [...previous, { role: "assistant", ...reply }]);
    } catch {
      setError("The assistant couldn’t load. Please try again or contact our team on WhatsApp.");
    } finally {
      pending.current = false;
      setBusy(false);
      input.current?.focus();
    }
  }

  return (
    <>
      <button ref={launcher} type="button" className="supply-chat-launcher" aria-haspopup="dialog" onClick={() => { dialog.current?.showModal(); input.current?.focus(); }}>
        <span aria-hidden="true">✦</span> Ask ESCU
      </button>
      <dialog ref={dialog} className="supply-chat" aria-labelledby="supply-chat-title" onClick={event => { if (event.target === dialog.current) close(); }}>
        <div className="supply-chat-shell">
          <header className="supply-chat-header">
            <div><h2 id="supply-chat-title">Your supply assistant</h2><p>ESCU · Automated catalogue help</p></div>
            <button type="button" onClick={close} aria-label="Close assistant">×</button>
          </header>
          <div ref={conversation} className="supply-chat-messages" role="log" aria-label="Conversation" aria-live="polite" aria-relevant="additions" tabIndex={0}>
            {messages.map((message, index) => (
              <div key={index} className={`supply-chat-message supply-chat-${message.role}`}>
                <p><span className="sr-only">{message.role === "user" ? "You" : "ESCU assistant"}. </span>{message.text}</p>
                {message.links && <div className="supply-chat-links">{message.links.map(link => <Link key={link.href} href={link.href} onClick={close}>{link.label}</Link>)}</div>}
              </div>
            ))}
            {busy && <p className="supply-chat-status" role="status">Checking our catalogue…</p>}
          </div>
          <div className="supply-chat-suggestions" aria-label="Suggested questions">
            {suggestions.map(label => <button type="button" key={label} disabled={busy} onClick={() => void ask(label)}>{label}</button>)}
          </div>
          <form className="supply-chat-form" onSubmit={event => { event.preventDefault(); void ask(question); }}>
            <label className="sr-only" htmlFor="supply-question">Your question</label>
            <input ref={input} id="supply-question" value={question} maxLength={500} onChange={event => setQuestion(event.target.value)} placeholder="Ask about a product…" autoComplete="off" />
            <button type="submit" disabled={busy || !question.trim()}>Send</button>
          </form>
          {error && <p className="supply-chat-error" role="alert">{error}</p>}
          <div className="supply-chat-footer">
            <a href={whatsappLink(lastQuestion ? `Hi ESCU, I’d like help with this question: ${lastQuestion}` : "Hi ESCU, I’d like help choosing products.")} target="_blank" rel="noopener noreferrer">Talk to our team on WhatsApp</a>
            <p>Catalogue answers run in your browser. WhatsApp opens with your latest question. Prices and availability are confirmed by our team.</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
