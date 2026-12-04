"use client";

import * as React from "react";
import { H2, H3, Lead, Muted } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import { Avatar } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/feedback";
import { Accordion } from "@/components/ui/accordion";
import { Chart, Table } from "@/components/ui/data-display";
import { Item } from "@/components/ui/ai-chat";

type Page = "home" | "pricing" | "dashboard" | "billing" | "profile" | "contact";

export function SaasSite({ onNotify }: { onNotify: (msg: string) => void }) {
  const [page, setPage] = React.useState<Page>("home");
  const [annual, setAnnual] = React.useState(true);
  const [twoFactor, setTwoFactor] = React.useState(true);

  return (
    <div style={{ border: "1px solid var(--ev-border)", borderRadius: "var(--ev-radius-lg)", overflow: "hidden", background: "var(--ev-background)" }}>
      <header style={{ borderBottom: "1px solid var(--ev-border)", padding: "0.85rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <button type="button" onClick={() => setPage("home")} style={{ background: "none", border: 0, fontWeight: 800, fontSize: "1.1rem", cursor: "pointer", color: "var(--ev-foreground)" }}>
          PULSE CLOUD
        </button>
        <nav style={{ display: "flex", gap: "0.25rem", flexWrap: "wrap" }}>
          {(["home", "pricing", "dashboard", "billing", "profile", "contact"] as Page[]).map((p) => (
            <Button key={p} size="sm" variant={page === p ? "secondary" : "ghost"} onClick={() => setPage(p)}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </Button>
          ))}
        </nav>
      </header>

      <div style={{ padding: "2rem 1.5rem", display: "grid", gap: "2rem" }}>
        {page === "home" && (
          <>
            <section style={{ textAlign: "center", padding: "3rem 1.5rem", borderRadius: "var(--ev-radius-lg)", background: "var(--ev-secondary)", display: "grid", gap: "1rem", justifyItems: "center" }}>
              <Badge variant="outline">SOC2 Type II • 99.99% Uptime</Badge>
              <H2 style={{ fontSize: "2.2rem", maxWidth: 620 }}>Real-Time Product Analytics for Fast Teams</H2>
              <Lead style={{ maxWidth: 560 }}>Track events, revenue, and retention in milliseconds without heavy SDK bloat.</Lead>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <Button size="lg" onClick={() => setPage("dashboard")}>Open Live Dashboard</Button>
                <Button size="lg" variant="outline" onClick={() => setPage("pricing")}>View Pricing</Button>
              </div>
            </section>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
              <Card><CardHeader><CardTitle>Sub-10ms Ingestion</CardTitle><CardDescription>Edge-distributed event pipeline worldwide.</CardDescription></CardHeader></Card>
              <Card><CardHeader><CardTitle>SQL &amp; Funnel Explorer</CardTitle><CardDescription>Query billions of rows with instant charts.</CardDescription></CardHeader></Card>
              <Card><CardHeader><CardTitle>Automated Alerts</CardTitle><CardDescription>Slack and webhook alerts on anomalies.</CardDescription></CardHeader></Card>
              <Card><CardHeader><CardTitle>Session Replay</CardTitle><CardDescription>Lightweight DOM snapshots on demand.</CardDescription></CardHeader></Card>
              <Card><CardHeader><CardTitle>Feature Flags</CardTitle><CardDescription>Roll out features safely by percentage.</CardDescription></CardHeader></Card>
              <Card><CardHeader><CardTitle>Zero-Config SDKs</CardTitle><CardDescription>Works with Next.js, Bun, Node, and Flutter.</CardDescription></CardHeader></Card>
            </div>
          </>
        )}

        {page === "pricing" && (
          <div style={{ display: "grid", gap: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
              <div><H3>Simple, Transparent Pricing</H3><Muted>Start free, scale as your traffic grows.</Muted></div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Muted>Monthly</Muted>
                <Switch checked={annual} onCheckedChange={setAnnual} />
                <Badge variant="secondary">Annual (Save 20%)</Badge>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
              {[
                { plan: "Starter", price: "$0/mo", desc: "Up to 50k events/mo for side projects." },
                { plan: "Pro", price: annual ? "$24/mo" : "$29/mo", desc: "Up to 2M events/mo, team seats & alerts." },
                { plan: "Enterprise", price: "Custom", desc: "Dedicated cluster, SSO & 99.99% SLA." },
              ].map((tier) => (
                <Card key={tier.plan}>
                  <CardHeader>
                    <CardTitle>{tier.plan}</CardTitle>
                    <div style={{ fontSize: "1.75rem", fontWeight: 800, marginTop: "0.25rem" }}>{tier.price}</div>
                    <CardDescription>{tier.desc}</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button style={{ width: "100%" }} variant={tier.plan === "Pro" ? "primary" : "outline"} onClick={() => onNotify(`Selected ${tier.plan} plan`)}>
                      Choose {tier.plan}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
            <Card>
              <CardHeader><CardTitle>Plan Comparison</CardTitle></CardHeader>
              <CardContent>
                <Table
                  headers={["Feature", "Starter", "Pro", "Enterprise"]}
                  rows={[
                    ["Monthly Events", "50k", "2M", "Unlimited"],
                    ["Data Retention", "30 days", "1 year", "5 years"],
                    ["SAML SSO", "—", "—", "Included"],
                  ]}
                />
              </CardContent>
            </Card>
          </div>
        )}

        {page === "dashboard" && (
          <div style={{ display: "grid", gap: "1.5rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "1rem" }}>
              <Card><CardHeader><CardDescription>MRR</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>$48,920</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Active Workspaces</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>2,350</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Events / sec</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>14,200</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Net Churn</CardDescription><CardTitle style={{ fontSize: "1.75rem" }}>1.2%</CardTitle></CardHeader></Card>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" }}>
              <Card>
                <CardHeader><CardTitle>Quarterly Revenue</CardTitle></CardHeader>
                <CardContent><Chart data={[{ label: "Q1", value: 32 }, { label: "Q2", value: 48 }, { label: "Q3", value: 65 }, { label: "Q4", value: 91 }]} /></CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>API Quota &amp; Keys</CardTitle></CardHeader>
                <CardContent style={{ display: "grid", gap: "1rem" }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.35rem" }}><Muted>780k / 1M requests</Muted><Badge variant="secondary">78%</Badge></div>
                    <Progress value={78} />
                  </div>
                  <Field label="Live API Key"><Input readOnly value="pk_live_9482a0f8c12e..." /></Field>
                </CardContent>
                <CardFooter><Button variant="outline" onClick={() => onNotify("API key rotated!")}>Rotate Key</Button></CardFooter>
              </Card>
            </div>
            <Card>
              <CardHeader><CardTitle>Recent Event Stream</CardTitle></CardHeader>
              <CardContent>
                <Table
                  headers={["Event", "User", "Source", "Latency"]}
                  rows={[
                    ["checkout_completed", "usr_921", "Next.js", "8 ms"],
                    ["onboarding_step_2", "usr_884", "Flutter", "11 ms"],
                    ["plan_upgraded", "usr_712", "Web", "6 ms"],
                  ]}
                />
              </CardContent>
            </Card>
          </div>
        )}

        {page === "billing" && (
          <div style={{ display: "grid", gap: "1.5rem" }}>
            <Card>
              <CardHeader>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div><CardTitle>Pro Plan ($24/mo)</CardTitle><CardDescription>Next billing date: Jan 01, 2027</CardDescription></div>
                  <Button variant="outline" onClick={() => setPage("pricing")}>Change Plan</Button>
                </div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader><CardTitle>Invoices &amp; Billing History</CardTitle></CardHeader>
              <CardContent>
                <Table
                  headers={["Invoice", "Date", "Amount", "Status"]}
                  rows={[
                    ["INV-2026-12", "Dec 01, 2026", "$24.00", <Badge key="1" variant="secondary">Paid</Badge>],
                    ["INV-2026-11", "Nov 01, 2026", "$24.00", <Badge key="2" variant="secondary">Paid</Badge>],
                  ]}
                />
              </CardContent>
            </Card>
          </div>
        )}

        {page === "profile" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1.5rem" }}>
            <Card>
              <CardHeader>
                <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                  <Avatar fallback="MK" />
                  <div><CardTitle>Maya K.</CardTitle><CardDescription>Workspace Owner • Pulse Cloud</CardDescription></div>
                </div>
              </CardHeader>
              <CardContent style={{ display: "grid", gap: "0.9rem" }}>
                <Field label="Workspace Name"><Input defaultValue="Acme Analytics" /></Field>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Muted>Two-Factor Authentication</Muted>
                  <Switch checked={twoFactor} onCheckedChange={setTwoFactor} />
                </div>
              </CardContent>
              <CardFooter><Button onClick={() => onNotify("Workspace settings saved!")}>Save</Button></CardFooter>
            </Card>
            <Card>
              <CardHeader><CardTitle>Team Members</CardTitle></CardHeader>
              <CardContent>
                <Item title="Maya K." subtitle="maya@acme.dev" right={<Badge variant="primary">Owner</Badge>} />
                <Item title="Liam R." subtitle="liam@acme.dev" right={<Badge variant="secondary">Admin</Badge>} />
              </CardContent>
            </Card>
          </div>
        )}

        {page === "contact" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            <Card>
              <CardHeader><CardTitle>Contact Sales</CardTitle><CardDescription>Book an enterprise demo.</CardDescription></CardHeader>
              <CardContent style={{ display: "grid", gap: "0.85rem" }}>
                <Field label="Work Email"><Input type="email" placeholder="you@company.com" /></Field>
                <Field label="Message"><Textarea placeholder="Tell us about your event volume..." /></Field>
              </CardContent>
              <CardFooter><Button onClick={() => onNotify("Sales request sent!")}>Request Demo</Button></CardFooter>
            </Card>
            <Card>
              <CardHeader><CardTitle>Sales &amp; Compliance FAQ</CardTitle></CardHeader>
              <CardContent>
                <Accordion items={[{ id: "1", title: "Do you offer annual discounts?", content: "Yes, 20% off on annual billing." }, { id: "2", title: "Is SAML SSO included?", content: "Included on all Enterprise plans." }, { id: "3", title: "Where is data hosted?", content: "US-East, EU-Central, or dedicated VPC." }]} />
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <footer style={{ borderTop: "1px solid var(--ev-border)", padding: "1.25rem 1.5rem", display: "flex", justifyContent: "space-between", background: "var(--ev-secondary)" }}>
        <Muted>© 2026 Pulse Cloud Inc. — Built with Evident UI</Muted>
        <Muted>Status: All Systems Operational</Muted>
      </footer>
    </div>
  );
}
