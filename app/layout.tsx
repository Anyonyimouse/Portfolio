import { ThemeProvider } from "./components/theme-provider";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppNavbar from "./components/navbar/app-navbar";
import SmoothScroll from "./components/smooth-scroll";
import PageTransition from "./components/page-transition";
import FloatingBlastToggleHost from "./components/floating-blast-toggle-host";
import CollaborativeCursors from "./components/collaborative-cursors";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://carljoseph.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Carl Joseph Berino | IT Professional & Developer",
  description: "Carl Joseph G. Berino is an Information Technology professional and developer specializing in Web Development, IT Infrastructure, and Automation Systems.",
  icons: {
    icon: "/DevByCarl.png",
  },
  openGraph: {
    title: "Carl Joseph Berino | IT Professional & Developer",
    description: "Carl Joseph G. Berino is an Information Technology professional and developer specializing in Web Development, IT Infrastructure, and Automation Systems.",
    images: "/DevByCarl.png",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carl Joseph Berino | IT Professional & Developer",
    description: "Carl Joseph G. Berino is an Information Technology professional and developer specializing in Web Development, IT Infrastructure, and Automation Systems.",
    images: ["/DevByCarl.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <AppNavbar />
          <CollaborativeCursors />
          <FloatingBlastToggleHost />
          <SmoothScroll>
            <PageTransition>{children}</PageTransition>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
