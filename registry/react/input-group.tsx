import * as React from "react";

export function InputGroup({ className = "", ...props }: React.ComponentPropsWithoutRef<"div"> & { children?: React.ReactNode }) {
  return <div className={`ev-input-group ${className}`.trim()} {...props} />;
}

export function InputAddon({ className = "", ...props }: React.ComponentPropsWithoutRef<"span"> & { children?: React.ReactNode }) {
  return <span className={`ev-input-addon ${className}`.trim()} {...props} />;
}
