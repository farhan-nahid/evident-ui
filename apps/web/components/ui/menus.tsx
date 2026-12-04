"use client";
import * as React from "react";

export type DropdownItem =
  | { type?: "item"; label: string; shortcut?: string; destructive?: boolean; onClick?: () => void }
  | { type: "label"; label: string }
  | { type: "separator" };

export function DropdownMenu({
  trigger,
  items,
}: {
  trigger: React.ReactNode;
  items: DropdownItem[];
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="ev-popover-wrap">
      <span onClick={() => setOpen((o) => !o)}>{trigger}</span>
      {open && (
        <div role="menu" className="ev-popover-content" style={{ minWidth: "13rem" }}>
          {items.map((item, idx) => {
            if (item.type === "separator") {
              return <div key={`sep-${idx}`} className="ev-menu-separator" />;
            }
            if (item.type === "label") {
              return <div key={`lbl-${idx}`} className="ev-menu-label">{item.label}</div>;
            }
            return (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                className="ev-menu-item"
                style={item.destructive ? { color: "var(--ev-destructive)" } : undefined}
                onClick={() => {
                  item.onClick?.();
                  setOpen(false);
                }}
              >
                <span>{item.label}</span>
                {item.shortcut && <kbd className="ev-kbd">{item.shortcut}</kbd>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ContextMenu({
  children,
  items,
}: {
  children?: React.ReactNode;
  items: Array<{ label: string; onClick?: () => void }>;
}) {
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
  return (
    <div
      onContextMenu={(e) => {
        e.preventDefault();
        setPos({ x: e.clientX, y: e.clientY });
      }}
      onClick={() => setPos(null)}
    >
      {children}
      {pos && (
        <div
          className="ev-popover-content"
          style={{ position: "fixed", left: pos.x, top: pos.y }}
        >
          {items.map((item) => (
            <button key={item.label} type="button" className="ev-menu-item" onClick={() => { item.onClick?.(); setPos(null); }}>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Menubar({ menus }: { menus: Array<{ label: string; items: Array<{ label: string }> }> }) {
  const [active, setActive] = React.useState<string | null>(null);
  return (
    <div className="ev-menubar">
      {menus.map((m) => (
        <div key={m.label} className="ev-popover-wrap">
          <button type="button" className="ev-btn ev-btn-ghost ev-btn-sm" onClick={() => setActive(active === m.label ? null : m.label)}>
            {m.label}
          </button>
          {active === m.label && (
            <div className="ev-popover-content">
              {m.items.map((it) => (
                <button key={it.label} type="button" className="ev-menu-item" onClick={() => setActive(null)}>
                  {it.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function NavigationMenu({ links }: { links: Array<{ label: string; href: string }> }) {
  return (
    <nav>
      <ul className="ev-nav-list">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="ev-btn ev-btn-ghost ev-btn-sm">{l.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Command({
  items,
  placeholder = "Type a command or search...",
}: {
  items: Array<{ label: string; group?: string; onSelect?: () => void }>;
  placeholder?: string;
}) {
  const [q, setQ] = React.useState("");
  const filtered = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="ev-card" style={{ overflow: "hidden" }}>
      <div style={{ padding: "0.5rem", borderBottom: "1px solid var(--ev-border)" }}>
        <input
          className="ev-input"
          style={{ border: 0, boxShadow: "none" }}
          placeholder={placeholder}
          value={q}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQ(e.target.value)}
        />
      </div>
      <div style={{ padding: "0.25rem", maxHeight: 200, overflowY: "auto" }}>
        {filtered.map((item) => (
          <button key={item.label} type="button" className="ev-menu-item" onClick={item.onSelect}>
            <span>{item.label}</span>
            {item.group && <span className="ev-muted">{item.group}</span>}
          </button>
        ))}
        {filtered.length === 0 && <div className="ev-muted" style={{ padding: "0.75rem", textAlign: "center" }}>No results found.</div>}
      </div>
    </div>
  );
}
