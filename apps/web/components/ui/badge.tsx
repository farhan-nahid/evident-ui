import * as React from "react";

export interface BadgeProps extends React.ComponentPropsWithoutRef<"span"> {
  variant?: "primary" | "secondary" | "outline" | "destructive";
  children?: React.ReactNode;
}

const BADGE_VARIANTS: Record<NonNullable<BadgeProps["variant"]>, string> = {
  primary: "border-transparent bg-primary text-primary-foreground",
  secondary: "border-transparent bg-secondary text-secondary-foreground",
  outline: "border-border text-foreground",
  destructive: "border-transparent bg-destructive text-destructive-foreground",
};

export function Badge({
  variant = "primary",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-4 ${BADGE_VARIANTS[variant]} ${className}`.trim()}
      {...props}
    />
  );
}
