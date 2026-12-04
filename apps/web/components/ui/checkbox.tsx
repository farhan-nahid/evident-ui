import * as React from "react";

export function Checkbox({ className = "", ...props }: React.ComponentPropsWithoutRef<"input">) {
  return <input type="checkbox" className={`ev-checkbox ${className}`.trim()} {...props} />;
}
