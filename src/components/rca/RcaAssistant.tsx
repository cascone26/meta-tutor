"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { getRcaClass } from "@/lib/rca";
import { getUpcomingHighlights } from "@/lib/rca-upcoming";
import { formatMarkdown } from "@/lib/sanitize-markdown";
import { BirdIcon } from "./NatureIcons";

type Message = { role: "user" | "assistant"; content: string };

// Persistent, always-available assistant for the whole /rca umbrella — lives in
// rca/layout.tsx so it survives navigation between the landing page and classes.
// Grounding is re-derived from the current page each time a message is sent, so
// switching classes mid-conversation naturally shifts context without losing history.
export default function RcaAssistant() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const slug = pathname.startsWith("/rca/") ? pathname.split("/")[2] : undefined;
  const cls = slug ? getRcaClass(slug) : undefined;
  const subjectId = cls?.id || "general";
  const subjectLabel = cls?.name || "all RCA classes";

  // Proactive nudge instead of a purely reactive box — surface the single
  // soonest real upcoming thing (test/investigation/HW check/coordination note)
  // relevant to whatever page Jacob's actually on, computed from real content,
  // not invented. Falls back to nothing if there's nothing worth flagging.
  const upcoming = getUpcomingHighlights()
    .filter((h) => !cls || h.classId === cls.id)
    .filter((h) => h.lessonsAway <= 2)[0];

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  // Both this panel and RcaNotes can be open at once — they anchor near the
  // same corner, so this panel (the rightmost of the two buttons) always
  // broadcasts its own open state; RcaNotes listens and shifts itself left
  // to sit beside this one instead of underneath it. Plain window event (same
  // pattern as EXPLAIN_DIFFERENTLY_EVENT elsewhere in the RCA station) rather
  // than lifting shared state into the layout.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("rca-panel-change", { detail: { source: "assistant", open } }));
  }, [open]);

  function toggleOpen() {
    setOpen((v) => !v);
  }

  async function send(content: string) {
    if (!content.trim() || loading) return;
    const next = [...messages, { role: "user" as const, content: content.trim() }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/rca-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, subjectId }),
      });

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let assistantContent = "";
      setMessages([...next, { role: "assistant", content: "" }]);

      while (reader) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        for (const line of chunk.split("\n\n")) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6);
          if (data === "[DONE]") break;
          try {
            const parsed = JSON.parse(data);
            if (parsed.text) {
              assistantContent += parsed.text;
              setMessages([...next, { role: "assistant", content: assistantContent }]);
            } else if (parsed.error) {
              setMessages([...next, { role: "assistant", content: "Something went wrong — try again." }]);
            }
          } catch {
            // partial chunk, skip
          }
        }
      }
    } catch {
      setMessages([...next, { role: "assistant", content: "Something went wrong — try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={toggleOpen}
        aria-label={open ? "Close assistant" : "Open assistant"}
        className="fixed bottom-5 right-5 z-30 flex items-center justify-center rounded-full shadow-lg transition-transform hover:scale-105"
        style={{ width: 52, height: 52, background: "#3f7ea6", color: "#fff" }}
      >
        <BirdIcon size={22} />
      </button>

      {open && (
        <div
          className="fixed bottom-[76px] right-5 z-30 flex flex-col rounded-2xl shadow-xl overflow-hidden"
          style={{ width: "min(380px, calc(100vw - 2.5rem))", maxHeight: "72vh", background: "#ffffff", border: "1px solid #dde3d6" }}
        >
          <div className="px-4 py-3 flex items-center gap-2.5 justify-between" style={{ background: "#3f7ea6", borderBottom: "1px solid #336a8c" }}>
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center rounded-full shrink-0" style={{ width: 30, height: 30, background: "#ffffff2e" }}>
                <BirdIcon size={16} style={{ color: "#fff" }} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-tight">Lesson assistant</p>
                <p className="text-xs" style={{ color: "#d6ebf5" }}>Grounded in {subjectLabel}</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-sm leading-none" style={{ color: "#d6ebf5" }} aria-label="Close">✕</button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2" style={{ minHeight: 120, background: "#f2f4ee" }}>
            {messages.length === 0 && (
              <>
                {upcoming && (
                  <p className="text-sm rounded-2xl px-3 py-2 mb-2" style={{ background: "#fbeee0", color: "#8a5a2a" }}>
                    Heads up — {upcoming.className}, {upcoming.lessonsAway === 0 ? "today" : `~${upcoming.lessonsAway} lesson${upcoming.lessonsAway === 1 ? "" : "s"} out`}: {upcoming.snippet}
                  </p>
                )}
                <p className="text-sm px-1" style={{ color: "#6b7a63" }}>
                  Ask about pacing, activities, or anything you need to prep — I&apos;ll follow whatever class page you&apos;re on.
                </p>
              </>
            )}
            {messages.map((m, i) => {
              const isUser = m.role === "user";
              // Group consecutive same-role turns like a real messenger: only show
              // the assistant avatar on the first bubble of a run, not every one.
              const showAvatar = !isUser && (i === 0 || messages[i - 1].role !== "assistant");
              return (
                <div key={i} className={`flex items-end gap-1.5 ${isUser ? "justify-end" : "justify-start"}`}>
                  {!isUser && (
                    <div className="flex items-center justify-center rounded-full shrink-0" style={{ width: 22, height: 22, visibility: showAvatar ? "visible" : "hidden" }}>
                      <div className="flex items-center justify-center rounded-full w-full h-full" style={{ background: "#3f7ea6" }}>
                        <BirdIcon size={12} style={{ color: "#fff" }} />
                      </div>
                    </div>
                  )}
                  <div
                    className="text-sm px-3.5 py-2 max-w-[78%]"
                    style={{
                      background: isUser ? "#3f7ea6" : "#ffffff",
                      color: isUser ? "#fff" : "#273328",
                      border: isUser ? "none" : "1px solid #e1e6da",
                      borderRadius: isUser ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                      boxShadow: isUser ? "none" : "0 1px 1px rgba(40,50,35,0.04)",
                    }}
                  >
                    {m.content === "" && !isUser ? (
                      <span className="inline-flex gap-1 py-0.5">
                        {[0, 1, 2].map((d) => (
                          <span
                            key={d}
                            className="rounded-full"
                            style={{ width: 5, height: 5, background: "#9aa591", animation: "typingDot 1.1s ease-in-out infinite", animationDelay: `${d * 0.15}s` }}
                          />
                        ))}
                      </span>
                    ) : isUser ? (
                      <span className="whitespace-pre-wrap">{m.content}</span>
                    ) : (
                      <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: formatMarkdown(m.content) }} />
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={endRef} />
          </div>

          <div className="flex gap-2 p-3" style={{ borderTop: "1px solid #e1e6da", background: "#fff" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") send(input); }}
              placeholder="Ask the assistant…"
              className="flex-1 rounded-full px-4 py-2 text-sm"
              style={{ background: "#f2f4ee", border: "1px solid #e1e6da", color: "#273328" }}
              disabled={loading}
            />
            <button
              onClick={() => send(input)}
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="flex items-center justify-center rounded-full shrink-0 disabled:opacity-40 transition-transform hover:scale-105"
              style={{ width: 36, height: 36, background: "#3f7ea6", color: "#fff" }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 2 11 13" />
                <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
