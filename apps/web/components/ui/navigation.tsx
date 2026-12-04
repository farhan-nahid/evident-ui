import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Breadcrumb({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground list-none p-0 m-0">
        {items.map((item, i) => (
          <React.Fragment key={item.label}>
            <li>
              {item.href ? (
                <a href={item.href} className="hover:text-foreground transition-colors">
                  {item.label}
                </a>
              ) : (
                <span className="font-medium text-foreground">{item.label}</span>
              )}
            </li>
            {i < items.length - 1 && (
              <li aria-hidden="true" className="inline-flex items-center">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
            )}
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
}) {
  return (
    <nav aria-label="Pagination">
      <ul className="flex items-center gap-1 list-none p-0 m-0">
        <li>
          <button
            type="button"
            className="inline-flex h-8 items-center gap-1 rounded-md border border-border bg-background px-2.5 text-xs font-medium hover:bg-accent disabled:opacity-50 cursor-pointer"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Prev</span>
          </button>
        </li>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <li key={p}>
            <button
              type="button"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-md text-xs font-medium cursor-pointer ${
                p === page ? "bg-primary text-primary-foreground" : "hover:bg-accent"
              }`}
              onClick={() => onPageChange(p)}
            >
              {p}
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            className="inline-flex h-8 items-center gap-1 rounded-md border border-border bg-background px-2.5 text-xs font-medium hover:bg-accent disabled:opacity-50 cursor-pointer"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
