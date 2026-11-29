import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { profile } from "@/lib/content";
import { besley, martian, piazzolla } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profile.seo.siteUrl),
  title: { default: profile.seo.title, template: `%s | ${profile.name}` },
  description: profile.seo.description,
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    title: profile.seo.title,
    description: profile.seo.description,
    siteName: profile.name,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: profile.seo.title, description: profile.seo.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f8d4" },
    { media: "(prefers-color-scheme: dark)", color: "#0b121a" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${besley.variable} ${piazzolla.variable} ${martian.variable}`}
    >
      <body className="min-h-dvh">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <ThemeProvider>
          <a
            href="#main"
            className="no-print fixed left-3 top-3 z-[60] -translate-y-20 rounded bg-primary px-3.5 py-2 text-small text-primary-foreground transition-transform focus:translate-y-0"
          >
            Skip to content
          </a>
          <Navbar name={profile.name} />
          <main id="main" className="pt-16">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
