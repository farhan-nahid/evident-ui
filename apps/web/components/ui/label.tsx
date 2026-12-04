import * as React from "react";

export function Label({ className = "", ...props }: React.ComponentPropsWithoutRef<"label"> & { children?: React.ReactNode }) {
  return <label className={`ev-label ${className}`.trim()} {...props} />;
}
