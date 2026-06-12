import type { Metadata, Viewport } from "next";
import { Syne, DM_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { buildMetadata } from "@/lib/seo";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  ...buildMetadata(),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/assets/logo.png", type: "image/png", sizes: "330x264" },
    ],
    apple: [{ url: "/assets/logo.png", sizes: "330x264", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0d" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeScript = `
(function() {
  try {
    // NOTE: 'stikbook-theme-pref' must match THEME_STORAGE_KEY in lib/theme.ts.
    // This inline script intentionally duplicates the constant because it
    // runs before any module imports resolve, to prevent theme flash.
    var stored = localStorage.getItem('stikbook-theme-pref');
    var pref = stored === 'light' || stored === 'dark' ? stored : null;
    if (pref) {
      document.documentElement.classList.toggle('dark', pref === 'dark');
      return;
    }
    var hour = new Date().getHours();
    var isNight = hour >= 18 || hour < 6;
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var useDark = isNight || prefersDark;
    document.documentElement.classList.toggle('dark', useDark);
  } catch (_) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
