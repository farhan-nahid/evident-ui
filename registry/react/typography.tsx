import * as React from "react";

export function H1({ className = "", ...props }: React.ComponentPropsWithoutRef<"h1"> & { children?: React.ReactNode }) {
  return <h1 className={`text-4xl font-extrabold tracking-tight leading-tight ${className}`.trim()} {...props} />;
}
export function H2({ className = "", ...props }: React.ComponentPropsWithoutRef<"h2"> & { children?: React.ReactNode }) {
  return <h2 className={`text-3xl font-bold tracking-tight leading-snug ${className}`.trim()} {...props} />;
}
export function H3({ className = "", ...props }: React.ComponentPropsWithoutRef<"h3"> & { children?: React.ReactNode }) {
  return <h3 className={`text-2xl font-semibold tracking-tight leading-snug ${className}`.trim()} {...props} />;
}
export function H4({ className = "", ...props }: React.ComponentPropsWithoutRef<"h4"> & { children?: React.ReactNode }) {
  return <h4 className={`text-xl font-semibold leading-snug ${className}`.trim()} {...props} />;
}
export function P({ className = "", ...props }: React.ComponentPropsWithoutRef<"p"> & { children?: React.ReactNode }) {
  return <p className={`text-base leading-relaxed ${className}`.trim()} {...props} />;
}
export function Lead({ className = "", ...props }: React.ComponentPropsWithoutRef<"p"> & { children?: React.ReactNode }) {
  return <p className={`text-lg text-muted-foreground leading-relaxed ${className}`.trim()} {...props} />;
}
export function Muted({ className = "", ...props }: React.ComponentPropsWithoutRef<"p"> & { children?: React.ReactNode }) {
  return <p className={`text-sm text-muted-foreground ${className}`.trim()} {...props} />;
}
export function Blockquote({ className = "", ...props }: React.ComponentPropsWithoutRef<"blockquote"> & { children?: React.ReactNode }) {
  return <blockquote className={`border-l-2 border-border pl-4 italic text-muted-foreground ${className}`.trim()} {...props} />;
}
export function InlineCode({ className = "", ...props }: React.ComponentPropsWithoutRef<"code"> & { children?: React.ReactNode }) {
  return <code className={`rounded bg-muted px-1.5 py-0.5 font-mono text-xs ${className}`.trim()} {...props} />;
}
