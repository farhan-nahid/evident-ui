"use client";
import * as React from "react";
import { X } from "lucide-react";

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[1px] p-4 ev-animate-fade"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-md rounded-lg border border-border bg-background p-6 text-foreground shadow-xl ev-animate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-sm p-1 text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
        <h3 className="text-lg font-semibold leading-none">{title}</h3>
        {description && <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>}
        <div className="my-4">{children}</div>
        {footer && <div className="flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}

export const AlertDialog = Dialog;

export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children?: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] ev-animate-fade" onClick={onClose}>
      <div
        className="fixed inset-y-0 right-0 z-50 w-88 max-w-[90vw] border-l border-border bg-background p-6 shadow-xl ev-animate-sheet"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="rounded-sm p-1 text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Drawer({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children?: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] ev-animate-fade" onClick={onClose}>
      <div
        className="fixed inset-x-0 bottom-0 z-50 max-h-[80vh] rounded-t-xl border-t border-border bg-background p-6 shadow-xl ev-animate-drawer"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-muted" />
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="rounded-sm p-1 text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Popover({ trigger, children }: { trigger: React.ReactNode; children?: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative inline-block">
      <span onClick={() => setOpen(!open)}>{trigger}</span>
      {open && (
        <div className="absolute left-0 top-[calc(100%+0.4rem)] z-40 min-w-56 rounded-md border border-border bg-popover p-3 text-popover-foreground shadow-md ev-animate-popover">
          {children}
        </div>
      )}
    </div>
  );
}

export function Tooltip({ text, children }: { text: string; children?: React.ReactNode }) {
  return (
    <span className="ev-tooltip-wrap">
      {children}
      <span role="tooltip" className="ev-tooltip-box">{text}</span>
    </span>
  );
}

export function HoverCard({ trigger, children }: { trigger: React.ReactNode; children?: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <span className="relative inline-block" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {trigger}
      {open && (
        <div className="absolute left-0 top-[calc(100%+0.4rem)] z-40 min-w-60 rounded-md border border-border bg-popover p-3 text-popover-foreground shadow-md ev-animate-popover">
          {children}
        </div>
      )}
    </span>
  );
}

export function Toast({
  open,
  title,
  description,
  onClose,
}: {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div
      role="status"
      className="fixed bottom-5 right-5 z-50 min-w-72 rounded-lg border border-border bg-card p-4 text-card-foreground shadow-lg ev-animate-drawer"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold">{title}</div>
          {description && <div className="mt-1 text-xs text-muted-foreground">{description}</div>}
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="rounded-sm p-1 text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
