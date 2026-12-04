"use client";
import * as React from "react";
import { Check, ChevronDown } from "lucide-react";

export function NativeSelect({
  className = "",
  children,
  ...props
}: React.ComponentPropsWithoutRef<"select"> & { children?: React.ReactNode }) {
  return (
    <select
      className={`flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs transition-colors focus:outline-none focus:border-ring focus:ring-2 focus:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 ${className}`.trim()}
      {...props}
    >
      {children}
    </select>
  );
}

export type SelectOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

export function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select an option...",
  className = "",
  children,
}: {
  options?: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? "");
  const containerRef = React.useRef<HTMLDivElement>(null);

  const resolvedOptions: SelectOption[] = React.useMemo(() => {
    if (options) return options;
    const items: SelectOption[] = [];
    React.Children.forEach(children, (child) => {
      if (React.isValidElement<{ value?: string; disabled?: boolean; children?: React.ReactNode }>(child)) {
        const label = typeof child.props.children === "string" ? child.props.children : String(child.props.children ?? "");
        items.push({
          value: child.props.value ?? label,
          label,
          disabled: child.props.disabled,
        });
      }
    });
    return items;
  }, [options, children]);

  const currentValue = value !== undefined ? value : internalValue;
  const selected = resolvedOptions.find((o) => o.value === currentValue);

  React.useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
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

  function handleSelect(val: string) {
    if (value === undefined) setInternalValue(val);
    onValueChange?.(val);
    setOpen(false);
  }

  return (
    <div ref={containerRef} className={`relative w-full ${className}`.trim()}>
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        className="inline-flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-background px-3 py-1 text-left text-sm text-foreground shadow-xs transition-colors hover:bg-accent focus:outline-none focus:border-ring focus:ring-2 focus:ring-ring/30 cursor-pointer"
        onClick={() => setOpen((o) => !o)}
      >
        <span className={`truncate ${selected ? "text-foreground" : "text-muted-foreground"}`}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 top-[calc(100%+0.35rem)] z-50 max-h-60 w-full overflow-y-auto rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md ev-animate-popover"
        >
          {resolvedOptions.map((opt) => {
            const isSelected = opt.value === currentValue;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                disabled={opt.disabled}
                className={`flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-1.5 text-left text-sm transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer ${
                  isSelected ? "bg-accent font-medium text-accent-foreground" : ""
                }`}
                onClick={() => handleSelect(opt.value)}
              >
                <span>{opt.label}</span>
                {isSelected && <Check className="h-4 w-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
