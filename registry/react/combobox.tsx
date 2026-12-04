"use client";
import * as React from "react";

export function Combobox({
  options,
  value,
  onChange,
  placeholder = "Search...",
}: {
  options: Array<{ label: string; value: string }>;
  value?: string;
  onChange?: (val: string) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const filtered = options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()));
  const selected = options.find((o) => o.value === value);

  return (
    <div className="ev-popover-wrap" style={{ width: "100%" }}>
      <button type="button" className="ev-btn ev-btn-outline" style={{ width: "100%", justifyContent: "space-between" }} onClick={() => setOpen(!open)}>
        <span>{selected ? selected.label : placeholder}</span>
        <span>▾</span>
      </button>
      {open && (
        <div className="ev-popover-content" style={{ width: "100%" }}>
          <input
            className="ev-input"
            placeholder={placeholder}
            value={query}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
            style={{ marginBottom: "0.5rem" }}
          />
          <div style={{ maxHeight: 160, overflowY: "auto" }}>
            {filtered.length === 0 ? (
              <div className="ev-muted" style={{ padding: "0.5rem" }}>No results.</div>
            ) : (
              filtered.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  className="ev-menu-item"
                  onClick={() => { onChange?.(o.value); setOpen(false); }}
                >
                  <span>{o.label}</span>
                  {o.value === value && <span>✓</span>}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
