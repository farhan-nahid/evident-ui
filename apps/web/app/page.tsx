"use client";

import * as React from "react";
import Link from "next/link";
import { H1, H2, Lead, Muted } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { Accordion } from "@/components/ui/accordion";
import { Avatar } from "@/components/ui/avatar";
import { Chart, CodeBlock } from "@/components/ui/data-display";
import { Toast } from "@/components/ui/overlays";
import { Separator } from "@/components/ui/feedback";
import { SiteHeader } from "@/components/site-header";

export default function LandingPage() {
  const [email, setEmail] = React.useState("");
  const [toastOpen, setToastOpen] = React.useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setToastOpen(true);
    setEmail("");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1 mx-auto w-full max-w-6xl px-6 py-16 grid gap-20">
        {/* Hero */}
        <section className="text-center grid gap-6 justify-items-center">
          <Badge variant="outline">Tailwind CSS v4 • Zero Runtime • Bun &amp; Node • Flutter</Badge>
          <H1 className="max-w-3xl text-4xl sm:text-5xl">
            Build once. Ship everywhere — Web &amp; Flutter.
          </H1>
          <Lead className="max-w-2xl">
            A shadcn/ui-inspired component &amp; design token system built for Tailwind CSS v4 (React, Vue, Svelte, Web Components) and native Dart themes for Flutter.
          </Lead>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/components"
              className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Explore Components
            </Link>
            <Link
              href="/create"
              className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-6 text-sm font-medium text-foreground hover:bg-accent"
            >
              Customize Theme
            </Link>
          </div>
        </section>

        {/* Interactive Install & Preview */}
        <section id="install" className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <Card>
            <CardHeader>
              <CardTitle>Install with Bun or Node</CardTitle>
              <CardDescription>Auto-detects your framework or Flutter project.</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs
                tabs={[
                  { value: "bun", label: "Bun", content: <CodeBlock code={`bunx evident-ui init\nbunx evident-ui add button card`} /> },
                  { value: "npm", label: "Node / npx", content: <CodeBlock code={`npx evident-ui init\nnpx evident-ui add button card`} /> },
                  { value: "flutter", label: "Flutter", content: <CodeBlock code={`bunx evident-ui init --framework flutter\nbunx evident-ui add ev_button`} /> },
                ]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tiny Footprint</CardTitle>
              <CardDescription>Bundle size comparison (KB gzipped).</CardDescription>
            </CardHeader>
            <CardContent>
              <Chart
                data={[
                  { label: "Evident", value: 3 },
                  { label: "CSS Kit", value: 24 },
                  { label: "UI Lib A", value: 48 },
                  { label: "UI Lib B", value: 72 },
                ]}
              />
            </CardContent>
          </Card>
        </section>

        {/* Features */}
        <section id="features" className="grid gap-6">
          <div className="text-center">
            <H2>Everything you need, nothing you don&apos;t</H2>
            <Muted className="mt-2">Designed for speed, ownership, and cross-platform consistency.</Muted>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Single Token Source</CardTitle>
                <CardDescription>Edit tokens.json once to update Tailwind CSS v4 tokens and Flutter ThemeExtension.</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Every Web Framework</CardTitle>
                <CardDescription>Templates for React/Next.js, Vue 3, Svelte, and zero-dep Web Components.</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Bun &amp; Node Ready</CardTitle>
                <CardDescription>Built on standard Node APIs &amp; Web fetch() with zero CLI dependencies.</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="grid gap-6">
          <div className="text-center">
            <H2>Open Source &amp; Free Forever</H2>
            <Muted className="mt-2">Copy-paste into personal or commercial projects.</Muted>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Card>
              <CardHeader>
                <Badge variant="secondary" className="w-fit">MIT License</Badge>
                <CardTitle className="mt-2">Community</CardTitle>
                <CardDescription>$0 / forever — Full component registry, CLI, and Flutter tokens.</CardDescription>
              </CardHeader>
              <CardFooter>
                <Link
                  href="/components"
                  className="inline-flex h-9 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                  Get Started
                </Link>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <Badge variant="outline" className="w-fit">Teams</Badge>
                <CardTitle className="mt-2">Custom Registry</CardTitle>
                <CardDescription>Host your own private `/r/` JSON registry on Next.js or Cloudflare.</CardDescription>
              </CardHeader>
              <CardFooter>
                <Link
                  href="/demos"
                  className="inline-flex h-9 w-full items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground hover:bg-accent"
                >
                  Explore Live Demos
                </Link>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* Testimonials & FAQ */}
        <section id="faq" className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Developer Feedback</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex items-center gap-3">
                <Avatar fallback="AK" />
                <div>
                  <div className="font-semibold text-sm">Amina K.</div>
                  <Muted>&ldquo;Shared one token file between our Next.js web app and Flutter mobile app.&rdquo;</Muted>
                </div>
              </div>
              <Separator />
              <div className="flex items-center gap-3">
                <Avatar fallback="MR" />
                <div>
                  <div className="font-semibold text-sm">Marcus R.</div>
                  <Muted>&ldquo;Tailwind CSS v4 + zero-runtime components is unreal.&rdquo;</Muted>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Frequently Asked Questions</CardTitle></CardHeader>
            <CardContent>
              <Accordion
                items={[
                  { id: "q1", title: "How is this different from a normal npm UI library?", content: "Like shadcn/ui, the CLI copies component source directly into your repo so you own the code." },
                  { id: "q2", title: "Does it use Tailwind CSS?", content: "Yes! All React components use Tailwind CSS v4 utility classes mapped to semantic CSS variables." },
                  { id: "q3", title: "How does Flutter stay in sync?", content: "The token compiler outputs evident_tokens.dart directly from tokens.json." },
                ]}
              />
            </CardContent>
          </Card>
        </section>

        {/* Newsletter */}
        <Card>
          <CardHeader>
            <CardTitle>Stay up to date</CardTitle>
            <CardDescription>Get notified when new components and Flutter widgets land.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubscribe} className="flex flex-wrap gap-2">
              <Input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                className="flex-1 min-w-56"
              />
              <Button type="submit">Subscribe</Button>
            </form>
          </CardContent>
        </Card>
      </main>

      <footer className="border-t border-border p-6 text-center">
        <Muted>Built with Evident UI • Tailwind CSS v4 &amp; Next.js</Muted>
      </footer>

      <Toast open={toastOpen} onClose={() => setToastOpen(false)} title="Subscribed!" description="Thanks for joining Evident UI updates." />
    </div>
  );
}
