import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Providers } from "../src/shared/providers/Providers";

export const metadata: Metadata = {
  title: "Aloop — Marketplace",
  description: "Shop quality products from verified wholesalers.",
};

// Sets the data-theme attribute before React hydrates so we don't flash the wrong theme.
const themePreScript = `
(function() {
  try {
    var saved = localStorage.getItem('ecom_theme');
    var t = (saved === 'dark' || saved === 'light')
      ? saved
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <Script id="ecom-theme-preload" strategy="beforeInteractive">
          {themePreScript}
        </Script>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
