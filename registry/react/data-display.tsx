"use client";
import * as React from "react";

export function Table({
  headers,
  rows,
}: {
  headers: string[];
  rows: Array<Array<React.ReactNode>>;
}) {
  return (
    <div className="ev-table-wrap">
      <table className="ev-table">
        <thead>
          <tr>{headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>{row.map((cell, c) => <td key={c}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DataTable({
  headers,
  rows,
  searchPlaceholder = "Filter rows...",
}: {
  headers: string[];
  rows: Array<Array<string>>;
  searchPlaceholder?: string;
}) {
  const [filter, setFilter] = React.useState("");
  const filtered = rows.filter((r) => r.some((cell) => cell.toLowerCase().includes(filter.toLowerCase())));
  return (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      <input
        className="ev-input"
        style={{ maxWidth: 260 }}
        placeholder={searchPlaceholder}
        value={filter}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilter(e.target.value)}
      />
      <Table headers={headers} rows={filtered} />
    </div>
  );
}

export function Carousel({ slides }: { slides: React.ReactNode[] }) {
  const [idx, setIdx] = React.useState(0);
  return (
    <div className="ev-card" style={{ padding: "1.25rem", display: "grid", gap: "1rem" }}>
      <div>{slides[idx]}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button type="button" className="ev-btn ev-btn-outline ev-btn-sm" onClick={() => setIdx((idx - 1 + slides.length) % slides.length)}>Prev</button>
        <span className="ev-muted">{idx + 1} / {slides.length}</span>
        <button type="button" className="ev-btn ev-btn-outline ev-btn-sm" onClick={() => setIdx((idx + 1) % slides.length)}>Next</button>
      </div>
    </div>
  );
}

export function Chart({ data }: { data: Array<{ label: string; value: number }> }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="ev-card" style={{ padding: "1.25rem" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "0.75rem", height: 140 }}>
        {data.map((d) => (
          <div key={d.label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "0.35rem", height: "100%", justifyContent: "flex-end" }}>
            <div style={{ width: "100%", height: `${(d.value / max) * 100}%`, background: "var(--ev-primary)", borderRadius: "var(--ev-radius-sm)" }} title={`${d.label}: ${d.value}`} />
            <span className="ev-muted" style={{ fontSize: "0.75rem" }}>{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ScrollArea({ height = 160, children }: { height?: number; children?: React.ReactNode }) {
  return <div className="ev-scroll-area" style={{ height, padding: "0.75rem" }}>{children}</div>;
}

export function Resizable({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", border: "1px solid var(--ev-border)", borderRadius: "var(--ev-radius-md)", overflow: "hidden" }}>
      <div style={{ padding: "1rem", borderRight: "1px solid var(--ev-border)" }}>{left}</div>
      <div style={{ padding: "1rem" }}>{right}</div>
    </div>
  );
}

export function Sidebar({ items }: { items: Array<{ label: string; href?: string; active?: boolean }> }) {
  return (
    <aside className="ev-sidebar">
      {items.map((item) => (
        <a key={item.label} href={item.href || "#"} className={`ev-btn ev-btn-sm ${item.active ? "ev-btn-secondary" : "ev-btn-ghost"}`} style={{ justifyContent: "flex-start" }}>
          {item.label}
        </a>
      ))}
    </aside>
  );
}

export function CodeBlock({ code }: { code: string }) {
  return <pre className="ev-code-block"><code>{code}</code></pre>;
}
