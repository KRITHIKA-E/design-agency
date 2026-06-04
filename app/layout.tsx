import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nova Studio - Digital Design Agency",
  description:
    "Professional design and development agency creating stunning digital experiences",
  keywords: [
    "Nova Studio",
    "design agency",
    "digital agency",
    "UI/UX design",
    "web development",
    "branding",
    "digital marketing",
  ],
  openGraph: {
    title: "Nova Studio - Digital Design Agency",
    description:
      "Professional design and development agency creating stunning digital experiences",
    type: "website",
    url: "https://nova-studio.example.com",
    siteName: "Nova Studio",
    images: [
      {
        url: "https://nova-studio.example.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nova Studio digital design agency",
      },
    ],
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-50">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-slate-950 focus:text-white focus:rounded-md"
        >
          Skip to main content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
