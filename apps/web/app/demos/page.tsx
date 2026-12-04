"use client";

import * as React from "react";
import { SiteHeader } from "@/components/site-header";
import { H1, Lead, Muted } from "@/components/ui/typography";
import { Toast } from "@/components/ui/overlays";
import { EcommerceSite } from "@/components/demos/ecommerce-site";
import { HrmSite } from "@/components/demos/hrm-site";
import { SchoolSite } from "@/components/demos/school-site";
import { SaasSite } from "@/components/demos/saas-site";
import { ClinicSite } from "@/components/demos/clinic-site";

type DemoId = "ecommerce" | "hrm" | "school" | "saas" | "clinic";

const DEMOS: Array<{ id: DemoId; label: string; desc: string }> = [
  { id: "ecommerce", label: "E-Commerce Website", desc: "Home, Products, Details, Cart, Orders, Profile, Contact" },
  { id: "hrm", label: "HRM Portal", desc: "Home, Employees, Leave, Payroll, Profile, HR Desk" },
  { id: "school", label: "School Website", desc: "Home, Courses, Students, Grades, Profile, Contact" },
  { id: "saas", label: "SaaS Product", desc: "Home, Pricing, Dashboard, Billing, Profile, Contact" },
  { id: "clinic", label: "Clinic / Hospital", desc: "Home, Doctors, Book Visit, Visits, Profile, Contact" },
];

export default function DemosPage() {
  const [active, setActive] = React.useState<DemoId>("ecommerce");
  const [toast, setToast] = React.useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-7xl px-6 py-8 grid gap-6">
        <div>
          <H1 className="text-3xl">Full Website Demos</H1>
          <Lead className="mt-1">
            Select a category below to explore a complete multi-page website built with Evident UI &amp; Tailwind CSS.
          </Lead>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {DEMOS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setActive(d.id)}
              className={`rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                active === d.id
                  ? "border-primary bg-secondary text-secondary-foreground"
                  : "border-border bg-card text-card-foreground hover:bg-accent"
              }`}
            >
              <div className="font-semibold text-sm">{d.label}</div>
              <Muted className="mt-1 text-xs">{d.desc}</Muted>
            </button>
          ))}
        </div>

        {active === "ecommerce" && <EcommerceSite onNotify={setToast} />}
        {active === "hrm" && <HrmSite onNotify={setToast} />}
        {active === "school" && <SchoolSite onNotify={setToast} />}
        {active === "saas" && <SaasSite onNotify={setToast} />}
        {active === "clinic" && <ClinicSite onNotify={setToast} />}
      </main>

      <Toast open={Boolean(toast)} onClose={() => setToast(null)} title={toast || ""} />
    </div>
  );
}
