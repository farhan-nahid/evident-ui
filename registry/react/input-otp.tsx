"use client";
import * as React from "react";

export function InputOTP({
  length = 6,
  value = "",
  onChange,
}: {
  length?: number;
  value?: string;
  onChange?: (val: string) => void;
}) {
  const refs = React.useRef<Array<HTMLInputElement | null>>([]);
  const chars = Array.from({ length }, (_, i) => value[i] || "");

  function handleChange(idx: number, ch: string) {
    const clean = ch.slice(-1);
    const next = [...chars];
    next[idx] = clean;
    onChange?.(next.join(""));
    if (clean && idx < length - 1) refs.current[idx + 1]?.focus();
  }

  return (
    <div className="ev-otp-group">
      {chars.map((c, idx) => (
        <input
          key={idx}
          ref={(el) => { refs.current[idx] = el; }}
          className="ev-otp-slot"
          maxLength={1}
          value={c}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(idx, e.target.value)}
        />
      ))}
    </div>
  );
}
