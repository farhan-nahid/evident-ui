"use client";

import * as React from "react";
import { SiteHeader } from "@/components/site-header";
import { H1, Muted } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs } from "@/components/ui/tabs";
import { Avatar } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/feedback";
import { Chart, CodeBlock } from "@/components/ui/data-display";
import { Dialog, Toast } from "@/components/ui/overlays";
import { Message } from "@/components/ui/ai-chat";

type BasePalette = {
  id: string;
  label: string;
  light: { bg: string; fg: string; card: string; muted: string; mutedFg: string; border: string };
  dark: { bg: string; fg: string; card: string; muted: string; mutedFg: string; border: string };
};

const BASE_PALETTES: BasePalette[] = [
  {
    id: "zinc",
    label: "Zinc",
    light: { bg: "#ffffff", fg: "#09090b", card: "#ffffff", muted: "#f4f4f5", mutedFg: "#71717a", border: "#e4e4e7" },
    dark: { bg: "#09090b", fg: "#fafafa", card: "#09090b", muted: "#27272a", mutedFg: "#a1a1aa", border: "#27272a" },
  },
  {
    id: "slate",
    label: "Slate",
    light: { bg: "#ffffff", fg: "#020817", card: "#ffffff", muted: "#f1f5f9", mutedFg: "#64748b", border: "#e2e8f0" },
    dark: { bg: "#020817", fg: "#f8fafc", card: "#020817", muted: "#1e293b", mutedFg: "#94a3b8", border: "#1e293b" },
  },
  {
    id: "stone",
    label: "Stone",
    light: { bg: "#ffffff", fg: "#0c0a09", card: "#ffffff", muted: "#f5f5f4", mutedFg: "#78716c", border: "#e7e5e4" },
    dark: { bg: "#0c0a09", fg: "#fafaf9", card: "#0c0a09", muted: "#292524", mutedFg: "#a8a29e", border: "#292524" },
  },
  {
    id: "neutral",
    label: "Neutral",
    light: { bg: "#ffffff", fg: "#0a0a0a", card: "#ffffff", muted: "#f5f5f5", mutedFg: "#737373", border: "#e5e5e5" },
    dark: { bg: "#0a0a0a", fg: "#fafafa", card: "#0a0a0a", muted: "#262626", mutedFg: "#a3a3a3", border: "#262626" },
  },
];

const ACCENT_COLORS = [
  { id: "default", label: "Default", swatch: "#18181b", primary: "#18181b", primaryFg: "#fafafa", ring: "#a1a1aa" },
  { id: "blue", label: "Blue", swatch: "#2563eb", primary: "#2563eb", primaryFg: "#ffffff", ring: "#60a5fa" },
  { id: "green", label: "Green", swatch: "#16a34a", primary: "#16a34a", primaryFg: "#ffffff", ring: "#4ade80" },
  { id: "rose", label: "Rose", swatch: "#e11d48", primary: "#e11d48", primaryFg: "#ffffff", ring: "#fb7185" },
  { id: "orange", label: "Orange", swatch: "#ea580c", primary: "#ea580c", primaryFg: "#ffffff", ring: "#fb923c" },
  { id: "violet", label: "Violet", swatch: "#7c3aed", primary: "#7c3aed", primaryFg: "#ffffff", ring: "#a78bfa" },
  { id: "yellow", label: "Yellow", swatch: "#ca8a04", primary: "#ca8a04", primaryFg: "#ffffff", ring: "#facc15" },
  { id: "red", label: "Red", swatch: "#dc2626", primary: "#dc2626", primaryFg: "#ffffff", ring: "#f87171" },
];

const STYLES = [
  { id: "vega", label: "Vega", desc: "Classic shadcn/ui" },
  { id: "nova", label: "Nova", desc: "Compact & dense" },
  { id: "maia", label: "Maia", desc: "Soft & rounded" },
  { id: "lyra", label: "Lyra", desc: "Sharp & mono" },
] as const;

const RADIUS_OPTIONS = [
  { label: "0", value: "0rem" },
  { label: "0.3", value: "0.3rem" },
  { label: "0.5", value: "0.5rem" },
  { label: "0.75", value: "0.75rem" },
  { label: "1.0", value: "1rem" },
];

const FONT_MAP: Record<string, string> = {
  sans: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  serif: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
};

export default function CreatePage() {
  const [stylePreset, setStylePreset] = React.useState<"vega" | "nova" | "maia" | "lyra">("vega");
  const [baseId, setBaseId] = React.useState("zinc");
  const [accentId, setAccentId] = React.useState("default");
  const [radius, setRadius] = React.useState("0.5rem");
  const [font, setFont] = React.useState<"sans" | "serif" | "mono">("sans");
  const [previewDark, setPreviewDark] = React.useState(false);
  const [framework, setFramework] = React.useState("react");
  const [exportOpen, setExportOpen] = React.useState(false);
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);

  // Interactive preview states
  const [cookieNecessary] = React.useState(true);
  const [cookieFunctional, setCookieFunctional] = React.useState(false);
  const [cookiePerf, setCookiePerf] = React.useState(true);
  const [chatInput, setChatInput] = React.useState("");
  const [messages, setMessages] = React.useState([
    { author: "Support", role: "bot" as const, text: "Hi! How can we help you today?" },
    { author: "You", role: "user" as const, text: "Can I use these tokens in Flutter?" },
  ]);

  const base = BASE_PALETTES.find((b) => b.id === baseId) ?? BASE_PALETTES[0];
  const accent = ACCENT_COLORS.find((a) => a.id === accentId) ?? ACCENT_COLORS[0];
  const modeColors = previewDark ? base.dark : base.light;

  const resolvedPrimary =
    accent.id === "default" ? (previewDark ? "#fafafa" : base.light.fg) : accent.primary;
  const resolvedPrimaryFg =
    accent.id === "default" ? (previewDark ? base.dark.bg : "#fafafa") : accent.primaryFg;

  const previewStyle: React.CSSProperties = {
    ["--ev-primary" as string]: resolvedPrimary,
    ["--ev-primary-foreground" as string]: resolvedPrimaryFg,
    ["--ev-ring" as string]: accent.ring,
    ["--ev-radius-sm" as string]: radius === "0rem" ? "0rem" : `calc(${radius} * 0.5)`,
    ["--ev-radius-md" as string]: radius,
    ["--ev-radius-lg" as string]: radius === "0rem" ? "0rem" : `calc(${radius} * 1.4)`,
    ["--ev-background" as string]: modeColors.bg,
    ["--ev-foreground" as string]: modeColors.fg,
    ["--ev-card" as string]: modeColors.card,
    ["--ev-card-foreground" as string]: modeColors.fg,
    ["--ev-popover" as string]: modeColors.card,
    ["--ev-popover-foreground" as string]: modeColors.fg,
    ["--ev-secondary" as string]: modeColors.muted,
    ["--ev-secondary-foreground" as string]: modeColors.fg,
    ["--ev-muted" as string]: modeColors.muted,
    ["--ev-muted-foreground" as string]: modeColors.mutedFg,
    ["--ev-accent" as string]: modeColors.muted,
    ["--ev-accent-foreground" as string]: modeColors.fg,
    ["--ev-border" as string]: modeColors.border,
    ["--ev-input" as string]: modeColors.border,
    background: modeColors.bg,
    color: modeColors.fg,
    fontFamily: FONT_MAP[font],
    padding: stylePreset === "nova" ? "1.25rem" : "1.75rem",
    borderRadius: "var(--ev-radius-lg)",
    border: `1px solid ${modeColors.border}`,
    transition: "all 150ms ease",
  };

  function applyStylePreset(id: "vega" | "nova" | "maia" | "lyra") {
    setStylePreset(id);
    if (id === "vega") { setRadius("0.5rem"); setFont("sans"); }
    if (id === "nova") { setRadius("0.3rem"); setFont("sans"); }
    if (id === "maia") { setRadius("1rem"); setFont("sans"); }
    if (id === "lyra") { setRadius("0rem"); setFont("mono"); }
  }

  function randomize() {
    const b = BASE_PALETTES[Math.floor(Math.random() * BASE_PALETTES.length)];
    const a = ACCENT_COLORS[Math.floor(Math.random() * ACCENT_COLORS.length)];
    const r = RADIUS_OPTIONS[Math.floor(Math.random() * RADIUS_OPTIONS.length)];
    setBaseId(b.id);
    setAccentId(a.id);
    setRadius(r.value);
  }

  function resetAll() {
    setStylePreset("vega");
    setBaseId("zinc");
    setAccentId("default");
    setRadius("0.5rem");
    setFont("sans");
    setPreviewDark(false);
    setFramework("react");
  }

  const presetCode = `${stylePreset}-${baseId}-${accentId}-${radius.replace("rem", "")}`;

  const generatedCss = `:root {
  --ev-background: ${base.light.bg};
  --ev-foreground: ${base.light.fg};
  --ev-primary: ${accent.id === "default" ? base.light.fg : accent.primary};
  --ev-primary-foreground: ${accent.id === "default" ? "#fafafa" : accent.primaryFg};
  --ev-muted: ${base.light.muted};
  --ev-border: ${base.light.border};
  --ev-ring: ${accent.ring};
  --ev-radius-md: ${radius};
}`;

  const generatedDart = `EvidentTheme(
  background: Color(0xFF${modeColors.bg.replace("#", "").toUpperCase()}),
  foreground: Color(0xFF${modeColors.fg.replace("#", "").toUpperCase()}),
  primary: Color(0xFF${resolvedPrimary.replace("#", "").toUpperCase()}),
  primaryForeground: Color(0xFF${resolvedPrimaryFg.replace("#", "").toUpperCase()}),
  border: Color(0xFF${modeColors.border.replace("#", "").toUpperCase()}),
  ring: Color(0xFF${accent.ring.replace("#", "").toUpperCase()}),
)`;

  function sendChat(e: React.FormEvent) {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setMessages((prev) => [
      ...prev,
      { author: "You", role: "user", text: chatInput.trim() },
      { author: "Support", role: "bot", text: `Applied ${presetCode} preset!` },
    ]);
    setChatInput("");
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SiteHeader
        rightSlot={
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <Button variant="outline" size="sm" onClick={randomize}>Randomize</Button>
            <Button size="sm" onClick={() => setExportOpen(true)}>Create Project</Button>
          </div>
        }
      />

      <div
        style={{
          maxWidth: 1380,
          width: "100%",
          margin: "0 auto",
          padding: "1.5rem",
          display: "grid",
          gridTemplateColumns: "330px 1fr",
          gap: "1.5rem",
          alignItems: "start",
        }}
      >
        {/* Left Customizer Panel */}
        <Card style={{ position: "sticky", top: 73 }}>
          <CardHeader style={{ paddingBottom: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <CardTitle>Customize</CardTitle>
              <Button variant="ghost" size="sm" onClick={resetAll}>Reset</Button>
            </div>
            <CardDescription>Pick a style, base palette, accent color, and radius.</CardDescription>
          </CardHeader>
          <CardContent style={{ display: "grid", gap: "1.1rem" }}>
            {/* Style Preset */}
            <Field label="Style">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.4rem" }}>
                {STYLES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => applyStylePreset(s.id)}
                    className={`ev-btn ev-btn-sm ${stylePreset === s.id ? "ev-btn-secondary" : "ev-btn-outline"}`}
                    style={{ height: "auto", padding: "0.45rem 0.6rem", flexDirection: "column", alignItems: "flex-start", gap: "0.1rem" }}
                  >
                    <span style={{ fontWeight: 600, fontSize: "0.8rem" }}>{s.label}</span>
                    <span className="ev-muted" style={{ fontSize: "0.7rem" }}>{s.desc}</span>
                  </button>
                ))}
              </div>
            </Field>

            {/* Base Color */}
            <Field label="Base Color">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.35rem" }}>
                {BASE_PALETTES.map((b) => (
                  <Button
                    key={b.id}
                    size="sm"
                    variant={baseId === b.id ? "primary" : "outline"}
                    onClick={() => setBaseId(b.id)}
                    style={{ padding: "0 0.4rem", fontSize: "0.75rem" }}
                  >
                    {b.label}
                  </Button>
                ))}
              </div>
            </Field>

            {/* Accent Color */}
            <Field label="Theme Color">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.35rem" }}>
                {ACCENT_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setAccentId(c.id)}
                    className={`ev-btn ev-btn-sm ${accentId === c.id ? "ev-btn-secondary" : "ev-btn-outline"}`}
                    style={{ justifyContent: "flex-start", gap: "0.35rem", padding: "0 0.45rem" }}
                  >
                    <span style={{ width: 10, height: 10, borderRadius: "9999px", background: c.swatch, flexShrink: 0 }} />
                    <span style={{ fontSize: "0.72rem" }}>{c.label}</span>
                  </button>
                ))}
              </div>
            </Field>

            {/* Radius */}
            <Field label="Radius">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "0.35rem" }}>
                {RADIUS_OPTIONS.map((r) => (
                  <Button
                    key={r.value}
                    size="sm"
                    variant={radius === r.value ? "primary" : "outline"}
                    onClick={() => setRadius(r.value)}
                    style={{ padding: 0 }}
                  >
                    {r.label}
                  </Button>
                ))}
              </div>
            </Field>

            {/* Font & Mode */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              <Field label="Font">
                <Select value={font} onValueChange={(v) => setFont(v as "sans" | "serif" | "mono")}>
                  <option value="sans">Sans</option>
                  <option value="serif">Serif</option>
                  <option value="mono">Mono</option>
                </Select>
              </Field>
              <Field label="Mode">
                <Select value={previewDark ? "dark" : "light"} onValueChange={(v) => setPreviewDark(v === "dark")}>
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </Select>
              </Field>
            </div>

            {/* Target Framework */}
            <Field label="Target Framework">
              <Select value={framework} onValueChange={setFramework}>
                <option value="react">Next.js / React</option>
                <option value="vue">Vue 3</option>
                <option value="svelte">Svelte</option>
                <option value="wc">Web Components</option>
                <option value="flutter">Flutter (Dart)</option>
              </Select>
            </Field>

            <Button onClick={() => setExportOpen(true)}>Copy Theme &amp; CLI</Button>
          </CardContent>
        </Card>

        {/* Right Live Preview Canvas (shadcn Cards Showcase) */}
        <div style={{ display: "grid", gap: "1rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
            <div>
              <H1 style={{ fontSize: "1.5rem" }}>Build your theme</H1>
              <Muted>Preset: <code>{presetCode}</code> • Preview updates in real time.</Muted>
            </div>
            <Badge variant="outline">{framework.toUpperCase()}</Badge>
          </div>

          <section style={previewStyle}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem", alignItems: "start" }}>
              {/* Column 1 */}
              <div style={{ display: "grid", gap: "1.25rem" }}>
                {/* KPI + Chart Card */}
                <Card>
                  <CardHeader>
                    <CardDescription>Total Revenue</CardDescription>
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                      <CardTitle style={{ fontSize: "1.65rem" }}>$15,231.89</CardTitle>
                      <Badge variant="secondary">+20.1%</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Chart
                      data={[
                        { label: "Jan", value: 38 },
                        { label: "Feb", value: 52 },
                        { label: "Mar", value: 45 },
                        { label: "Apr", value: 78 },
                        { label: "May", value: 64 },
                        { label: "Jun", value: 94 },
                      ]}
                    />
                  </CardContent>
                </Card>

                {/* Create an Account Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>Create an account</CardTitle>
                    <CardDescription>Enter your email below to create your account</CardDescription>
                  </CardHeader>
                  <CardContent style={{ display: "grid", gap: "0.9rem" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                      <Button variant="outline">GitHub</Button>
                      <Button variant="outline">Google</Button>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <Separator /><span className="ev-muted" style={{ whiteSpace: "nowrap", fontSize: "0.7rem" }}>OR CONTINUE WITH</span><Separator />
                    </div>
                    <Field label="Email"><Input type="email" placeholder="m@example.com" /></Field>
                    <Field label="Password"><Input type="password" placeholder="••••••••" /></Field>
                  </CardContent>
                  <CardFooter>
                    <Button style={{ width: "100%" }} onClick={() => setToastMsg("Account created in preview!")}>Create account</Button>
                  </CardFooter>
                </Card>

                {/* Cookie Settings Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>Cookie Settings</CardTitle>
                    <CardDescription>Manage your cookie settings here.</CardDescription>
                  </CardHeader>
                  <CardContent style={{ display: "grid", gap: "1rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                      <div>
                        <Label>Strictly Necessary</Label>
                        <div className="ev-muted" style={{ fontSize: "0.78rem" }}>Essential for the website to function.</div>
                      </div>
                      <Switch checked={cookieNecessary} disabled />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                      <div>
                        <Label>Functional Cookies</Label>
                        <div className="ev-muted" style={{ fontSize: "0.78rem" }}>Provide personalized functionality.</div>
                      </div>
                      <Switch checked={cookieFunctional} onCheckedChange={setCookieFunctional} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                      <div>
                        <Label>Performance Cookies</Label>
                        <div className="ev-muted" style={{ fontSize: "0.78rem" }}>Help improve the website.</div>
                      </div>
                      <Switch checked={cookiePerf} onCheckedChange={setCookiePerf} />
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" style={{ width: "100%" }} onClick={() => setToastMsg("Cookie preferences saved")}>Save preferences</Button>
                  </CardFooter>
                </Card>
              </div>

              {/* Column 2 */}
              <div style={{ display: "grid", gap: "1.25rem" }}>
                {/* Team Members Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>Team Members</CardTitle>
                    <CardDescription>Invite your team members to collaborate.</CardDescription>
                  </CardHeader>
                  <CardContent style={{ display: "grid", gap: "0.9rem" }}>
                    {[
                      { initials: "SD", name: "Sofia Davis", email: "m@example.com", role: "owner" },
                      { initials: "JL", name: "Jackson Lee", email: "p@example.com", role: "member" },
                      { initials: "IN", name: "Isabella Nguyen", email: "i@example.com", role: "viewer" },
                    ].map((m) => (
                      <div key={m.email} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                          <Avatar fallback={m.initials} />
                          <div>
                            <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>{m.name}</div>
                            <div className="ev-muted" style={{ fontSize: "0.75rem" }}>{m.email}</div>
                          </div>
                        </div>
                        <div style={{ width: 110 }}>
                          <Select defaultValue={m.role}>
                            <option value="owner">Owner</option>
                            <option value="member">Member</option>
                            <option value="viewer">Viewer</option>
                          </Select>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Payment Method Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Method</CardTitle>
                    <CardDescription>Add a new payment method to your account.</CardDescription>
                  </CardHeader>
                  <CardContent style={{ display: "grid", gap: "0.9rem" }}>
                    <Tabs
                      tabs={[
                        { value: "card", label: "Card", content: null },
                        { value: "paypal", label: "PayPal", content: null },
                        { value: "apple", label: "Apple", content: null },
                      ]}
                    />
                    <Field label="Name"><Input placeholder="First Last" /></Field>
                    <Field label="Card number"><Input placeholder="0000 0000 0000 0000" /></Field>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem" }}>
                      <Field label="Expires">
                        <Select defaultValue="01">
                          <option value="01">Jan</option>
                          <option value="02">Feb</option>
                          <option value="03">Mar</option>
                        </Select>
                      </Field>
                      <Field label="Year">
                        <Select defaultValue="2026">
                          <option value="2026">2026</option>
                          <option value="2027">2027</option>
                        </Select>
                      </Field>
                      <Field label="CVC"><Input placeholder="123" /></Field>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button style={{ width: "100%" }} onClick={() => setToastMsg("Payment method updated")}>Continue</Button>
                  </CardFooter>
                </Card>

                {/* Report an Issue Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>Report an issue</CardTitle>
                    <CardDescription>What area are you having problems with?</CardDescription>
                  </CardHeader>
                  <CardContent style={{ display: "grid", gap: "0.85rem" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.65rem" }}>
                      <Field label="Area">
                        <Select defaultValue="billing">
                          <option value="billing">Billing</option>
                          <option value="team">Team</option>
                          <option value="support">Support</option>
                        </Select>
                      </Field>
                      <Field label="Security Level">
                        <Select defaultValue="2">
                          <option value="1">Severity 1</option>
                          <option value="2">Severity 2</option>
                          <option value="3">Severity 3</option>
                        </Select>
                      </Field>
                    </div>
                    <Field label="Subject"><Input placeholder="I need help with..." /></Field>
                    <Field label="Description"><Textarea placeholder="Please include all information relevant to your issue." /></Field>
                  </CardContent>
                  <CardFooter style={{ justifyContent: "space-between" }}>
                    <Button variant="ghost">Cancel</Button>
                    <Button onClick={() => setToastMsg("Issue submitted!")}>Submit</Button>
                  </CardFooter>
                </Card>

                {/* Interactive Chat Card */}
                <Card>
                  <CardHeader>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                      <Avatar fallback="EV" />
                      <div>
                        <CardTitle style={{ fontSize: "0.95rem" }}>Evident Assistant</CardTitle>
                        <CardDescription>support@evident.dev</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent style={{ display: "grid", gap: "0.75rem" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      {messages.map((m, idx) => (
                        <Message key={idx} author={m.author} role={m.role} text={m.text} />
                      ))}
                    </div>
                    <form onSubmit={sendChat} style={{ display: "flex", gap: "0.5rem" }}>
                      <Input
                        placeholder="Type your message..."
                        value={chatInput}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChatInput(e.target.value)}
                      />
                      <Button type="submit">Send</Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Export Dialog */}
      <Dialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        title="Copy Theme & CLI"
        description={`Preset: ${presetCode} • Target: ${framework.toUpperCase()}`}
        footer={<Button onClick={() => setExportOpen(false)}>Done</Button>}
      >
        <Tabs
          tabs={[
            {
              value: "cli",
              label: "CLI",
              content: <CodeBlock code={`bunx evident-ui init --framework ${framework}\nbunx evident-ui add button card input select`} />,
            },
            {
              value: "css",
              label: "tokens.css",
              content: <CodeBlock code={generatedCss} />,
            },
            {
              value: "dart",
              label: "Flutter",
              content: <CodeBlock code={generatedDart} />,
            },
          ]}
        />
      </Dialog>

      <Toast
        open={Boolean(toastMsg)}
        onClose={() => setToastMsg(null)}
        title={toastMsg || ""}
        description={`Preset ${presetCode} (${framework})`}
      />
    </div>
  );
}
