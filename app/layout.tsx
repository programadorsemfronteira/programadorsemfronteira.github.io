import type { Metadata } from "next";
import "./globals.css";
import { content } from "@/lib/content";

export const metadata: Metadata = { title: content.site.title, description: "Senior software engineer and AI engineer portfolio.", metadataBase: new URL(content.site.url) };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><head><link rel="stylesheet" href="/assets/main.css" /><link rel="stylesheet" href="/assets/portfolio-typography.css" /><link rel="stylesheet" href="/assets/work-card-layout.css" /><link rel="stylesheet" href="/assets/portfolio-journey-hotfix.css" /><script dangerouslySetInnerHTML={{ __html: "if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('portfolio-motion-ready');" }} /></head><body className="portfolio-page">{children}</body></html>; }
