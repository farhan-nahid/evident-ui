"use client";
import * as React from "react";

export function Calendar({
  value,
  onChange,
}: {
  value?: string;
  onChange?: (isoDate: string) => void;
}) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const monthName = now.toLocaleString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="ev-card" style={{ padding: "0.75rem", width: "fit-content" }}>
      <div style={{ textAlign: "center", fontWeight: 600, fontSize: "0.875rem", marginBottom: "0.5rem" }}>
        {monthName}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 2rem)", gap: "0.25rem" }}>
        {days.map((d) => {
          const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
          const active = value === iso;
          return (
            <button
              key={d}
              type="button"
              onClick={() => onChange?.(iso)}
              className={`ev-btn ev-btn-sm ${active ? "ev-btn-primary" : "ev-btn-ghost"}`}
              style={{ width: "2rem", padding: 0 }}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function DatePicker({ value, onChange }: { value?: string; onChange?: (val: string) => void }) {
  return (
    <input
      type="date"
      className="ev-input"
      value={value || ""}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange?.(e.target.value)}
    />
  );
}
