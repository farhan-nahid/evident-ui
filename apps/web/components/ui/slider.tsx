import * as React from "react";

export function Slider({ className = "", ...props }: React.ComponentPropsWithoutRef<"input">) {
  return <input type="range" className={`ev-slider ${className}`.trim()} {...props} />;
}
