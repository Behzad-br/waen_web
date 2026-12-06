import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { answer, suggestions, WHATSAPP_NUMBER, type Reply } from "../../../models/chatKnowledge";
import "./SiteChat.css";

type Message = Reply & { id: number; from: "bot" | "me" };

const CREST = "/assets/waen-crest.png";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello WAEN, I would like some information.")}`;

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path fill="#fff" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.500.700 4.800 2 6.800L3 29l6.600-1.900c1.900 1 4.100 1.600 6.400 1.600 7.200 0 13-5.700 13-12.900S23.200 3 16 3z" />
      <path fill="#25d366" d="M12.300 9.600c-.300-.700-.600-.700-.900-.700h-.8c-.300 0-.700.100-1.100.500-.400.400-1.400 1.400-1.400 3.300s1.400 3.800 1.600 4.100c.200.300 2.800 4.500 6.900 6.100 3.400 1.300 4.100 1.100 4.800 1 .700-.1 2.400-1 2.700-1.900.300-.9.300-1.700.200-1.900-.100-.2-.400-.3-.8-.5l-2.700-1.300c-.4-.1-.6-.2-.9.200-.3.400-1 1.300-1.200 1.500-.2.300-.4.300-.8.100-.4-.2-1.700-.6-3.200-2-1.200-1.100-2-2.400-2.200-2.800-.2-.4 0-.6.2-.8l.600-.7c.2-.2.300-.4.400-.7.1-.3.1-.5 0-.7z" />
    </svg>
  );
}

export default function SiteChat() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: "bot", text: "Assalam-o-Alaikum! 👋 I am the WAEN assistant. How can I help you today?" },
  ]);
  const nextId = useRef(1);
  const timer = useRef(0);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const box = list.current;
    if (box) box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  useEffect(() => {
    if (!open) return;
    // no auto focus on touch screens, so the keyboard does not cover the chat
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // a click anywhere outside the chat closes it
    const onOutside = (e: PointerEvent) => !(e.target as Element).closest?.(".wchat") && setOpen(false);
    // pages shown in a frame (WACE, SCSA) keep their clicks, so watch for focus moving into them
    const onBlur = () => window.setTimeout(() => document.activeElement?.tagName === "IFRAME" && setOpen(false), 0);
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside, true);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside, true);
      window.removeEventListener("blur", onBlur);
    };
  }, [open]);

  const send = (question: string) => {
    const text = question.trim();
    if (!text || typing) return;
    setMessages((all) => [...all, { id: nextId.current++, from: "me", text }]);
    setDraft("");
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setMessages((all) => [...all, { id: nextId.current++, from: "bot", ...answer(text) }]);
      setTyping(false);
    }, 650);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    send(draft);
  };

  // until a WhatsApp number is set, the green button answers with the office numbers
  const whatsappPending = () => {
    setOpen(true);
    send("WhatsApp contact number");
  };

  // on small screens the panel would hide the page that was just opened
  const followLink = () => window.innerWidth < 700 && setOpen(false);

  return (
    <div className={`wchat${open ? " wchat--open" : ""}`}>
      {open && (
        <section className="wchat-panel" role="dialog" aria-label="WAEN assistant">
          <header>
            <span className="wchat-face"><img src={CREST} alt="" /></span>
            <div>
              <strong>WAEN Assistant</strong>
              <small><i aria-hidden="true" /> Answers from this website</small>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
          </header>

          <div className="wchat-list" ref={list} data-lenis-prevent aria-live="polite">
            {messages.map((m) => (
              <div className={`wchat-msg wchat-msg--${m.from}`} key={m.id}>
                <p>{m.text}</p>
                {m.links && (
                  <div className="wchat-links">
                    {m.links.map((l) => (
                      <Link to={l.to} key={l.label} onClick={followLink}>{l.label} →</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {typing && <div className="wchat-typing" aria-label="Assistant is typing"><i /><i /><i /></div>}
          </div>

          <div className="wchat-chips" data-lenis-prevent>
            {suggestions.map((s) => (
              <button type="button" key={s} onClick={() => send(s)}>{s}</button>
            ))}
          </div>

          <form onSubmit={submit}>
            <input ref={input} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type your question..." aria-label="Your question" maxLength={300} />
            <button type="submit" aria-label="Send question">➤</button>
          </form>
        </section>
      )}

      <div className="wchat-buttons">
        <button type="button" className="wchat-fab wchat-fab--chat" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? "Close chat" : "Chat with WAEN assistant"} title="Chat with us">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM8 8h8M8 12h5" />}
          </svg>
        </button>
        {WHATSAPP_NUMBER ? (
          <a className="wchat-fab wchat-fab--wa" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="WhatsApp">
            <WhatsAppIcon />
          </a>
        ) : (
          <button type="button" className="wchat-fab wchat-fab--wa" onClick={whatsappPending} aria-label="WhatsApp contact" title="WhatsApp">
            <WhatsAppIcon />
          </button>
        )}
      </div>
    </div>
  );
}
