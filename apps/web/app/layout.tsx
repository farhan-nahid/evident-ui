import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Evident UI — Lightweight Cross-Framework & Flutter UI",
  description:
    "Copy-pasteable, ultra-lightweight UI framework with Tailwind CSS v4 & Flutter tokens.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
