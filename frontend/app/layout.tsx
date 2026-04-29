import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { GridOverlay } from "@/components/ui/grid-overlay";
import { SmoothScrollProvider } from "@/components/ui/smooth-scroll";
import { CustomCursor } from "@/components/ui/cursor";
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
      <body className="theme-dark min-h-screen flex flex-col bg-dark">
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
      </body>
    </html>
  );
}
