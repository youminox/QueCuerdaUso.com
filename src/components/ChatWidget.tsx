"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor especialista en tenis de QueCuerdaUso.com. Dime qué raqueta usas, tu nivel, si tienes molestias en el codo o qué equipamiento buscas, y te recomiendo el cordaje, calibre y tensión exacta en kg y libras.";

const INITIAL_SUGGESTIONS = [
  "¿Qué cordaje y tensión uso en una Babolat Pure Aero?",
  "Tengo codo de tenista: ¿qué multifilamento y kilos recomiendas?",
  "¿Mejor poliéster 1.25 mm para efectos y durabilidad?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("qcu-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("qcu_visitor_id");
      if (!vid) {
        vid = `qcu-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("qcu_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage restrictions
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este momento. Intenta de nuevo en unos segundos o usa nuestro Selector Interactivo de Cordaje y Tensión arriba.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Puedes usar el Selector de Cordaje y Tensión en QueCuerdaUso.com/calculadora/ para obtener tu recomendación al instante.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[515px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b1d33] text-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#071424] px-4 py-3">
            <div>
              <p className="font-display text-sm font-extrabold text-white">
                Encordador &amp; Asesor IA
              </p>
              <p className="font-mono text-[10px] text-[#c6e53b]">
                QueCuerdaUso.com · Español
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-white/15 px-2.5 py-1 text-xs font-semibold text-slate-300 hover:text-white"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-[#c6e53b] font-semibold text-[#0b1d33]"
                    : "mr-auto border border-white/10 bg-[#142f4f] text-slate-100"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="mr-auto rounded-2xl border border-white/10 bg-[#142f4f] px-3.5 py-2 text-xs text-slate-300">
                Calculando cordaje y tensión...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-white/5 bg-[#09182b] px-3 py-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-left text-[11px] text-slate-200 hover:border-[#c6e53b]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex gap-2 border-t border-white/10 bg-[#071424] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: Wilson Clash 100, nivel intermedio..."
              className="flex-1 rounded-xl border border-white/15 bg-[#0b1d33] px-3 py-2 text-xs text-white placeholder:text-slate-400 focus:border-[#c6e53b] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#c6e53b] px-3.5 py-2 text-xs font-extrabold text-[#0b1d33] disabled:opacity-50"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-[#c6e53b]/60 bg-[#0b1d33] px-4 py-3 font-display text-xs font-extrabold text-white shadow-xl shadow-black/35 transition-transform hover:-translate-y-0.5 hover:bg-[#142f4f]"
        >
          <span className="h-2 w-2 rounded-full bg-[#c6e53b]" />
          ¿Qué cuerda y tensión uso? Chat IA
        </button>
      )}
    </div>
  );
}
