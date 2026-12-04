import * as React from "react";

export function ButtonGroup({ className = "", ...props }: React.ComponentPropsWithoutRef<"div"> & { children?: React.ReactNode }) {
  return <div role="group" className={`ev-btn-group ${className}`.trim()} {...props} />;
}
