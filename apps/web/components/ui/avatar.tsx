import * as React from "react";

export function Avatar({ src, alt = "", fallback }: { src?: string; alt?: string; fallback: string }) {
  return (
    <span className="ev-avatar">
      {src ? <img src={src} alt={alt} /> : <span>{fallback}</span>}
    </span>
  );
}
