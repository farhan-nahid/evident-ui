"use client";
import * as React from "react";

export function Toggle({
  pressed = false,
  onPressedChange,
  children,
  className = "",
}: {
  pressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      data-state={pressed ? "on" : "off"}
      onClick={() => onPressedChange?.(!pressed)}
      className={`ev-toggle ${className}`.trim()}
    >
      {children}
    </button>
  );
}

export function ToggleGroup({
  options,
  value,
  onChange,
}: {
  options: Array<{ label: string; value: string }>;
  value?: string;
  onChange?: (val: string) => void;
}) {
  return (
    <div className="ev-toggle-group" role="group">
      {options.map((opt) => (
        <Toggle
          key={opt.value}
          pressed={value === opt.value}
          onPressedChange={() => onChange?.(opt.value)}
        >
          {opt.label}
        </Toggle>
      ))}
    </div>
  );
}
