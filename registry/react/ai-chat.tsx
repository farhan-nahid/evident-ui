import * as React from "react";
import { Paperclip } from "lucide-react";

export function Bubble({ role = "bot", children }: { role?: "user" | "bot"; children?: React.ReactNode }) {
  return <div className={`ev-bubble ev-bubble-${role}`}>{children}</div>;
}

export function Message({ author, text, role = "bot" }: { author: string; text: string; role?: "user" | "bot" }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: role === "user" ? "flex-end" : "flex-start", gap: "0.25rem" }}>
      <span className="ev-muted" style={{ fontSize: "0.75rem" }}>{author}</span>
      <Bubble role={role}>{text}</Bubble>
    </div>
  );
}

export function MessageScroller({ children }: { children?: React.ReactNode }) {
  return <div className="ev-scroll-area" style={{ height: 200, padding: "1rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>{children}</div>;
}

export function Attachment({ name, size }: { name: string; size: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs">
      <Paperclip className="h-3.5 w-3.5 text-muted-foreground" />
      <span className="font-medium">{name}</span>
      <span className="text-muted-foreground">({size})</span>
    </div>
  );
}

export function Trace({ steps }: { steps: Array<{ label: string; status: "done" | "running" }> }) {
  return (
    <div style={{ display: "grid", gap: "0.5rem" }}>
      {steps.map((s) => (
        <div key={s.label} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem" }}>
          <span className="ev-marker" style={{ background: s.status === "done" ? "#16a34a" : "var(--ev-primary)" }} />
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Questionnaire({ question, options, onSelect }: { question: string; options: string[]; onSelect?: (opt: string) => void }) {
  return (
    <div className="ev-card" style={{ padding: "1rem", display: "grid", gap: "0.75rem" }}>
      <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{question}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        {options.map((o) => (
          <button key={o} type="button" className="ev-btn ev-btn-outline ev-btn-sm" onClick={() => onSelect?.(o)}>{o}</button>
        ))}
      </div>
    </div>
  );
}

export function Direction({ dir = "ltr", children }: { dir?: "ltr" | "rtl"; children?: React.ReactNode }) {
  return <div dir={dir}>{children}</div>;
}

export function Item({ title, subtitle, right }: { title: string; subtitle?: string; right?: React.ReactNode }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.5rem 0", borderBottom: "1px solid var(--ev-border)" }}>
      <div>
        <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>{title}</div>
        {subtitle && <div className="ev-muted">{subtitle}</div>}
      </div>
      {right}
    </div>
  );
}
