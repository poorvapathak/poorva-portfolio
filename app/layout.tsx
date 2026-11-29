import type { Metadata } from "next";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { besley, martian, piazzolla } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Poorva Pathak | Data & Product Analyst",
  description: "Portfolio of Poorva Pathak — data and product analyst.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${besley.variable} ${piazzolla.variable} ${martian.variable}`}
    >
      <body className="min-h-dvh">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
