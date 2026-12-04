import * as React from "react";

export function Separator({ orientation = "horizontal" }: { orientation?: "horizontal" | "vertical" }) {
  return <hr className={orientation === "vertical" ? "ev-separator-v" : "ev-separator-h"} />;
}

export function Progress({ value = 0 }: { value?: number }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div role="progressbar" aria-valuenow={clamped} aria-valuemin={0} aria-valuemax={100} className="ev-progress">
      <div className="ev-progress-bar" style={{ width: `${clamped}%` }} />
    </div>
  );
}

export function Skeleton({ width = "100%", height = "1rem", className = "" }: { width?: string | number; height?: string | number; className?: string }) {
  return <div className={`ev-skeleton ${className}`.trim()} style={{ width, height }} />;
}

export function Spinner({ size = 20 }: { size?: number }) {
  return <span className="ev-spinner" style={{ width: size, height: size }} aria-label="Loading" />;
}

export function Kbd({ children }: { children?: React.ReactNode }) {
  return <kbd className="ev-kbd">{children}</kbd>;
}

export function Marker({ color }: { color?: string }) {
  return <span className="ev-marker" style={color ? { background: color } : undefined} />;
}

export function AspectRatio({ ratio = 16 / 9, children }: { ratio?: number; children?: React.ReactNode }) {
  return <div style={{ position: "relative", width: "100%", aspectRatio: String(ratio), overflow: "hidden" }}>{children}</div>;
}

export function Empty({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="ev-empty">
      <div style={{ fontWeight: 600 }}>{title}</div>
      {description && <div className="ev-muted">{description}</div>}
      {action && <div style={{ marginTop: "0.5rem" }}>{action}</div>}
    </div>
  );
}
