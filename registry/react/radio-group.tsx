import * as React from "react";

export function RadioGroup({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: Array<{ label: string; value: string }>;
  value?: string;
  onChange?: (val: string) => void;
}) {
  return (
    <div role="radiogroup" style={{ display: "grid", gap: "0.5rem" }}>
      {options.map((opt) => (
        <label key={opt.value} style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", cursor: "pointer" }}>
          <input
            type="radio"
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange?.(opt.value)}
            className="ev-radio"
          />
          {opt.label}
        </label>
      ))}
    </div>
  );
}
