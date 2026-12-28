import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { origin } from "./_seo";
import { Analytics } from "@vercel/analytics/next";

// Set the notebook theme before first paint and keep it across client navigation.
const THEME_SCRIPT = `try{var t=localStorage.getItem("docs-theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.docsTheme=t}catch(e){}`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#603090" },
    { media: "(prefers-color-scheme: dark)", color: "#241348" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  applicationName: "Notebook",
  title: "Lessons and notes",
  description: "Explore published lessons and notes by subject.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
