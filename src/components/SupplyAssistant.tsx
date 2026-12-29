"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import type { getChatReply } from "@/lib/chatbot";

type Reply = ReturnType<typeof getChatReply>;
type Message = Reply & { role: "assistant" | "user" };
const welcome: Message = {
  role: "assistant",
  text: "Namaste! What are you looking for? I can help with our products, pack sizes, delivery and job openings.",
};
const suggestions = ["Find a product", "Pool chemicals", "Water treatment", "Cleaning products", "Request a price", "Job openings"];

export default function SupplyAssistant() {
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [context, setContext] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const conversation = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const pending = useRef(false);
  const lastQuestion = messages.findLast(message => message.role === "user")?.text;
  const enquiry = context && context !== lastQuestion ? `${context} — ${lastQuestion}` : lastQuestion;
  const latestReply = messages.findLast(message => message.role === "assistant");
  const prompts = latestReply?.context ? ["Pack sizes", "Request a price", "Delivery"] : suggestions;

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
    const restoreInputFocus = document.activeElement === input.current || document.activeElement?.getAttribute("type") === "submit";
    pending.current = true;
    setBusy(true);
    setError("");
    setQuestion("");
    setMessages(previous => [...previous.slice(-38), { role: "user", text }]);
    try {
      const { getChatReply } = await import("@/lib/chatbot");
      const reply = getChatReply(text, context);
      setContext(reply.context ?? text);
      setMessages(previous => [...previous, { role: "assistant", ...reply }]);
    } catch {
      setQuestion(text);
      setError("The assistant couldn’t load. Please try again or contact our team on WhatsApp.");
    } finally {
      pending.current = false;
      setBusy(false);
      if (restoreInputFocus && dialog.current?.open) input.current?.focus();
    }
  }

  return (
    <>
      <button ref={launcher} type="button" className="supply-chat-launcher" aria-haspopup="dialog" onClick={() => { dialog.current?.showModal(); if (window.matchMedia("(pointer: fine)").matches) input.current?.focus(); }}>
        <span aria-hidden="true">E</span> Ask ESCU
      </button>
      <dialog ref={dialog} className="supply-chat" aria-labelledby="supply-chat-title" onClick={event => { if (event.target === dialog.current) close(); }}>
        <div className="supply-chat-shell">
          <header className="supply-chat-header">
            <div><h2 id="supply-chat-title">ESCU assistant</h2><p>Automated product & order help</p></div>
            {lastQuestion && <button type="button" className="supply-chat-reset" disabled={busy} onClick={() => { setMessages([welcome]); setQuestion(""); setError(""); setContext(""); }}>New chat</button>}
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
            {prompts.map(label => <button type="button" key={label} disabled={busy} onClick={() => void ask(label)}>{label}</button>)}
          </div>
          <form className="supply-chat-form" onSubmit={event => { event.preventDefault(); void ask(question); }}>
            <label className="sr-only" htmlFor="supply-question">Your question</label>
            <input ref={input} id="supply-question" value={question} maxLength={500} onChange={event => setQuestion(event.target.value)} placeholder="Ask about a product…" autoComplete="off" enterKeyHint="send" />
            <button type="submit" disabled={busy || !question.trim()}>Send</button>
          </form>
          {error && <p className="supply-chat-error" role="alert">{error}</p>}
          <div className="supply-chat-footer">
            <a href={whatsappLink(enquiry ? `Hi ESCU, I’d like help with this enquiry: ${enquiry}` : "Hi ESCU, I’d like help choosing products.")} target="_blank" rel="noopener noreferrer">Continue on WhatsApp</a>
            <p>Opens with your latest enquiry. Our team confirms prices and stock.</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
