import * as React from "react";

export function Card({
  className = "",
  ...props
}: React.ComponentPropsWithoutRef<"div"> & { children?: React.ReactNode }) {
  return (
    <div
      className={`rounded-lg border border-border bg-card text-card-foreground shadow-xs ${className}`.trim()}
      {...props}
    />
  );
}

export function CardHeader({
  className = "",
  ...props
}: React.ComponentPropsWithoutRef<"div"> & { children?: React.ReactNode }) {
  return <div className={`flex flex-col gap-1.5 p-6 ${className}`.trim()} {...props} />;
}

export function CardTitle({
  className = "",
  ...props
}: React.ComponentPropsWithoutRef<"h3"> & { children?: React.ReactNode }) {
  return <h3 className={`text-lg font-semibold leading-tight tracking-tight ${className}`.trim()} {...props} />;
}

export function CardDescription({
  className = "",
  ...props
}: React.ComponentPropsWithoutRef<"p"> & { children?: React.ReactNode }) {
  return <p className={`text-sm text-muted-foreground ${className}`.trim()} {...props} />;
}

export function CardContent({
  className = "",
  ...props
}: React.ComponentPropsWithoutRef<"div"> & { children?: React.ReactNode }) {
  return <div className={`px-6 pb-6 ${className}`.trim()} {...props} />;
}

export function CardFooter({
  className = "",
  ...props
}: React.ComponentPropsWithoutRef<"div"> & { children?: React.ReactNode }) {
  return <div className={`flex items-center px-6 pb-6 ${className}`.trim()} {...props} />;
}
