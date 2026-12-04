"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Moon, Sun } from "lucide-react";

export function SiteHeader({ rightSlot }: { rightSlot?: React.ReactNode }) {
  const pathname = usePathname();
  const [dark, setDark] = React.useState(false);

  React.useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  }

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center justify-center rounded-md px-3 h-8 text-xs font-medium transition-colors ${
      active
        ? "bg-secondary text-secondary-foreground"
        : "text-foreground hover:bg-accent hover:text-accent-foreground"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur px-6 py-3">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <Link href="/" className="flex items-center gap-2 font-bold text-base text-foreground no-underline">
            <span>evident/ui</span>
            <Badge variant="secondary">v0.1</Badge>
          </Link>
          <nav className="flex items-center gap-1">
            <Link href="/" className={navLinkClass(pathname === "/")}>Docs</Link>
            <Link href="/components" className={navLinkClass(pathname === "/components")}>Components</Link>
            <Link href="/create" className={navLinkClass(pathname === "/create")}>Create</Link>
            <Link href="/demos" className={navLinkClass(pathname === "/demos")}>Demos</Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {rightSlot}
          <Button variant="outline" size="icon" aria-label="Toggle theme" onClick={toggleTheme}>
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </header>
  );
}
