import * as React from "react";

export function Alert({
  variant = "default",
  title,
  description,
  children,
}: {
  variant?: "default" | "destructive";
  title?: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div role="alert" className={`ev-alert ${variant === "destructive" ? "ev-alert-destructive" : ""}`.trim()}>
      <div style={{ flex: 1 }}>
        {title && <h5 className="ev-alert-title">{title}</h5>}
        {description && <p className="ev-alert-desc">{description}</p>}
        {children}
      </div>
    </div>
  );
}
