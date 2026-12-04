"use client";
import * as React from "react";

export function Tabs({
  tabs,
  defaultValue,
}: {
  tabs: Array<{ value: string; label: string; content: React.ReactNode }>;
  defaultValue?: string;
}) {
  const [active, setActive] = React.useState(defaultValue || tabs[0]?.value);
  const current = tabs.find((t) => t.value === active);

  return (
    <div>
      <div role="tablist" className="ev-tabs-list">
        {tabs.map((t) => (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={active === t.value}
            data-state={active === t.value ? "active" : "inactive"}
            className="ev-tabs-trigger"
            onClick={() => setActive(t.value)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="ev-tabs-content">
        {current?.content}
      </div>
    </div>
  );
}
