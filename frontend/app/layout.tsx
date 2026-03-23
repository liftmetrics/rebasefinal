import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { GridOverlay } from "@/components/ui/grid-overlay";
import { SmoothScrollProvider } from "@/components/ui/smooth-scroll";
import { CustomCursor } from "@/components/ui/cursor";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { SITE_GATE_HEADER } from "@/lib/site-access";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rebase | AI-Native Websites and Growth Infrastructure",
  description:
    "Rebase builds AI-ready websites, performance-first digital systems, and growth infrastructure for modern companies.",
  openGraph: {
    title: "Rebase | AI-Native Websites and Growth Infrastructure",
    description:
      "Rebase builds AI-ready websites, performance-first digital systems, and growth infrastructure for modern companies.",
    type: "website",
    locale: "en_US",
  },
};

const themeScript = `
(function(){
  try {
    var t = localStorage.getItem('rb-theme');
    if (t === 'light') document.documentElement.classList.add('light');
    else document.documentElement.classList.remove('light');
  } catch(e) {}
})();
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerList = await headers();
  const sitePasswordGate = headerList.get(SITE_GATE_HEADER) === "1";

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="theme-dark min-h-screen flex flex-col bg-dark">
        <ThemeProvider>
          <SmoothScrollProvider>
            {sitePasswordGate ? (
              children
            ) : (
              <>
                <a href="#main-content" className="skip-link">
                  Skip to main content
                </a>
                <GridOverlay />
                <Nav />
                <main id="main-content" className="relative z-10 flex-1">
                  {children}
                </main>
                <Footer />
                <CustomCursor />
              </>
            )}
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
